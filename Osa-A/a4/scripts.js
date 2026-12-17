const lainat = [
{ lainaaja: 'Aino', kirja: 'Seitsemän veljestä', paivia: 12 },
{ lainaaja: 'Eero', kirja: 'Tuntematon sotilas', paivia: 35 },
{ lainaaja: 'Aino', kirja: 'Sinuhe egyptiläinen', paivia: 41 },
{ lainaaja: 'Mira', kirja: 'Kalevala', paivia: 7 },
{ lainaaja: 'Eero', kirja: 'Täällä Pohjantähden alla', paivia: 29 },
{ lainaaja: 'Leo', kirja: 'Muumipappa ja meri', paivia: 50 },
{ lainaaja: 'Mira', kirja: 'Puhdistus', paivia: 28 },
];

function myohastuneet(lainat, lainaAika){
    const tulos = [];
    for (let i = 0; i < lainat.length; i++) {
        if (lainat[i].paivia > lainaAika) {
            tulos.push(lainat[i]);
        }
    }
    return tulos;
}


function myohastumismaksu(laina, lainaAika) {
    const myohassa = laina.paivia - lainaAika;
    if (myohassa <= 0) {
        return 0;
    }
    const maksu = myohassa * 0.20;
    if (maksu > 4) {
        return 4;
    }
    return maksu;
}

function maksutLainaajittain(lainat, lainaAika){
    const tulos = {};
    for (let i = 0; i < lainat.length; i++) {
        const maksu = myohastumismaksu(lainat[i], lainaAika);
        if (maksu > 0){
            const nimi = lainat[i].lainaaja;
            tulos[nimi] = (tulos[nimi] || 0) + maksu;
        }
    }
    return tulos;
}

const lainaAika = 28;

const myohassa = myohastuneet(lainat, lainaAika);
myohassa.sort((a,b ) => b.paivia - a.paivia);

let ol = "<ol>";
for (let i = 0; i < myohassa.length; i++) {
    const l = myohassa[i];
    ol += "<li>" + l.lainaaja + " - " + l.kirja + " - " + l.paivia + " pv - " +
        myohastumismaksu(l, lainaAika).toFixed(2) +  " €</li>";
}

ol += "</ol>";
document.querySelector("#myohassa").innerHTML = ol;

const maksut = maksutLainaajittain(lainat, lainaAika);
const nimet = Object.keys(maksut);
nimet.sort((a, b) => maksut[b] - maksut[a]);


let ul = "<ul>";
for (let i = 0; i < nimet.length; i++) {
    ul += "<li>" + nimet[i] + ": " + maksut[nimet[i]].toFixed(2) + "€</li>";
}

ul += "</ul>";
document.querySelector("#maksut").innerHTML = ul;

console.log(lainat);

// Sort metodi järjestää taulukon paikalleen se ei luo uutta taulukkoa vaan järjestää jo olemassa olevan.