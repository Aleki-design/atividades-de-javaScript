/*

Questões com while

11. Números pares
Utilizando while, exiba todos os números pares entre 1 e 50.

*/

/* Versão errada */

// console.log("Números pares");
// let numerosPares = 50;

// while (numerosPares % 2 == 0){
//     console.log("Esses números são pares: " + numeroPares);
//     i++;
// }

// console.log("Fim."); 

/* Versão corrigida: */

console.log("Números pares");

let i = 1; // contador começa em 1

while (i <= 50) { 
    if (i % 2 === 0) { // verifica se o número é par
        console.log(i);
    }
    i++; // incrementa para não ficar em loop infinito
}

console.log("Fim.");
