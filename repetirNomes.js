/*

Questões com do...while

14. Repetir nomes
Crie um programa que pergunte ao usuário se ele deseja digitar um nome.
● Enquanto ele responder "sim", o programa deve continuar pedindo nomes.
● Se responder "não", o programa deve encerrar.

*/

const prompt = require('prompt-sync')();

let resposta;

do {
    let nome = prompt("Digite um nome: ");
    console.log("Você digitou: " + nome);

    resposta = prompt("Deseja digitar outro nome? (Sim/não): ").toLowerCase();

} while (resposta === "sim");

console.log("Programa encerrado.");