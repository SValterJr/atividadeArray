const prompt = require('prompt-sync') ({ sigint: true});

let vetor = [];
    
for (let i = 0; i < 10;) {
    var num = prompt('Digite um numero inteiro e positivo.');
    num = Number(num);
    if(Number.isInteger(num)){
        if(num > 0){
            if (i % 2 == 0) {
                num = num / 2;
                vetor[i] = num;
                i++;
            } else {
                num = num * 3;
                vetor[i] = num;
                i++;
            }
        } else {
            console.log("Você não digitou um numero positivo");
            i--;
        }
        
    } else {
        console.log("Você não digitou um número inteiro.");
        i--;
    }
}
console.log(vetor);