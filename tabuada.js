/*

Questões com for

7. Tabuada
Escreva um programa que exiba a tabuada do número 7 de 1 até 10.

*/

/* Versão errada */

// console.log("Tabuada");
// console.log("Tabuada de número 7");
// let tabuada = 11;

// for (let i = 1; i <= tabuada; i++){
//     console.log(7 * i);
// }

// console.log("Fim da tabuada.");

/* Versão corrigida: */

console.log("Tabuada");
console.log("Tabuada do número 7");

for (let i = 1; i <= 10; i++) {  // vai de 1 até 10
    console.log(`7 x ${i} = ${7 * i}`);
}

console.log("Fim da tabuada.");