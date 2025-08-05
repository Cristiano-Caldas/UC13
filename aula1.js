// var pessoa = {
//     nome:"Carlos",
//     idade:18,
//     salario:4500,
//     endereco:{
//         rua:"Carlos Silva",
//         numero:23,
//         cep:"08666-123",
//         bairro:"Silva Rocha",
//         cidade:"Santana",
//         estado:"SP"
//     }
// }

// console.log(pessoa.endereco.numero)

// function verificar_idade(pessoa){
//     if(pessoa.idade>=18){
//         return true
//     }
//     else{
//         return false
//     }
// }
//  function calcularPercentualUmTerco(pessoa,percentual){
//     let valorPercentual = 

//  }

var pessoa = {
    nome:"Carlos",
    nascimento:2000,
    estadoCivil: "Casado",
    calcularIdade: function(){
        return 2025-this.nascimento;//pegando nascimento 
    }
}
console.log(pessoa.calcularIdade())//