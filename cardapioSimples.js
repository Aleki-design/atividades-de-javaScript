/*

Questões com switch case

5. Cardápio de restaurante
Faça um programa que mostre um cardápio simples:
1 - Pizza
2 - Hambúrguer
3 - Salada
4 - Sair
O usuário deve digitar a opção e o programa deve exibir o prato escolhido (ou encerrar se
escolher a opção 4).

*/

/* Versão errada */

// const prompt = require('prompt-sync')();

// console.log("Cardápio de restaurante");
// console.log("1 - Pizza" + "2 - Hambúrguer" + "3 - Salada" + "4 - Sair/n");
// let opcao = parseInt(prompt("Digite a opção: "));

// switch (opcao != 4){
//     case 1: "Categoria" + "  Sabores"
//     "Pizzas tradicionais" + "  Calabresa; Frango com catupiry; Portuguesa; 4 queijos."
//     "Pizzas salgadas diferenciadas" + "  Camarão; Sushi; Frango ao barbecue; Peito de peru com cream cheese."
//     break;
//     case 2: "Hambúrguer Tradicional (pão, carne e queijo), o X-Salada (com alface e tomate) e variações básicas com bacon ou cebola caramelizada, acompanhados de batatas fritas, anéis de cebola ou salada"
//     break;
//     case 3: "Salada de cogumelos por 3 Reais."

//     default:

//     console.log("Esse número que você me informou não existe.");
// }

/* Versão corrigida: */

const prompt = require('prompt-sync')();

console.log("Cardápio de restaurante");
console.log("1 - Pizza");
console.log("2 - Hambúrguer");
console.log("3 - Salada");
console.log("4 - Sair");

let opcao = parseInt(prompt("Digite a opção: "));

switch (opcao) {
    case 1:
        console.log("🍕 Opção escolhida: Pizza");
        console.log("Sabores: Calabresa, Frango com catupiry, Portuguesa, 4 queijos...");
        break;
    case 2:
        console.log("🍔 Opção escolhida: Hambúrguer");
        console.log("Tipos: Tradicional, X-Salada, com bacon, cebola caramelizada...");
        break;
    case 3:
        console.log("🥗 Opção escolhida: Salada");
        console.log("Exemplo: Salada de cogumelos por 3 Reais.");
        break;
    case 4:
        console.log("Saindo do sistema...");
        break;
    default:
        console.log("Esse número que você me informou não existe.");
}
