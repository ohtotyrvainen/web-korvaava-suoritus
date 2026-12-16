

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
