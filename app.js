let titulo = document.querySelector("h1");
titulo.innerHTML = "Hora do desafio";

function botaoClicado(){
    console.log("O botão foi clicado!");
}

function alerta(){
    alert("Eu amo JS");
}

function mensagem(){
    let cidade = prompt("Digite o nome de uma cidade")
alert(`Estive em ${cidade} e lembrei de você!`);
}

function soma(){
    let numero1 = parseInt(prompt("Digite o primeiro número:"));
    
    let numero2 = parseInt(prompt("Digite o segundo número:"));
    let resultado = numero1 + numero2;

    alert(`a soma de ${numero1} e ${numero2} é ${resultado}!`)
}

