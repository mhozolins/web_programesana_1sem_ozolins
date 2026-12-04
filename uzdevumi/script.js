
let uzdevumi = [
    { teksts: "Izpildīt mājasdarbus", izdarits: true },
    { teksts: "Mācīties programmēšanu", izdarits: false },
    { teksts: "Spēlēt videospēles", izdarits: false }
];

// Viens masīvs ar objektiem ir labāks,
// jo teksts un izpildes statuss atrodas kopā.

console.log(uzdevumi.length);
console.log(uzdevumi[0]);
console.log(uzdevumi[0].teksts);
console.log(uzdevumi[1].izdarits);

// Ielādē saglabātos uzdevumus

const saglabatie = localStorage.getItem("n13-uzdevumi");

if (saglabatie !== null) {
    uzdevumi = JSON.parse(saglabatie);
}

function zimetSarakstu() {

    const saraksts = document.getElementById("saraksts");
    const skaits = document.getElementById("skaits");

    saraksts.innerHTML = "";

    let izpilditie = 0;

    for (let i = 0; i < uzdevumi.length; i++) {

        const li = document.createElement("li");
        const span = document.createElement("span");
        const poga = document.createElement("button");

        span.textContent = uzdevumi[i].teksts;

        if (uzdevumi[i].izdarits) {
            li.classList.add("izdarits");
            izpilditie++;
        }

        poga.textContent = "Dzēst";
        poga.classList.add("dzest");

        li.appendChild(span);
        li.appendChild(poga);

        // Atzīmēt uzdevumu

        li.addEventListener("click", function() {

            uzdevumi[i].izdarits = !uzdevumi[i].izdarits;

            zimetSarakstu();

        });

        // Dzēst uzdevumu

        poga.addEventListener("click", function(event) {

            event.stopPropagation();

            uzdevumi.splice(i, 1);

            zimetSarakstu();

        });

        saraksts.appendChild(li);
    }

    skaits.textContent = "Uzdevumi: " + uzdevumi.length +
        ", izdarīti: " + izpilditie;

    // Saglabā uzdevumus pārlūkā

    localStorage.setItem("n13-uzdevumi", JSON.stringify(uzdevumi));
}

// Pievienot jaunu uzdevumu

function pievienotUzdevumu() {

    const ievade = document.getElementById("ievade");
    const zina = document.getElementById("zina");

    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ievadi uzdevumu!";
        return;
    }

    zina.textContent = "";

    uzdevumi.push({
        teksts: teksts,
        izdarits: false
    });

    console.log(uzdevumi);

    ievade.value = "";

    zimetSarakstu();
}

// Pievienošanas poga

document.getElementById("pievienot").addEventListener("click", pievienotUzdevumu);

zimetSarakstu();
