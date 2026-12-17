    const joukkueet = [];

    let joukkue = prompt("Anna joukkueen nimi: ");


    while (joukkue || joukkueet.length < 2  ) {
        if (joukkue && joukkue.trim()) {
            joukkueet.push({
                nimi: joukkue.trim(),
                ottelut: 0,
                voitot: 0,
                tasapelit: 0,
                haviot: 0,
                tehdyt: 0,
                paastetyt: 0,
                pisteet: 0,

            })      
        }
        joukkue = prompt("Anna joukkueen nimi (Vähintään 2 tyhjä lopettaa): ")
    }

    function etsiJoukkue(nimi, joukkue) {
        return joukkueet.find(j => j.nimi.joukkue.toLowerCase() === nimi.toLowerCase());
    }

    function parsiTulos(syote, joukkueet) {
        const osat = syote.split(" - ");
        if (osat.length !== 2) {
            return { virhe: "Virheellinen Muoto" }
        }
            const kotiNimi = osat[0].trim();
        const loppu = osat[1].trim();
        const viimeinen = loppu.lastIndexOf(" ");
        if (viimeinen === -1) {
            return { virhe: "Virheellinen muoto. Käytä muotoa: Kotijoukkue - Vierasjoukkue 3-2" };
        }

        const vierasNimi = loppu.substring(0, viimeinen).trim();
        const maalit = loppu.substring(viimeinen + 1).split("-");
        if (maalit.length !== 2) {
            return { virhe: "Virheellinen muoto. Tuloksen pitää olla muodossa 3-2" };
        }


        const onKokonaisluku = s => /^\d+$/.test(s);
        if (!onKokonaisluku(maalit[0]) || !onKokonaisluku(maalit[1])) {
            return { virhe: "Maalimäärän pitää olla nolla tai positiivinen kokonaisluku." };
        }

        const koti = etsiJoukkue(kotiNimi, joukkueet);
        const vieras = etsiJoukkue(vierasNimi, joukkueet);
        if (!koti) {
            return { virhe: "Joukkuetta ei löydy: " + kotiNimi };
        }
        if (!vieras) {
            return { virhe: "Joukkuetta ei löydy: " + vierasNimi };
        }
        if (koti === vieras) {
            return { virhe: "Joukkue ei voi pelata itseään vastaan." };
        }

        return {
            koti: koti,
            vieras: vieras,
            kotiMaalit: parseInt(maalit[0]),
            vierasMaalit: parseInt(maalit[1])
        };

    }

    function paivitaTilasto(nimi, tehdyt, paastetyt) {
        nimi.ottelut++;
        nimi.tehdyt += tehdyt;
        nimi.paastetyt += paastetyt;

        if(tehdyt > paastetyt) {
            nimi.voitot++;
            nimi.pisteet += 3;
        } else if (tehdyt === paastetyt) {
            nimi.tasapelit++;
            nimi.pisteet += 1;
        } else {
            nimi.haviot ++;
        }
    }

    function paivitaJoukkue(tulos) {
        paivitaTilasto(tulos.koti, tulos.kotiMaalit, tulos.vierasMaalit);
        paivitaTilasto(tulos.vieras, tulos.vierasMaalit, tulos.kotiMaalit);
    }

    function vertaaJoukkueita(a, b) {
        if (b.pisteet !== a.pisteet) {
            return b.pisteet - a.pisteet;
        }
        const meA = a.tehdyt - a.paastetyt;
        const meB = b.tehdyt - b.paastetyt;
        if (meB !== meA) {
            return meB - meA;
        }
        return b.tehdyt - a.tehdyt;
    }

    function maaliero(nimi) {
        const ero = nimi.tehdyt - nimi.paastetyt;
        return ero > 0 ? "+" + ero : String(ero);
    }


    function tulostaTaulukko() {
        const jarjestetty = [...joukkueet].sort(vertaaJoukkueita);

        let html = "<table border='1'>";
        html += "<tr><th>Sija</th><th>Joukkue</th><th>O</th><th>V</th><th>T</th><th>H</th><th>Maalit</th><th>ME</th><th>P</th></tr>";

        jarjestetty.forEach((j, i) => {
            html += "<tr>" +
                "<td>" + (i + 1) + "</td>" +
                "<td>" + j.nimi + "</td>" +
                "<td>" + j.ottelut + "</td>" +
                "<td>" + j.voitot + "</td>" +
                "<td>" + j.tasapelit + "</td>" +
                "<td>" + j.haviot + "</td>" +
                "<td>" + j.tehdyt + "–" + j.paastetyt + "</td>" +
                "<td>" + maaliero(j) + "</td>" +
                "<td>" + j.pisteet + "</td>" +
                "</tr>";
        });

        html += "</table>";
        document.body.innerHTML = html;
    }



    let syote = prompt("Anna ottelutulos (Kotijoukkue - Vierasjoukkue 1-3): ");

    while (syote !== null && syote.trim() !== "") {
    const tulos = parsiTulos(syote, joukkueet);

    if (tulos.virhe) {
        alert(tulos.virhe);
    } else {
        paivitaJoukkue(tulos);
    }

    syote = prompt("Anna ottelutulos (Kotijoukkue - Vierasjoukkue 3-2): ");
}


    tulostaTaulukko();