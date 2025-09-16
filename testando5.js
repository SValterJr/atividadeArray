// Importa o prompt-sync para ler valores do usuário
const prompt = require('prompt-sync')({ sigint: true });

let lista1 = [];
let lista2 = [];

let listaMenos = [];
let listaMais = [];
let listaMulti = [];

let teto;
let piso;

console.log("Vamos criar um array de números e fazer algumas contas com eles.\n");
console.log("Primeiro preciso que me diga entre quais números quer fazer seu array.\n");

// Lê e converte os valores digitados para número
console.log("O número mínimo:");
piso = Number(prompt());

console.log("O número máximo:");
teto = Number(prompt());

// Gera a primeira lista de números aleatórios
for (let i = 0; i <= 20; i++) {
    lista1[i] = Math.floor(Math.random() * (teto - piso + 1)) + piso;
}

console.log("Esta é a primeira lista gerada com números aleatórios:");
console.log(lista1);
console.log('____________________');

// Gera a segunda lista de números aleatórios
for (let i = 0; i <= 20; i++) {
    lista2[i] = Math.floor(Math.random() * (teto - piso + 1)) + piso;
}

console.log("Esta é a segunda lista gerada com números aleatórios:");
console.log(lista2);
console.log('____________________');

// Soma os elementos das duas listas
for (let i = 0; i <= 20; i++) {
    listaMais[i] = lista1[i] + lista2[i];
}

console.log("Esta é a lista gerada com a soma das duas primeiras listas:");
console.log(listaMais);
console.log('____________________');

// Subtrai os elementos das duas listas
for (let i = 0; i <= 20; i++) {
    listaMenos[i] = lista1[i] - lista2[i];
}

console.log("Esta é a lista gerada com a subtração das duas primeiras listas:");
console.log(listaMenos);
console.log('____________________');

// Multiplica os elementos das duas listas
for (let i = 0; i <= 20; i++) {
    listaMulti[i] = lista1[i] * lista2[i];
}

console.log("Esta é a lista gerada com a multiplicação das duas primeiras listas:");
console.log(listaMulti);
console.log('____________________');
