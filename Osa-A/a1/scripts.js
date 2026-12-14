const age = prompt("Syötä Ikäsi: ")

if  (age === "") { alert("Virheellinen ikä! ");
    }
if (age > 120 || isNaN(age) < 0) { alert("Virheellinen ikä!")

} else {

let opiskelija = false;

if (age >= 18 && age <= 64) {
    opiskelija = confirm("Oletko opiskelija: ")
}

const quantity = prompt("Syötä ostettavien lippujen määrä(1-10): ")

if (quantity === "" || isNaN(quantity) || quantity < 1 || quantity > 10) {
    alert("Virheellinen lippumäärä: ")
} else {
    alert("Ostit " + quantity  + " lippua");
}
}

let hinta = 15

if (age < 6) {
    hinta = 0
    alert("Jee olet lapsi pääset ilmaiseksi!");
}
else if (age >= 7 && 17) {
    hinta = hinta - 7
    alert("Hintasi on " + hinta + "€")
}
else if (age >= 18 && age <= 64 && opiskelija) {
    hinta = 10;
    alert("Hintasi on" + hinta + "€")
}

