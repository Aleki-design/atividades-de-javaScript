/*

Questões com if / else

1. Idade e classificação
Escreva um programa que leia a idade de uma pessoa e informe:
● "Criança" se tiver menos de 12 anos;
● "Adolescente" se tiver entre 12 e 17 anos;
● "Adulto" se tiver 18 anos ou mais.

*/

/* Versão errada */

// const prompt = require('prompt-sync')();

// console.log("Idade e classificação");
// let idadePessoa = parseInt(prompt("Informe qual é a sua idade: "));

// if (idadePessoa < 12){
//     console.log("É uma criança.");
// }else if (idadePessoa >= 17) {
//     console.log("É um adolescente.");
// } else {
//     console.log("É um adulto.");
// }

/* Versão corrigida: */

const prompt = require('prompt-sync')();

console.log("Idade e classificação");
let idadePessoa = parseInt(prompt("Informe qual é a sua idade: "));

if (idadePessoa < 12) {
    console.log("É uma criança.");
} else if (idadePessoa >= 12 && idadePessoa <= 17) {
    console.log("É um adolescente.");
} else {
    console.log("É um adulto.");
}
