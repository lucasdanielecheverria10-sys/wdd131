// Informações do rodapé
const anoAtualSpan = document.getElementById("anoatual");
const ultimaModificacao = document.getElementById("ultimaModificacao");

if (anoAtualSpan) {
    anoAtualSpan.textContent = new Date().getFullYear();
}

if (ultimaModificacao) {
    ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;
}

// Trilhas exibidas em destaque na página inicial
const trilhasDestaque = [
    {
        nome: "Lagoinha do Leste",
        dificuldade: "difícil",
        distancia: 4.5,
        duracao: "Consulte as condições do percurso",
        localizacao: "Pântano do Sul",
        resumo: "Trilha conhecida pelas paisagens naturais e vista panorâmica.",
        imagem: "https://belaturismo.com/wp-content/uploads/2017/12/trilha-da-lagoinha-do-leste-por-anna-victoria-oikawa-maior-2.jpg"
    },
    {
        nome: "Costa da Lagoa",
        dificuldade: "moderada",
        distancia: 7.5,
        duracao: "Consulte as condições do percurso",
        localizacao: "Lagoa da Conceição",
        resumo: "Caminhada em meio à Mata Atlântica e à comunidade tradicional.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy6JEY-t1wsNZBh2c6Iz6IeQnq622hJrVIoWZPrOpMmw&s=10"
    },
    {
        nome: "Naufragados",
        dificuldade: "moderada",
        distancia: 3,
        duracao: "Consulte as condições do percurso",
        localizacao: "Caieira da Barra do Sul",
        resumo: "Percurso que leva a uma praia no extremo sul da ilha.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqou9VPAh9peHz7yusQdn4j2scKCzEARTVhIsXcVTGmg&s=10"
    }
];

function criarCartoesTrilhas() {
    const container = document.querySelector("#trilhas-destaque .trilhas-container");
    if (!container) return;

    container.innerHTML = "";

    trilhasDestaque.forEach((trilha) => {
        const article = document.createElement("article");
        article.classList.add("trilha-card");

        const img = document.createElement("img");
        img.loading = "lazy";
        img.src = trilha.imagem;
        img.alt = `Paisagem da trilha ${trilha.nome}`;

        const titulo = document.createElement("h3");
        titulo.textContent = trilha.nome;

        const resumo = document.createElement("p");
        resumo.classList.add("trilha-resumo");
        resumo.textContent = trilha.resumo;

        const info = document.createElement("p");
        info.classList.add("trilha-info");
        info.textContent = `Local: ${trilha.localizacao} | Distância informada: ${trilha.distancia} km | Dificuldade: ${trilha.dificuldade}`;

        const link = document.createElement("a");
        link.href = "trilhas.html";
        link.textContent = "Ver catálogo";

        article.append(img, titulo, resumo, info, link);
        container.appendChild(article);
    });
}

// O formulário inicial encaminha as preferências para os filtros do catálogo.
function configurarFormulario() {
    const form = document.querySelector("#form-trilha");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const dificuldade = document.querySelector("#experiencia").value;
        const distancia = document.querySelector("#distancia").value;
        const parametros = new URLSearchParams();

        if (dificuldade) parametros.set("dificuldade", dificuldade);
        if (distancia) parametros.set("distancia", distancia);

        window.location.href = `trilhas.html?${parametros.toString()}`;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    criarCartoesTrilhas();
    configurarFormulario();
});
