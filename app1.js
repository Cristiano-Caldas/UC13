const dividir = require("./calculadora/divisao");
const multiplicar = require("./calculadora/multiplicacao");
const somar = require("./calculadora/soma");
const subtracao = require("./calculadora/subtracao");
const operacoes=require("./calculadora/operacoes")

console.log(somar(34,30))
console.log(subtracao(34,30))
console.log(multiplicar(34,30))
console.log(dividir(34,30))

console.log(operacoes.multiplicar(100,20))