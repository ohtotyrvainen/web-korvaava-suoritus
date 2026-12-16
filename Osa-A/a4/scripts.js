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

console.log(myohastuneet(lainat, 28))