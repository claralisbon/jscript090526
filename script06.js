function recebeidade() {
    function mensagem(idade) {
        return " idade informada: " + idade
    }

    let idade = prompt("Digite a idade: ");
    if (confirm("Confirma a idade informada: " + idade + "?"))
        document.write(mensagem(idade) + "confirmada.");
    else
        document.write(mensagem(idade) + "não confirmada");
}