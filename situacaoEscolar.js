/*

Questões com if / else

3. Situação escolar
Crie um programa que receba a nota de um aluno (0 a 10) e informe:
● "Reprovado" se a nota for menor que 6;
● "Recuperação" se a nota estiver entre 6 e 7.9;
● "Aprovado" se a nota for maior ou igual a 8.

*/

/* Versão errada */

// const prompt = require('prompt-sync')();

// console.log("Situação escolar");
// let notaAluno = parseInt(prompt("Informe qual é a sua nota: "));

// if (notaAluno >= 8){
//     console.log("Aluno aprovado.");
// }else if (notaAluno >= 6) {
//     console.log("Aluno de recuperação.");
// } else {
//     console.log("Aluno reprovado.");
// }

/* Versão corrigida: */

const prompt = require('prompt-sync')();

console.log("Situação escolar");
let notaAluno = parseFloat(prompt("Informe qual é a sua nota: "));

if (notaAluno >= 8) {
    console.log("Aluno aprovado.");
} else if (notaAluno >= 6) {
    console.log("Aluno de recuperação.");
} else {
    console.log("Aluno reprovado.");
}
