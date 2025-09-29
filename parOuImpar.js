/*

Questões com if / else

2. Número par ou ímpar
Faça um programa que leia um número e exiba se ele é par ou ímpar.

*/

/* Está certo */

const prompt = require('prompt-sync')(); // importa a biblioteca para ler dados do usuário

console.log("Número par ou ímpar"); // título do programa

let numero = parseInt(prompt("Informe um número: ")); // lê o número digitado e converte para inteiro

if (numero % 2 == 0) { // se o resto da divisão por 2 for zero
    console.log("Esse número é par."); // então é par
} else {
    console.log("Esse número é ímpar."); // senão, é ímpar
}

/* Se você quiser deixar ainda mais robusto, pode verificar se o usuário digitou realmente um número válido: */

// if (isNaN(numero)) {
//     console.log("Valor inválido! Digite um número.");
// } else if (numero % 2 === 0) {
//     console.log("Esse número é par.");
// } else {
//     console.log("Esse número é ímpar.");
// }