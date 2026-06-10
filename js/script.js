function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultadoDiv = document.getElementById('resultado');

    if (isNaN(peso) || isNaN(altura) || altura === 0) {
        resultadoDiv.innerHTML = "Por favor, preencha os campos corretamente.";
        return;
    }

    // Fórmula do IMC: peso / (altura * altura)
    const imc = peso / (altura * altura);
    let classificacao = "";

    // Classificação baseada no IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    resultadoDiv.innerHTML = `Seu IMC: ${imc.toFixed(2)} - ${classificacao}`;
}