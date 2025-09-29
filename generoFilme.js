/*

Questões com switch case

6. Sugestão de filmes
Peça ao usuário para digitar um gênero de filme (Ação, Comédia, Drama).
Utilize switch case para exibir uma sugestão de filme de acordo com o gênero
informado.

*/

/* Versão errada */

// const prompt = require('prompt-sync')();

// console.log("Sugestão de filmes");
// let generoFilme = parseInt(prompt("Digite um gênero de filme: "));

// switch (generoFilme){
//     case "Ação": "Furiosa: Uma Saga Mad Max (2024) e Superman (2025), clássicos como O Exterminador do Futuro 2 e Tropa de Elite, e franquias como Missão: Impossível e Velozes e Furiosos"
//     break;
//     case "Comédia": "Monty Python em Busca do Cálice Sagrado e Os Caça-Fantasmas até sucessos mais recentes como Barbie e Minha Irmã e Eu, passando por opções nacionais como O Auto da Compadecida e Mussum, o Filmis"
//     break;
//     case "Drama": "Nosso Lar 2: Os Mensageiros"
//     break;
    
//     default: console.log("Esse gênero não tem aqui ainda.");
// }

/* Versão corrigida: */

const prompt = require('prompt-sync')();

console.log("Sugestão de filmes");
let generoFilme = prompt("Digite um gênero de filme (Ação, Comédia, Drama): ");

// Deixa tudo minúsculo para facilitar a comparação
switch (generoFilme.toLowerCase()) {
    case "ação":
        console.log("Sugestões: Furiosa: Uma Saga Mad Max, Superman, O Exterminador do Futuro 2, Tropa de Elite, Missão: Impossível e Velozes e Furiosos.");
        break;
    case "comédia":
        console.log("Sugestões: Monty Python em Busca do Cálice Sagrado, Os Caça-Fantasmas, Barbie, Minha Irmã e Eu, O Auto da Compadecida e Mussum, o Filmis.");
        break;
    case "drama":
        console.log("Sugestão: Nosso Lar 2: Os Mensageiros.");
        break;
    default:
        console.log("Esse gênero não tem aqui ainda.");
}
