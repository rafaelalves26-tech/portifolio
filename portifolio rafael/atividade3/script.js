let nota1tri;
let nota2tri;
let nota3tri;
function calcular(){
    nota1tri = Number(prompt("Qual e sua nota do primeiro trimestre?"));
    nota2tri = Number(prompt("Qual e sua nota do segundo trimestre?"));
    nota3tri = Number(prompt("Qual e sua nota do terceiro trimestre?"));
    let resultado = 180 - (nota1tri + nota2tri + nota3tri);

    if (resultado <=0) {
        alert("Parabens!Voce passou de ano");
    }

    else{
        alert("Ops, falta " + resultado + " pontos para voce passar de ano");
    }
}