const kirjat = [
{ id: 1, nimi: 'Seitsemän veljestä', kirjailija: 'Aleksis Kivi', vuosi: 1870, saatavilla: true },
{ id: 2, nimi: 'Tuntematon sotilas', kirjailija: 'Väinö Linna', vuosi: 1954, saatavilla: false },
{ id: 3, nimi: 'Sinuhe egyptiläinen', kirjailija: 'Mika Waltari', vuosi: 1945, saatavilla: true },
{ id: 4, nimi: 'Muumipappa ja meri', kirjailija: 'Tove Jansson', vuosi: 1965, saatavilla: true },
{ id: 5, nimi: 'Puhdistus', kirjailija: 'Sofi Oksanen', vuosi: 2008, saatavilla: false },
{ id: 6, nimi: 'Täällä Pohjantähden alla', kirjailija: 'Väinö Linna', vuosi: 1959, saatavilla: true },
{ id: 7, nimi: 'Äideistä parhain', kirjailija: 'Heikki Hietamies', vuosi: 1981, saatavilla: true },
{ id: 8, nimi: 'Kalevala', kirjailija: 'Elias Lönnrot', vuosi: 1849, saatavilla: true }, ];

function naytaKirjat(lista) {
   const osio = document.getElementById('kirjat');
   osio.innerHTML = "";

   if (lista.length === 0) {
    const viesti = document.createElement('p');
    viesti.classList.add('ei-tuloksia');
    viesti.textContent = 'Ei tuloksia';
    osio.appendChild(viesti);
    return;
   }

   for (const kirja of lista) {
        const kortti = document.createElement('article');
        kortti.classList.add('kirja');
        kortti.classList.add(kirja.saatavilla ? 'saatavilla' : 'lainassa');


        const kuva = document.createElement('img');
        kuva.src = 'https://placehold.co/200x300?text=' + encodeURIComponent(kirja.nimi);
        kuva.alt = 'Kansikuva: ' + kirja.nimi;
        kortti.appendChild(kuva);


        const otsikko = document.createElement('h3');
        otsikko.textContent = kirja.nimi;
        kortti.appendChild(otsikko);

        const kirjailija = document.createElement('p');
        kirjailija.textContent = 'Kirjailija: ' + kirja.kirjailija;
        kortti.appendChild(kirjailija);

        const vuosi = document.createElement('p');
        vuosi.textContent = 'Vuosi: ' + kirja.vuosi;
        kortti.appendChild(vuosi);

        const tila = document.createElement('p');
        tila.classList.add('tila')
        tila.textContent = kirja.saatavilla ? 'Saatavilla' : 'Lainassa';
        kortti.appendChild(tila);

        osio.appendChild(kortti);


   }

}

function paivitaNakyma() {
    const hakusana = document.getElementById('haku').value.trim().toLowerCase();
    const jarjestys = document.getElementById('jarjestys').value;
    const vainSaatavilla = document.getElementById('vainSaatavilla').checked;


    let tulos = kirjat.filter(function (kirja) {
        const osuu =  kirja.nimi.toLowerCase().includes(hakusana) ||
                        kirja.kirjailija.toLowerCase().includes(hakusana);
        const saatavuusOk = !vainSaatavilla || kirja.saatavilla;
        return osuu && saatavuusOk;
    });

    if (jarjestys === 'nimi') {
        tulos.sort((a, b) => a.nimi.localeCompare(b.nimi, 'fi'));
    } else if (jarjestys === 'uusin') {
        tulos.sort((a, b) => b.vuosi - a.vuosi);
    } else if (jarjestys === 'vanhin') {
        tulos.sort((a, b) => a.vuosi - b.vuosi);
    }

    document.getElementById('laskuri').textContent =
        'Näytetään ' + tulos.length + ' / ' + kirjat.length + ' kirjaa';
    
    naytaKirjat(tulos);

}

document.getElementById('haku').addEventListener('input', paivitaNakyma);
document.getElementById('jarjestys').addEventListener('change', paivitaNakyma);
document.getElementById('vainSaatavilla').addEventListener('change', paivitaNakyma);


const lomake = document.getElementById('lainaus');
const kirjaValinta = document.getElementById('kirjaValinta');
const lainaajaKentta = document.getElementById('lainaaja');
const palautusKentta = document.getElementById('palautus');
const lainaaNappi = document.getElementById('lainaaNappi');
const dialogi = document.getElementById('ilmoitus')

function paivitaValintalista () {
    kirjaValinta.replaceChildren();
    
    const lainattavat = kirjat.filter(function (kirja) {
        return kirja.saatavilla;
    });


if (lainattavat.length === 0) {
    const vaihtoehto = document.createElement('option');
    vaihtoehto.textContent = 'Ei lainattavia kirjoja';
    kirjaValinta.appendChild(vaihtoehto);
    kirjaValinta.disabled = true;
    lainaaNappi.disabled = true;
    return;
}

for (const kirja of lainattavat) {
    const vaihtoehto = document.createElement('option');
    vaihtoehto.value = kirja.id;
    vaihtoehto.textContent = kirja.nimi;
    kirjaValinta.appendChild(vaihtoehto); 
}
kirjaValinta.disabled = false;
lainaaNappi.disabled = false;
}

function naytaVirhe(kentta, teksti) {
    const virhe = document.createElement('p');
    virhe.classList.add('virhe');
    virhe.textContent = teksti;
    kentta.after(virhe);
}

function paivatTaysin(valittu) {
    const paiva = new Date(valittu + 'T00:00:00');
    const tanaan = new Date();
    tanaan.setHours(0, 0, 0, 0);
    return Math.round((paiva - tanaan) / (1000 * 60 * 60 * 24));
}

lomake.addEventListener('submit', function (tapahtuma) {
    tapahtuma.preventDefault();

    document.querySelectorAll('.virhe').forEach(function (virhe) {
        virhe.remove();
    });

    const kirjaId = Number(kirjaValinta.value);
    const nimi = lainaajaKentta.value.trim();
    const palautus = palautusKentta.value;
    let kunnossa = true;

    if (nimi.length < 2) {
        naytaVirhe(lainaajaKentta, 'Nimen pitää olla vähintään 2 merkkiä.');
        kunnossa = false;
    }

    if (palautus === '') {
        naytaVirhe(palautusKentta, 'Valitse palautuspäivä.');
        kunnossa = false;
    } else {
        const paivia = paivatTaysin(palautus);
        if (paivia < 1 || paivia > 28) {
            naytaVirhe(palautusKentta, 'Palautuspäivän pitää olla 1–28 päivän päässä tästä päivästä.');
            kunnossa = false;
        }
    }

    if (!kunnossa) {
        return;
    }

    const kirja = kirjat.find(function (k) {
        return k.id === kirjaId;
    });
    kirja.saatavilla = false;

    const paivamaara = new Date(palautus + 'T00:00:00').toLocaleDateString('fi-FI');

    paivitaNakyma();
    paivitaValintalista();
    lomake.reset();

    document.getElementById('ilmoitusTeksti').textContent =
        nimi + ', lainasit kirjan ' + kirja.nimi + '. Palauta se viimeistään ' + paivamaara + '.';
    dialogi.showModal();
});

document.getElementById('suljeNappi').addEventListener('click', function () {
    dialogi.close();
});

paivitaValintalista();
paivitaNakyma();