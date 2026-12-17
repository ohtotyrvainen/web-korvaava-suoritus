const joukkueet = [];

let joukkue = prompt("Anna joukkueen nimi: ")
while (joukkue) {
    joukkueet.push(joukkue)
    joukkue = prompt("Anna joukkueen nimi vähintään 2: ")
}

alert(joukkueet)