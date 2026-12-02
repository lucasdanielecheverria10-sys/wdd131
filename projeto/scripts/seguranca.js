const CHAVE_STORAGE = "checklistTrilha";

const itens = [
    "Água suficiente",
    "Alimentação",
    "Calçado adequado",
    "Protetor solar",
    "Celular carregado",
    "Previsão do tempo conferida"
];

const lista = document.querySelector("#lista-checklist");
const progressoEl = document.querySelector("#progresso");
const btnLimpar = document.querySelector("#btn-limpar");

// Carrega os dados com segurança usando Set para evitar duplicatas
function carregarConcluidos() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];
        // Filtra apenas índices válidos caso a lista 'itens' seja alterada no futuro
        const validos = salvo.filter(idx => Number.isInteger(idx) && idx >= 0 && idx < itens.length);
        return new Set(validos);
    } catch {
        return new Set();
    }
}

let concluidos = carregarConcluidos();

function salvarConcluidos() {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify([...concluidos]));
}

function atualizarProgresso() {
    const total = itens.length;
    const feitos = concluidos.size;

    if (feitos === total) {
        progressoEl.textContent = `Tudo pronto! Todos os ${total} itens preparados.`;
    } else {
        progressoEl.textContent = `${feitos} de ${total} itens preparados.`;
    }
}

function mostrarChecklist() {
    // Constrói todo o HTML de uma vez antes de inserir no DOM (melhor performance)
    const html = itens.map((item, index) => {
        const marcado = concluidos.has(index) ? "checked" : "";
        return `
      <label class="checklist-item">
        <input type="checkbox" value="${index}" ${marcado}>
        <span>${item}</span>
      </label>
    `;
    }).join("");

    lista.innerHTML = html;
    atualizarProgresso();
}

// Eventos
lista.addEventListener("change", (event) => {
    if (event.target.type !== "checkbox") return;

    const index = Number(event.target.value);

    if (event.target.checked) {
        concluidos.add(index);
    } else {
        concluidos.delete(index);
    }

    salvarConcluidos();
    atualizarProgresso();
});

btnLimpar.addEventListener("click", () => {
    concluidos.clear();
    salvarConcluidos();
    mostrarChecklist();
});

// Inicialização
mostrarChecklist();
