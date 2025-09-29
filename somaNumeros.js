/*

Questões com for

9. Soma de números
Faça um programa que calcule e mostre a soma de todos os números de 1 até 100.

*/

/* Versão errada */

// console.log("Soma de números");
// const prompt = require('prompt-sync')();

// let numero = 100;
// let soma = parseInt(prompt("Digite um número para somar: "));

// for (let i = 1; i <= numero; i++){
//     console.log(i + soma);
// }

// console.log("Fim da soma.");

/* Versão corrigida: */

console.log("Soma de números");

let soma = 0;

for (let i = 1; i <= 100; i++) {
    soma = soma + i; // acumula a soma
}

console.log("A soma de 1 até 100 é: " + soma);