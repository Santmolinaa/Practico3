let litros = parseFloat(prompt("Ingrese la cantidad de litros de nafta consumidos:"));
let kilometros = parseFloat(prompt("Ingrese la cantidad de kilómetros recorridos:"));

let consumo = litros / kilometros;

alert("El consumo por kilómetro es: " + consumo.toFixed(2) + " litros/km");
