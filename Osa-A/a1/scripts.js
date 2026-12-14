function tulosta(teksti) {
    document.querySelector("#tulos").textContent = teksti;
}

const age = prompt("Syötä Ikäsi: ")
const ika = Number(age);
let opiskelija = false;
let quantity = 0;
let yhteensa = 0;

if (age === null || age.trim() === "" || !Number.isInteger(ika) || ika < 0 || ika > 120) {
    tulosta("Virheellinen ikä. ")

} else {

if (ika >= 18 && ika <= 64) {
    opiskelija = confirm("Oletko opiskelija: ");
}

quantity = Number(prompt("Syötä ostettavien lippujen määrä(1-10): "))

if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    tulosta("Virheellinen lippumäärä: ")


} else {


let hinta = 15


if (ika <= 6) {
    hinta = 0
}
else if (ika >= 7 && ika <= 17) {
    hinta = 8;

}
else if (ika >= 18 && ika <= 64 && opiskelija) {
    hinta = 10;

}
else if (ika >= 18 && ika <= 64) {
    hinta = 15;
}

else if (ika >= 65) {
    hinta = 10;
}

yhteensa = hinta * quantity

if (quantity >= 5) {
    yhteensa = yhteensa * 0.9;

}

tulosta("Hinta yhteensä: " + yhteensa.toFixed(2) + "€");

}
}