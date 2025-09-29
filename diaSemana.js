/*

Questões com switch case

4. Dia da semana
Peça ao usuário um número de 1 a 7 e exiba qual é o dia da semana correspondente.

*/

/* Versão errada */

// const prompt = require('prompt-sync')();

// console.log("Dia da semana");
// let numeroUsuario = parseInt(prompt("Informe qual é o dia da semana de 1 à 7: "));

// switch (numeroUsuario){
//     case 1: "DOMINGO"
//     break;
//     case 2: "SEGUNDA-FEIRA"
//     break;
//     case 3: "TERÇA-FEIRA"
//     break;
//     case 4: "QUARTA-FEIRA"
//     break;
//     case 5: "QUINTA-FEIRA"
//     break;
//     case 6: "SEXTA-FEIRA"
//     break;
//     case 7: "SABADO"
//     break;
//     default: console.log("Deu erro. Digite novamente.");
// }

/* Versão corrigida: */

const prompt = require('prompt-sync')();

console.log("Dia da semana");
let numeroUsuario = parseInt(prompt("Informe qual é o dia da semana de 1 à 7: "));

switch (numeroUsuario) {
    case 1: 
        console.log("DOMINGO");
        break;
    case 2: 
        console.log("SEGUNDA-FEIRA");
        break;
    case 3: 
        console.log("TERÇA-FEIRA");
        break;
    case 4: 
        console.log("QUARTA-FEIRA");
        break;
    case 5: 
        console.log("QUINTA-FEIRA");
        break;
    case 6: 
        console.log("SEXTA-FEIRA");
        break;
    case 7: 
        console.log("SÁBADO");
        break;
    default: 
        console.log("Deu erro. Digite um número de 1 a 7.");
}
