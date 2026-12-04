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

function carregarConcluidos() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];
        const validos = salvo.filter(
            (indice) => Number.isInteger(indice) && indice >= 0 && indice < itens.length
        );
        return new Set(validos);
    } catch (erro) {
        console.warn("Não foi possível recuperar o checklist salvo.", erro);
        return new Set();
    }
}

let concluidos = carregarConcluidos();

function salvarConcluidos() {
    try {
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify([...concluidos]));
    } catch (erro) {
        console.warn("Não foi possível salvar o checklist neste navegador.", erro);
    }
}

function atualizarProgresso() {
    if (!progressoEl) return;

    const total = itens.length;
    const feitos = concluidos.size;

    progressoEl.textContent = feitos === total
        ? `Tudo pronto! Todos os ${total} itens preparados.`
        : `${feitos} de ${total} itens preparados.`;
}

function mostrarChecklist() {
    if (!lista) return;

    lista.innerHTML = itens.map((item, indice) => {
        const marcado = concluidos.has(indice) ? "checked" : "";
        return `
            <label class="checklist-item">
                <input type="checkbox" value="${indice}" ${marcado}>
                <span>${item}</span>
            </label>
        `;
    }).join("");

    atualizarProgresso();
}

if (lista) {
    lista.addEventListener("change", (event) => {
        if (!event.target.matches('input[type="checkbox"]')) return;

        const indice = Number(event.target.value);
        if (!Number.isInteger(indice) || indice < 0 || indice >= itens.length) return;

        if (event.target.checked) {
            concluidos.add(indice);
        } else {
            concluidos.delete(indice);
        }

        salvarConcluidos();
        atualizarProgresso();
    });
}

if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
        concluidos.clear();
        salvarConcluidos();
        mostrarChecklist();
    });
}

mostrarChecklist();
