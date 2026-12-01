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
        localizacao: "Pântano do Sul",
        imagem: "https://belaturismo.com/wp-content/uploads/2017/12/trilha-da-lagoinha-do-leste-por-anna-victoria-oikawa-maior-2.jpg"
    },
    {
        nome: "Costa da Lagoa",
        dificuldade: "moderada",
        distancia: 7.5,
        localizacao: "Lagoa da Conceição",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy6JEY-t1wsNZBh2c6Iz6IeQnq622hJrVIoWZPrOpMmw&s=10"
    },
    {
        nome: "Naufragados",
        dificuldade: "moderada",
        distancia: 3,
        localizacao: "Caieira da Barra do Sul",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqou9VPAh9peHz7yusQdn4j2scKCzEARTVhIsXcVTGmg&s=10"
    }
];

function criarCartoesTrilhas() {
    const container = document.querySelector("#trilhas-destaque .trilhas-container");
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

        // 4. Cria o parágrafo <p>
        const p = document.createElement("p");
        p.innerHTML = `Local: ${trilha.localizacao} <br> Distância: ${trilha.distancia} km | Dificuldade: ${trilha.dificuldade}`;

        // 5. Cria o link <a>
        const link = document.createElement("a");
        link.href = "trilhas.html";
        link.textContent = "Ver trilha";

        // 6. Monta o cartão e insere no container
        article.appendChild(img);
        article.appendChild(h3);
        article.appendChild(p);
        article.appendChild(link);

        container.appendChild(article);
    });
}

document.addEventListener("DOMContentLoaded", criarCartoesTrilhas);

