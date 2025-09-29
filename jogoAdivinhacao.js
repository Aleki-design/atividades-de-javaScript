/*

Questões com while

12. Jogo da adivinhação
Escreva um programa que defina um número secreto (por exemplo, 8).
Peça ao usuário para tentar adivinhar o número até que ele acerte.

*/

/* Versão errada */

// const prompt = require('prompt-sync')();

// console.log("Jogo da adivinhação");
// let numeroSecreto = 22;
// let adivinhar = parseInt(prompt("Digite o número secreto da adivinhação: "));

// while (numeroSecreto == adivinhar){
//     console.log("Está certo.");
// }

// console.log("Está errado.");

/* Versão corrigida: */

const prompt = require('prompt-sync')();

console.log("Jogo da adivinhação");
let numeroSecreto = 22;
let adivinhar = parseInt(prompt("Digite o número secreto da adivinhação: "));

// Continua pedindo até acertar
while (adivinhar != numeroSecreto) {
    console.log("Está errado, tente novamente.");
    adivinhar = parseInt(prompt("Digite o número secreto da adivinhação: "));
}

console.log("Parabéns! Você acertou.");