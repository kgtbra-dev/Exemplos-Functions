function VerificarAprovacao(media) {
    if (media>= 6) {
        return "aprovado"
    } else {
        return "Reprovado"
    }
    
}

console.log(VerificarAprovacao(8));
console.log(VerificarAprovacao(4));