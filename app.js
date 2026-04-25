// Pedir números
var num1 = parseFloat(prompt("Ingrese el primer número:"));
var num2 = parseFloat(prompt("Ingrese el segundo número:"));

// Pedir operación
var operacion = prompt("Ingrese la operación (+, -, *, /):");

// Condicionales
if (operacion == "+") {
    var resultado = num1 + num2;
    alert("Resultado: " + resultado);

} else if (operacion == "-") {
    var resultado = num1 - num2;
    alert("Resultado: " + resultado);

} else if (operacion == "*") {
    var resultado = num1 * num2;
    alert("Resultado: " + resultado);

} else if (operacion == "/") {
    if (num2 != 0) {
        var resultado = num1 / num2;
        alert("Resultado: " + resultado);
    } else {
        alert("No se puede dividir por cero");
    }

} else {
    alert("Operación no válida");
}

