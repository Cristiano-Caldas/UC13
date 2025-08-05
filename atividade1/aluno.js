function calcularMedia(notas){
    const media= notas.reduce((acumulador,anterior)=>{
        return acumulador+anterior
    },0)
    return media / notas.length
}

function verificarSituacao(alunos){
    if (calcularMedia(alunos.notas)>=7){
        return ("aprovado")
    }else if(calcularMedia>=5){
        return ('Recuperacao')
    }else{
        return("Reprovado")
    }
}
module. exports = verificarSituacao

console.log(verificarSituacao)


