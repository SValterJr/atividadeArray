const prompt = require('prompt-sync') ({ sigint: true});

let newVetor = [];
let linha;
let i;

for (i = 0; i <10; i++){
    linha = prompt("Digite um número. ");
    newVetor[i] = linha;
}

console.log(newVetor);

let newVetor2 = [];
newVetor2 = newVetor.slice().reverse();

console.log(newVetor2);