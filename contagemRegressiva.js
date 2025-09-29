/*

Questões com for

8. Contagem regressiva
Crie um programa que exiba os números de 10 até 0 em ordem decrescente.

*/

/* Versão errada */

// console.log("Contagem regressiva");
// let numero = 10;

// for (let i = 0; i >= numero; i--){
//     console.log(i);
// }

// console.log("O programa regressiva terminou.");

/* Versão corrigida: */

console.log("Contagem regressiva");
let numero = 10;

for (let i = numero; i >= 0; i--) {
    console.log(i);
}

console.log("O programa regressiva terminou.");
