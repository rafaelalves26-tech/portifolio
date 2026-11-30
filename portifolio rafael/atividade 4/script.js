
let resultado;
let numero;

function parouimpar() {
    numero = Number(prompt("Qual e seu numero?"));
    resultado = numero % 2;

    if (resultado === 0) {
        alert("Seu numero e par");
    } else {
        alert("Seu numero e impar");
    }
}
