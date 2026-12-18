const lomake = document.getElementById('hakulomake');
const hakuKentta = document.getElementById('hakusana');
const haeNappi= document.getElementById('haeNappi');
const viesti = document.getElementById('viesti');
const tulokset = document.getElementById('tulokset');
const lukulistaUl = document.getElementById('lukulista');
const lukulistaOtsikko = document.getElementById('lukulistaOtsikko');

let lukulista = lataaLukulista();

function lataaLukulista() {
    try {
        const data = JSON.parse(localStorage.getItem('lukulista'));
        return Array.isArray(data) ? data : [];
    } catch (virhe) {
        return [];
    }
}

function tallennaLukulista() {
    localStorage.setItem('lukulista', JSON.stringify(lukulista));
}

function onListalla(key) {
    return lukulista.some(function (kirja) {
        return kirja.key === key;
    });
}

function tallennaLukulista() {
    localStorage.setItem('lukulista', JSON.stringify(lukulista));
}

function piirraLukulista() {
    lukulistaUl.innerHTML = '';
    lukulistaOtsikko.textContent = 'Lukulista (' + lukulista.length + ')';
    
    for (const kirja of lukulista) {
        const rivi = document.createElement('li');
        rivi.textContent = kirja.title + ' - ' + kirja.tekija;

        const poista = document.createElement('button')
        poista.type = 'button';
        poista.textContent = 'Poista';
        poista.dataset.key = kirja.key;
        rivi.appendChild(poista);

        lukulistaUl.appendChild(rivi);
    }
}

lukulistaUl.addEventListener('click', function (tapahtuma) {
    const key = tapahtuma.target.dataset.key;
    if (!key) {
        return
    }

    lukulista = lukulista.filter(function (kirja) {
        return kirja.key !== key;
});

tallennaLukulista();
piirraLukulista();

for (const nappi of tulokset.querySelectorAll('button[data-key]')) {
    if (nappi.dataset.key === key) {
        nappi.disabled = false;
        nappi.textContent = 'Lisää lukulistalle';
        }
    }
});

piirraLukulista();

function naytaViesti(teksti, onVirhe) {
    viesti.textContent = teksti;
    viesti.classList.toggle('virhe', Boolean(onVirhe));
}

lomake.addEventListener('submit', function (tapahtuma) {
    tapahtuma.preventDefault();

    const hakusana = hakuKentta.value.trim();

    if (hakusana === '') {
        naytaViesti('Kirjoita hakusana.', true);
        return;
    }

    haeKirjat(hakusana);
});

async function haeKirjat(hakusana) {
    naytaViesti('Haetaan...', false);
    haeNappi.disabled = true;
    tulokset.innerHTML = '';

    try {
        const osoite = 'https://openlibrary.org/search.json?q=' +
            encodeURIComponent(hakusana) + '&limit=12';
        const vastaus = await fetch(osoite);
    
    
    if (!vastaus.ok) {
        throw new Error('Palvelin vastasi virheellä: ' + vastaus.status);
    }

    const data = await vastaus.json();
    naytaViesti('', false);
    naytaTulokset(data.docs, hakusana);
} catch (virhe) {
    console.error(virhe);
    tulokset.innerHTML = '';
    naytaViesti('Yritä myöhemmin uudelleen.', true);
} finally {
    haeNappi.disabled = false;
}
}

function naytaTulokset(docs, hakusana) {
    tulokset.innerHTML = '';

    if (!docs || docs.length === 0) {
        naytaViesti('Ei tuloksia tällä hakusanalla"' + hakusana + '".', false);
        return;
    }

    for (const doc of docs) {
        const kortti = document.createElement('article');

        const kuva = document.createElement('img');
        if (doc.cover_i) {
            kuva.src = 'https://covers.openlibrary.org/b/id/' + doc.cover_i + '-M.jpg';
        } else {
            kuva.src = 'https://placehold.co/180x270?text=Ei+kantta';
        }
        kuva.alt = doc.title;
        kortti.appendChild(kuva);

        const otsikko = document.createElement('h3');
        otsikko.textContent = doc.title;
        kortti.appendChild(otsikko);

        const tekijat = document.createElement('p');
        if (doc.author_name && doc.author_name.length > 0) {
            tekijat.textContent = doc.author_name.join(', ');
        } else {
            tekijat.textContent =  'Tuntematon tekijä'
        }
        kortti.appendChild(tekijat);

        const vuosi = document.createElement('p');
        if (doc.first_publish_year) {
            vuosi.textContent = 'Ensimmäinen julkaisu: ' + doc.first_publish_year;
        } else {
            vuosi.textContent = 'Julkaisuvuosi ei tiedossa';
        }
        kortti.appendChild(vuosi);

        const linkki = document.createElement('a');
        linkki.href = 'https://openlibrary.org' + doc.key;
        linkki.textContent = 'Avaa Open Libraryssa';
        linkki.target = '_blank';
        linkki.rel = 'noopener';
        kortti.appendChild(linkki);


        const lisaaNappi = document.createElement('button');
        lisaaNappi.type = 'button';
        lisaaNappi.dataset.key = doc.key;

        if (onListalla(doc.key)) {
            lisaaNappi.textContent = 'Listalla';
            lisaaNappi.disabled = true;
        } else {
            lisaaNappi.textContent = 'Lisää lukulistalle';
        }
        lisaaNappi.addEventListener('click', function () {
            lukulista.push({
                key: doc.key,
                title: doc.title,
                tekija: (doc.author_name && doc.author_name.length > 0)
                    ? doc.author_name[0]
                    : 'Tuntematon tekijä'
        });
        tallennaLukulista();
        piirraLukulista();
        lisaaNappi.textContent = 'Listalla';
        lisaaNappi.disabled = true;
        });
        kortti.appendChild(lisaaNappi);
        tulokset.appendChild(kortti);
    }
}