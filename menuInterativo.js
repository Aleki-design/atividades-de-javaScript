/*

Questões com do...while

13. Menu interativo
Faça um programa que exiba um menu com as opções:
1 - Ver saldo
2 - Sacar
3 - Sair
O programa deve continuar mostrando o menu até que o usuário escolha a opção 3.

*/

const prompt = require('prompt-sync')();

let opcao;
let saldo = 1000;

do {
    
    opcao = parseInt(prompt(
      "=== MENU BANCO ===\n" +
      "1 - Ver saldo\n" +
      "2 - Sacar\n" +
      "3 - Sair\n" +
      "Escolha uma opção:"
    ));
   
    switch (opcao) {
        case 1:
            console.log(`Seu saldo atual é: R$${saldo.toFixed(2)}`);
            break;
        case 2:
            let saque = parseFloat(prompt("Digite o valor para sacar: "));
            if (saque > saldo) {
                console.log("Saldo insuficiente!");
            } else {
                saldo -= saque;
                console.log(`Você sacou R$${saque.toFixed(2)}. Saldo restante: R$${saldo.toFixed(2)}`);
            }
            break;
        case 3:
            console.log("Saindo do sistema... Até logo!");
            break;
        default:
            console.log("Opção inválida! Tente novamente.");    
    }

} while (opcao !== 3);