const prompt = require('prompt-sync') ({ sigint: true});

let vetorOriginal = [];
let vetor2 = [];
    
for (let i = 0; i < 10;){
    var numOr = prompt('Digite um número inteiro e positivo.');
    numOr = Number(numOr);

    if(Number.isInteger(numOr)){
        if(numOr > 0){
            vetorOriginal[i] = numOr;
        } else {
            console.log("Você não digitou um numero positivo");
            i--;
        }
    } else {
        console.log("Você não digitou um número inteiro.");
        i--;
    }

    if (i % 2 === 0){
        vetor2.push(numOr / 2);
    } else {
        vetor2.push(numOr * 3);
    }
    
    i++;
}

console.log(vetorOriginal);
console.log(vetor2);