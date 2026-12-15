let number = [];
let number1 = prompt("Syötä luku: ");

while (number1 !== "" && number1 !== null) {
    number += Number(number1);
    number1 = prompt("Syötä luku: ")
}
if (number.length === 0){
    alert("Et syöttänyt yhtään lukua")
} else {
    alert("Syöttämäsi luvut ovat " + number)
}


