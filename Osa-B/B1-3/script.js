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

   for (const kirja of lista) {
        const kortti = document.createElement('article');
        kortti.classList.add('kirja');
        kortti.classList.add(kirja.saatavilla ? 'Saatavilla' : 'lainassa');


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
        tila.textContent = kirja.saatavilla ? 'saatavilla' : 'Lainassa';
        kortti.appendChild(tila);

        osio.appendChild(kortti);


   }

}

naytaKirjat(kirjat);