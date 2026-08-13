function CalcularDsconto(preco, desconto) {

    let ValorDesconto = preco * desconto / 100;
    return preco - ValorDesconto;
    
}

 let ValorFinal = CalcularDsconto(100, 10);
 console.log(ValorFinal)