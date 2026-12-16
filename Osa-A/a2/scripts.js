let number = [];
let number1 = prompt("Syötä luku: ");

while (number1 !== null && number1.trim() !== "") {
    let teksti = number1.trim().replace(",", ".");
    let luku = number(teksti)

    if (isNaN (luku)) {
        console.log("Ei kelpaa: " + number1);
    } else {
        number.push(luku)
    }
}
if (number.length === 0){
    alert("Et syöttänyt yhtään lukua")
} else {
    alert("Syöttämäsi luvut ovat " + number)
}


