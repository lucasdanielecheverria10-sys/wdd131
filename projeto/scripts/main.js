const anoAtualSpan = document.getElementById("anoatual");
const ultimaModificacaoParagraph =
    document.getElementById("ultimaModificacao");

const anoAtual = new Date().getFullYear();

anoAtualSpan.textContent = anoAtual;
// monstar data atual 
ultimaModificacaoParagraph.textContent =
    `Última modificação: ${document.lastModified}`;


// trilhas em destaque 
const trilhas = [
    {
        nome: "Lagoinha do Leste",
        dificuldade: "difícil",
        distancia: 4.5,
        duracao: "~2h30",
        localizacao: "Pântano do Sul",
        resumo: "Vista panorâmica inesquecível do alto do Morro da Coroa.",
        imagem: "https://belaturismo.com/wp-content/uploads/2017/12/trilha-da-lagoinha-do-leste-por-anna-victoria-oikawa-maior-2.jpg"
    },
    {
        nome: "Costa da Lagoa",
        dificuldade: "moderada",
        distancia: 7.5,
        duracao: "~2h00",
        localizacao: "Lagoa da Conceição",
        resumo: "Chegada em vila histórica com restaurantes típicos e banho de cachoeira.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy6JEY-t1wsNZBh2c6Iz6IeQnq622hJrVIoWZPrOpMmw&s=10"
    },
    {
        nome: "Naufragados",
        dificuldade: "moderada",
        distancia: 3,
        duracao: "~1h00",
        localizacao: "Caieira da Barra do Sul",
        resumo: "Praia isolada no extremo sul com farol histórico e vista para ilhas.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqou9VPAh9peHz7yusQdn4j2scKCzEARTVhIsXcVTGmg&s=10"
    }
];

function criarCartoesTrilhas() {
    const container = document.querySelector("#trilhas-destaque .trilhas-container");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    trilhas.forEach((trilha) => {
        // 1. Cria o cartão <article>
        const article = document.createElement("article");
        article.classList.add("trilha-card");

        // 2. Cria a imagem usando o link direto do objeto
        const img = document.createElement("img");
        img.loading = "lazy";
        img.src = trilha.imagem;
        img.alt = `Paisagem da trilha ${trilha.nome}`;

        // 3. Cria o título <h3>
        const h3 = document.createElement("h3");
        h3.textContent = trilha.nome;

        // 4. Cria o resumo atrativo <p>
        const pResumo = document.createElement("p");
        pResumo.classList.add("trilha-resumo");
        pResumo.textContent = trilha.resumo;

        // 5. Cria o parágrafo de informações técnicas <p>
        const pInfo = document.createElement("p");
        pInfo.classList.add("trilha-info");
        pInfo.innerHTML = `Local: ${trilha.localizacao} <br> Distância: ${trilha.distancia} km | Duração: ${trilha.duracao} <br> Dificuldade: ${trilha.dificuldade}`;

        // 6. Cria o link <a>
        const link = document.createElement("a");
        link.href = "trilhas.html";
        link.textContent = "Ver trilha";

        // 7. Monta o cartão e insere no container
        article.appendChild(img);
        article.appendChild(h3);
        article.appendChild(pResumo);
        article.appendChild(pInfo);
        article.appendChild(link);

        container.appendChild(article);
    });
}

document.addEventListener("DOMContentLoaded", criarCartoesTrilhas);
