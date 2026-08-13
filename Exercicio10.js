function CalcularDsconto(preco, desconto) {

    let ValorDesconto = preco * desconto / 100;
    return precoFinal = preco - ValorDesconto ;
    
}

 let ValorFinal = CalcularDsconto(200, 15);
 console.log(ValorFinal)