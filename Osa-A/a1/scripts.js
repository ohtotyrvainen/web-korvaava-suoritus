const age = prompt("Syötä Ikäsi: ")

if  (age === "") { alert("Virheellinen ikä! ");
    }
if (age > 120 || isNaN(age) < 0) { alert("Virheellinen ikä!")

} else {

if (age >= 18 && age <= 64) {
    confirm("Oletko opiskelija: ")
}

const quantity = prompt("Syötä ostettavien lippujen määrä(1-10): ")

if (quantity === "" || isNaN(quantity) || quantity < 1 || quantity > 10) {
    alert("Virheellinen lippumäärä: ")
} else {
    alert("Ostit" + quantity + "lippua");
}
}


