// Crie um programa que solicite ao usuário três notas de um aluno e calcule a média final.

let prompt = require('prompt-sync')();

console.log("Digite a primeira nota:");
let nota1 = parseFloat(prompt());
console.log("Digite a segunda nota:");
let nota2 = parseFloat(prompt());
console.log("Digite a terceira nota:");
let nota3 = parseFloat(prompt());       

let media = (nota1 + nota2 + nota3) / 3;
console.log("A média final do aluno é: " + media.toFixed(2));

// com condicionais

if (media >= 7.0) {
    console.log("O aluno foi aprovado!");
} else if (media >= 5.0) {
    console.log("O aluno está de recuperação.");
} else {
    console.log("O aluno foi reprovado.");
}