console.log("Olá, mundo!");
// comentário de linha
/* comentátio de 
bloco */

//variáveis

var nome = "joão"; // variável global
let idade = 30; //variavel de bloco
const PI = 3.14; // constante,não pode ser reatribuida

console.log(nome);
console.log(idade);
console.log(PI);

//Operadores 
let a = 10;
let b = 5;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);

//operadores de comparação
console.log(a>b);
console.log(a<b);
console.log(a>=b);
console.log(a<=b);
console.log(a==b);
console.log(a===b);
console.log(a!=b);
console.log(a!==b);

//operadores lógicos
let x = true;
let y = false;
console.log(x && y);//AND
console.log(x || y);//OR
console.log(!x);//NOT

nome = "Maria";
idade =  25;

// concatenando strings e variaveis
console.log("Nome: " + nome, "Idade: " + idade);

console.log(`Nome: ${nome}, Idade: ${idade}`); // interpolação com crase

console.log(typeof nome); // verificar o tipo da variável

let idades = 18

if (idades >= 18) {
    console.log("Você é maior de idade");
} else {
    console.log("Você é menor de idade");
}   

//Operador ternário
let resultados = (idades >= 18) ? "Maior de idade" : "Menor de idade";
console.log(resultados);

//comparação se o número é par ou ímpar
//utilizando o operador módulo para verificar o resto da divisão por 2
Num1 = 10;
if (Num1 % 2 === 0) {
    console.log("O número é par");
} else {
    console.log("O número é ímpar");
}   

//estrutura de repetição
for (let i = 0; i < 5; i++) {
    console.log("Contagem:", i);
}   

//arrays
let frutas = ["maçã", "banana", "laranja"];
console.log(frutas[0]); // acessar o primeiro elemento do array
console.log(frutas.length); // verificar o tamanho do array 


// calcuadora
let num1 = 10;
let num2 = 5;
let operador = "+"; // pode ser +, -, * ou /

let resultado;

if (operador === "+") {
    resultado = num1 + num2;
} else if (operador === "-") {
    resultado = num1 - num2;
} else if (operador === "*") {
    resultado = num1 * num2;
} else if (operador === "/") {
    resultado = num1 / num2;
} else {
    console.log("Operador inválido");
}

console.log("Resultado:", resultado);

// Calculadora de IMC
let peso = 70; // em kg
let altura = 1.75; // em metros
let imc = peso / (altura * altura);
console.log("IMC:", imc.toFixed(2)); // arredondar para 2 casas decimais
