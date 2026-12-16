

function onPalindromi(teksti) {
    const sallitut = /[a-zåäö0-9]/;
    teksti = teksti.toLowerCase();
    let vasen = 0;
    let oikea = teksti.length -1;


    while (vasen < oikea) {
        if (!sallitut.test(teksti[vasen])) {
            vasen++;
        } else if (!sallitut.test(teksti[oikea])) {
            oikea--;
        } else if (teksti[vasen] !== teksti[oikea]) {
            return false;
        } else {
            vasen++;
            oikea--;
        }
    }
    return true;
}




function LaskeKirjaimet(teksti ){
    let laske = {};
    const kirjaimet = teksti.toLowerCase().split('');
    for (let i = 0; i < kirjaimet.length; i++) {
        if(/[a-zåäö]/i.test(kirjaimet[i])) {
            laske[kirjaimet[i]] = (laske[kirjaimet[i]] || 0) + 1;
        }
    }
    return laske;
}

const tulos =  LaskeKirjaimet(prompt("Kirjoita sana josta kirjaimet lasketaan: "));

let teksti = "";
for(const kirjain in tulos) {
    teksti += kirjain + ": " + tulos[kirjain] + ",";
}




function MuotoileLista(taulukko) {
    if (taulukko.length === 0){
        return '';
    }
    if (taulukko.length === 1) {
        return taulukko[0];
    }

    let tulos = '';
    for (let i = 0; i < taulukko.length - 1; i++) {
        if (i > 0) {
            tulos += ', ';
        }
        tulos += taulukko[i];
    }

    tulos += ' ja ' + taulukko[taulukko.length - 1]
    return tulos;
}

const syote = prompt("Kirjoita teksti: ");
const maarat = LaskeKirjaimet(syote);

if (onPalindromi(syote)) {
    document.querySelector("#tulos").innerHTML = "On palindromi";
} else {
    document.querySelector("#tulos").innerHTML = "Ei ole palindromi";
}

let lista = "<ul>";
let suurin = 0;
let yleisimmat = [];

for (const kirjain in maarat) {
    lista += "<li>" + kirjain + ": " + maarat[kirjain] + "</li>";

    if (maarat[kirjain] > suurin) {
        suurin = maarat[kirjain];
        yleisimmat = [kirjain];
    } else if (maarat[kirjain] === suurin) {
        yleisimmat.push(kirjain);
    }
}

lista += "</ul>";

document.querySelector("#tulos2").innerHTML = lista;
document.querySelector("#tulos3").innerHTML =
    "Yleisimmät kirjaimet: "  +  MuotoileLista(yleisimmat) + ".";