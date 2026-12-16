let number = [];
let number1 = prompt("Syötä luku: ");

while (number1 !== null && number1.trim() !== "") {
    let teksti = number1.trim().replace(",", ".");
    let luku = Number(teksti)

    if (isNaN (luku)) {
        console.log("Ei kelpaa: " + number1);
    } else {
        number.push(luku);
    }

    number1 = prompt("Syötä luku: ")
}

if (number.length === 0){


    document.querySelector("#tulos2").innerHTML = "Et syöttänyt yhtään lukua"

} else {
    let summa = 0;
    let pienin = number[0];
    let suurin = number[0];

    for (let i = 0; i < number.length; i++) {
        summa += number[i];
        if (number[i] < pienin) pienin = number[i];
        if (number[i] > suurin) suurin = number[i];
    }
    let keskiarvo = summa / number.length

    let suuremmat = [];
    for (let i = 0; i < number.length; i++) {
        if (number[i] > keskiarvo) suuremmat.push(number[i]);
    }

    document.querySelector("#tulos2").innerHTML =
    "Määrä: " + number.length + "<br>" +
    "Summa: " + summa + "<br>" +
    "Keskiarvo: " + keskiarvo.toFixed(2) + "<br>" +
    "Pienin: " + pienin + "<br>" +
    "Suurin: " + suurin + "<br>" +
    "Keskiarvoa suuremmat: " + suuremmat.join(", ");
}


