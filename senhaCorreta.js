/*

Questões com while

10. Senha correta
Faça um programa que peça para o usuário digitar uma senha até que ele acerte a senha
correta ("1234").

*/

/* Versão errada */

// const prompt = require('prompt-sync')();

// console.log("Senha correta");
// let senha = parseInt(prompt("Digite uma senha forte para salvar: "));
// let minhaSenha;

// while (senha == minhaSenha){
//     minhaSenha = parseInt(prompt("Digite a sua senha: "));
//     i++;
// }

// console.log("A sua senha está errado.");

/* Versão corrigida: */

// const prompt = require('prompt-sync')();

// console.log("Senha correta");

// const senhaCorreta = "1234"; // senha fixa
// let tentativa = prompt("Digite a senha: ");

// while (tentativa !== senhaCorreta) {
//     console.log("Senha incorreta, tente novamente.");
//     tentativa = prompt("Digite a senha: ");
// }

// console.log("Parabéns! Você acertou a senha.");

/* o usuário defina a própria senha primeiro, e depois o programa peça para ele digitá-la até acertar. */

const prompt = require('prompt-sync')();

console.log("Defina sua senha:");
const senhaCorreta = prompt("Digite a senha que você quer usar: ");

console.log("\nAgora tente acessar usando sua senha.");

let tentativa = prompt("Digite a senha: ");

while (tentativa !== senhaCorreta) {
    console.log("Senha incorreta, tente novamente.");
    tentativa = prompt("Digite a senha: ");
}

console.log("Parabéns! Você acertou a senha.");