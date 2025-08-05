const mensagem=require("../aluno")

function mostrarMensagem(aluno){
    console.log(`O aluno ${aluno.nome}  esta ${aluno.mensagem} `)
}

module.exports = mostrarMensagem
