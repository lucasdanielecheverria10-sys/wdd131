document.addEventListener("DOMContentLoaded", () => {
    const trilhas = [
        { nome: "Lagoinha do Leste (via Pântano do Sul)", dificuldade: "difícil", distancia: 2.2, localizacao: "Pântano do Sul", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwg6AbjY2XUPib-t4jTJnfiLoYNfLBGaj2OxG9GviuEA&s=10" },
        { nome: "Lagoinha do Leste (via Matadeiro)", dificuldade: "difícil", distancia: 4.5, localizacao: "Praia do Matadeiro", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXHcuhuM-GJsySStoNiK9zM-AX35x9ZMYn-J9_sAUSPA&s=10" },
        { nome: "Costa da Lagoa (via Canto dos Araçás)", dificuldade: "moderada", distancia: 7.5, localizacao: "Lagoa da Conceição", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe-iFTGBgIeqzd1Czw9ADCF6-qZwlvUJ_0lpCl6gMchQ&s=10" },
        { nome: "Naufragados", dificuldade: "moderada", distancia: 2.7, localizacao: "Caieira da Barra do Sul", imagem: "https://s0.wklcdn.com/image_148/4459477/60123640/40084986.400x300.jpg" },
        { nome: "Piscinas Naturais da Barra da Lagoa", dificuldade: "fácil", distancia: 0.6, localizacao: "Barra da Lagoa", imagem: "https://cdn.folhape.com.br/upload/dn_arquivo/2022/01/271260935-10159245625637672-6719556765448405288-n.jpg" },
        { nome: "Praia da Galheta", dificuldade: "fácil", distancia: 1.5, localizacao: "Praia Mole", imagem: "https://media-cdn.tripadvisor.com/media/photo-s/0e/0f/0a/e6/trilha-da-praia-da-galheta.jpg" },
        { nome: "Cachoeira do Poção", dificuldade: "fácil", distancia: 0.7, localizacao: "Córrego Grande", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcTPtkfUar8JEDezRyDpxKJ4jDp9CxLO0bdfCTPtdk1w&s=10" },
        { nome: "Praia do Gravatá", dificuldade: "fácil", distancia: 1.5, localizacao: "Praia Mole", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOr7uvnM3d5cor563-ktj3SvhHCf44-ndOQa9emkHEpKL4EGt9LmOdNVLU&s=10" },
        { nome: "Praia do Saquinho", dificuldade: "fácil", distancia: 1.5, localizacao: "Praia da Solidão", imagem: "https://trilhasemsc.com.br/public/img/trilhas/destaque-principal/trilha-do-saquinho.jpg" },
        { nome: "Morro do Lampião", dificuldade: "fácil", distancia: 1.2, localizacao: "Campeche", imagem: "https://suldefloripa.com.br/wp-content/uploads/2021/02/Trilha-Morro-do-Lampiao-SuldeFloripa.com_.br-05.jpeg" },
        { nome: "Costa da Lagoa (via Ratones)", dificuldade: "moderada", distancia: 1.8, localizacao: "Ratones", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBzM8-GgtWj8i-zJCH6jmnM-xdmJYc4QtYA_kgdFZAU_JI0UWj5GfJAAhM&s=10" },
        { nome: "Morro das Aranhas", dificuldade: "moderada", distancia: 2.2, localizacao: "Praia do Santinho", imagem: "https://trilhasemsc.com.br/public/img/trilhas/descricao/trilha-do-morro-das-aranhas/raizes.jpg" },
        { nome: "Morro do Rapa", dificuldade: "moderada", distancia: 2.8, localizacao: "Praia Brava", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDmGqtaxAPgRyRoPOq3E537z6UzHYQf41ZtM1YlvuT_dyXLqO8NLd0jvc&s=10" },
        { nome: "Morro da Boa Vista (Morro da Oração)", dificuldade: "moderada", distancia: 2.5, localizacao: "Barra da Lagoa", imagem: "https://bardodeca.com.br/wp-content/uploads/2022/08/WhatsApp-Image-2022-08-06-at-21.56.34.jpeg" },
        { nome: "Caverna do Pântano do Sul", dificuldade: "difícil", distancia: 3.45, localizacao: "Pântano do Sul", imagem: "https://trilhasemsc.com.br/public/img/trilhas/descricao/trilha-das-cavernas-do-pantano-do-sul/interior-da-caverna.jpg" },
        { nome: "Caminho do Rei (Feiticeiras / Ingleses / Brava)", dificuldade: "moderada", distancia: 1.8, localizacao: "Ingleses / Praia Brava", imagem: "https://trilhasemsc.com.br/public/img/trilhas/descricao/caminho-do-morro-das-feiticeiras/escada_de_madeira.jpeg" },
        { nome: "Cachoeira da Gurita (Sertão do Ribeirão)", dificuldade: "moderada", distancia: 1.35, localizacao: "Ribeirão da Ilha", imagem: "https://trilhasemsc.com.br/public/img/trilhas/detalhes-principal/cachoeira-da-gurita.jpg" },
        { nome: "Pico da Coroa (Lagoinha do Leste - Armação)", dificuldade: "difícil", distancia: 5.85, localizacao: "Praia da Armação", imagem: "https://belaturismo.com/wp-content/uploads/2017/12/trilha-da-lagoinha-do-leste-por-anna-victoria-oikawa-maior-2.jpg" }
    ];

    const gridContainer = document.querySelector(".grid");
    const filtroDificuldade = document.querySelector("#filtro-dificuldade");
    const filtroDistancia = document.querySelector("#filtro-distancia");
    const ordenacao = document.querySelector("#ordenacao");
    const contador = document.querySelector("#contador-resultados");

    if (!gridContainer || !filtroDificuldade || !filtroDistancia || !ordenacao) {
        console.error("Não foi possível localizar todos os controles do catálogo.");
        return;
    }

    const pesoDificuldade = { "fácil": 1, "moderada": 2, "difícil": 3 };

    function calcularTempoTrilha(distanciaKm, dificuldade) {
        // Estimativa aproximada para ida e volta; o tempo real varia conforme o terreno e a pessoa.
        const velocidades = {
            "fácil": 3.5,
            "moderada": 2.5,
            "difícil": 1.2
        };

        const velocidade = velocidades[dificuldade] || 2.5;
        const tempoEmMinutos = Math.round(((distanciaKm * 2) / velocidade) * 60);

        if (tempoEmMinutos < 60) return `${tempoEmMinutos} min`;

        const horas = Math.floor(tempoEmMinutos / 60);
        const minutos = tempoEmMinutos % 60;
        return minutos > 0 ? `${horas}h ${minutos}min` : `${horas}h`;
    }

    function exibirTrilhas(lista) {
        gridContainer.innerHTML = "";

        if (lista.length === 0) {
            gridContainer.innerHTML = '<p class="sem-resultados">Nenhuma trilha encontrada com esses filtros. Tente alterar os critérios.</p>';
            contador.textContent = "Nenhum resultado encontrado.";
            return;
        }

        lista.forEach((trilha) => {
            const card = document.createElement("article");
            card.classList.add("trilha-card");

            const imagem = document.createElement("img");
            imagem.src = trilha.imagem;
            imagem.alt = `Paisagem da trilha ${trilha.nome}`;
            imagem.loading = "lazy";

            const titulo = document.createElement("h3");
            titulo.textContent = trilha.nome;

            const local = document.createElement("p");
            local.innerHTML = `<strong>Localização:</strong> ${trilha.localizacao}`;

            const distancia = document.createElement("p");
            distancia.innerHTML = `<strong>Distância (somente ida):</strong> ${trilha.distancia} km`;

            const dificuldade = document.createElement("p");
            dificuldade.innerHTML = `<strong>Dificuldade:</strong> ${trilha.dificuldade}`;

            const tempo = document.createElement("p");
            tempo.innerHTML = `<strong>Tempo estimado (ida e volta):</strong> ${calcularTempoTrilha(trilha.distancia, trilha.dificuldade)}`;

            card.append(imagem, titulo, local, distancia, dificuldade, tempo);
            gridContainer.appendChild(card);
        });

        contador.textContent = `${lista.length} trilha(s) encontrada(s).`;
    }

    function aplicarFiltros() {
        const dificuldadeSelecionada = filtroDificuldade.value;
        const distanciaMaxima = Number(filtroDistancia.value);

        let resultado = trilhas.filter((trilha) => {
            const correspondeDificuldade =
                !dificuldadeSelecionada || trilha.dificuldade === dificuldadeSelecionada;
            const correspondeDistancia =
                !distanciaMaxima || trilha.distancia <= distanciaMaxima;

            return correspondeDificuldade && correspondeDistancia;
        });

        switch (ordenacao.value) {
            case "menor-distancia":
                resultado.sort((a, b) => a.distancia - b.distancia);
                break;
            case "maior-distancia":
                resultado.sort((a, b) => b.distancia - a.distancia);
                break;
            case "mais-facil":
                resultado.sort((a, b) => pesoDificuldade[a.dificuldade] - pesoDificuldade[b.dificuldade]);
                break;
            case "mais-dificil":
                resultado.sort((a, b) => pesoDificuldade[b.dificuldade] - pesoDificuldade[a.dificuldade]);
                break;
            default:
                resultado.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
        }

        exibirTrilhas(resultado);
    }

    filtroDificuldade.addEventListener("change", aplicarFiltros);
    filtroDistancia.addEventListener("change", aplicarFiltros);
    ordenacao.addEventListener("change", aplicarFiltros);



    // Recupera as preferências selecionadas no formulário da página inicial.
    const parametros = new URLSearchParams(window.location.search);
    const dificuldadeUrl = parametros.get("dificuldade");
    const distanciaUrl = parametros.get("distancia");

    if (dificuldadeUrl && [...filtroDificuldade.options].some(opcao => opcao.value === dificuldadeUrl)) {
        filtroDificuldade.value = dificuldadeUrl;
    }
    if (distanciaUrl && [...filtroDistancia.options].some(opcao => opcao.value === distanciaUrl)) {
        filtroDistancia.value = distanciaUrl;
    }

    aplicarFiltros();
});


