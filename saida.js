//estudo
let prompt = require('prompt-sync')();
//utilizar dependencia que instei (prompt-sync)

console.log("digite o primeiro valor:");
let valor1 = prompt();
console.log("digite o segundo valor:");
let valor2 = prompt();
console.log(valor1 + " + " + valor2 + " = " + (parseInt(valor1) + parseInt(valor2)));