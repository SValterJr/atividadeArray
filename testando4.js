const prompt = require('prompt-sync') ({ sigint: true});

const lista = [];

for (let i=0; i<=10; i++){
    let nome = prompt("Escreva o nome de 10 pessoas.");
    lista[i] = nome;
}

console.log("Vamos verificar se o nome que procura esta na lista.");
console.log("Digite o nome que deseja procurar.");
let procura = prompt();
console.log('____________________');

    if(lista.includes(procura)){
        console.log("Achei a pessoa!!");
    } else {
        console.log("Não encontrei esta pessoa, tens certeza que ela esta na lista?");
    }
console.log('____________________');



