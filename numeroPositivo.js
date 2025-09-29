/*

Questões com do...while

15. Número positivo
Faça um programa que continue pedindo ao usuário para digitar um número até que ele
informe um número positivo.

*/

const prompt = require('prompt-sync')();

let numero;

do {
    numero = parseInt(prompt("Digite um número positivo: "));
    if (numero <= 0) {
        console.log("Número inválido! Tente novamente.");
    }
} while (numero <= 0);

console.log("Você digitou o número positivo: " + numero);