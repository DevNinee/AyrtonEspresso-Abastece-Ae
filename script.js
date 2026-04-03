const precos = {
    gasolina: 6.79,
    etanol: 5.79,
    diesel: 5.99
};

const atualizarValor = () => {
    const tipo = document.getElementById("combustivel").value;
    const litrosRaw = document.getElementById("litros").value;
    const litros = parseFloat(litrosRaw);
    const precoPorLitro = precos[tipo] || 0;

    calcularAbastecimento(precoPorLitro, litros, false);
};

const calcularAbastecimento = (precoCombustivel, litros, exibirAlertaVazio) => {
    const resultadoEl = document.getElementById("resultado");

    if (isNaN(litros) || litros <= 0) {
        if (exibirAlertaVazio && isNaN(litros)) {
            alert("O campo está vazio! Por favor, insira a quantidade.");
        } else if (litros < 0) {
            alert("Valores negativos não são permitidos!");
        }
        resultadoEl.textContent = "R$ 0,00";
        return;
    }

    const valorTotal = precoCombustivel * litros;
    const valorFormatado = valorTotal.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    resultadoEl.textContent = valorFormatado;
};

// Eventos de atualização em tempo real
document.getElementById("combustivel").addEventListener("change", atualizarValor);
document.getElementById("litros").addEventListener("input", atualizarValor);

document.getElementById("formCombustivel").addEventListener("submit", (e) => {
    e.preventDefault();
    const tipo = document.getElementById("combustivel").value;
    const litrosRaw = document.getElementById("litros").value;
    const litros = parseFloat(litrosRaw);
    const precoPorLitro = precos[tipo] || 0;

    calcularAbastecimento(precoPorLitro, litros, litrosRaw === "");
});

