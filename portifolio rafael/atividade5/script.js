function botao() {
    let numero1 = Number(prompt("Digite um numero"));
    let numero2 = Number(prompt("Digite outro numero"));

    if (numero1 > numero2) {
        alert("O " + numero1 + " e maior que " + numero2);
    }else if(numero2 > numero1){
        alert("O " + numero2 + " e maior que "+ numero1);
    }else{
        alert("Os numeros sao iguais");
    }
}