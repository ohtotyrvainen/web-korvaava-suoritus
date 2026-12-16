

function onPalindromi(teksti) {
    let vasen = 0;
    let oikea = teksti.length -1;


    while (vasen < oikea) {
        if (".,!?".includes(teksti[vasen])) {
            vasen++;
        } else if (".,!?".includes(teksti[oikea])) {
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

document.querySelector("#tulos").innerHTML =
onPalindromi(prompt("Kirjoita teksti: "))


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

document.querySelector("#tulos2").innerHTML = teksti;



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

    tulos += 'ja' + taulukko[taulukko.length - 1]
    return tulos;
}