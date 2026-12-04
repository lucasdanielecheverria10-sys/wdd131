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
    const tituloGaleria = document.querySelector("#galeria");
    const tituloOriginal = tituloGaleria ? tituloGaleria.textContent : "Trilhas";

    if (!gridContainer) {
        console.error("Elemento .grid não encontrado no HTML.");
        return;
    }
    function calcularTempoTrilha(distanciaKm, dificuldade) {
        // Velocidade média estimada em trilhas (km/h)
        const velocidades = {
            "fácil": 3.5,     // Terreno mais plano, calçado ou sem grandes obstáculos
            "moderada": 2.5,  // Subidas médias, pedras, raízes
            "difícil": 1.2   // Subidas muito íngremes, escalaminhada, terreno técnico
        };

        const velocidade = velocidades[dificuldade] | 2.5;
        const tempoEmMinutos = Math.round(((distanciaKm * 2) / velocidade) * 60);

        // Formata para "45 min" ou "1h 30min"
        if (tempoEmMinutos < 60) {
            return `${tempoEmMinutos} min`;
        }
        const horas = Math.floor(tempoEmMinutos / 60);
        const minutos = tempoEmMinutos % 60;
        return minutos > 0 ? `${horas}h ${minutos}min` : `${horas}h`;
    }

    const pesoDificuldade = { "fácil": 1, "moderada": 2, "difícil": 3 };

    function exibirTrilhas(lista) {
        gridContainer.innerHTML = "";
        lista.forEach((trilha) => {
            const card = document.createElement("article");
            card.classList.add("trilha-card");
            card.innerHTML = `
        <img src="${trilha.imagem}" alt="Foto da trilha ${trilha.nome}" loading="lazy">
        <h3>${trilha.nome}</h3>
        <p><strong>Localização:</strong> ${trilha.localizacao}</p>
        <p><strong>Distância(Somente ida):</strong> ${trilha.distancia} km</p>
        <p><strong>Dificuldade:</strong> ${trilha.dificuldade}</p>
      <p><strong>Duração Média(Ida e volta):</strong> ${calcularTempoTrilha(trilha.distancia, trilha.dificuldade)}</p>
        `;
            gridContainer.appendChild(card);
        });
    }

    function marcarFiltroAtivo(botaoClicado) {
        document.querySelectorAll(".filtros a").forEach((link) => {
            link.classList.remove("ativo");
        });
        if (botaoClicado) botaoClicado.classList.add("ativo");
    }

    function resetarFiltro() {
        marcarFiltroAtivo(null);
        if (tituloGaleria) tituloGaleria.textContent = tituloOriginal;
        exibirTrilhas(trilhas);
    }

    const btnMaiorDist = document.querySelector("#maior-distancia");
    const btnMenorDist = document.querySelector("#menor-distancia");
    const btnMaiorDif = document.querySelector("#maior-dificuldade");
    const btnMenorDif = document.querySelector("#menor-dificuldade");

    if (btnMaiorDist) {
        btnMaiorDist.addEventListener("click", (e) => {
            e.preventDefault();
            if (e.currentTarget.classList.contains("ativo")) return resetarFiltro();
            marcarFiltroAtivo(e.currentTarget);
            if (tituloGaleria) tituloGaleria.textContent = "Trilhas: Maior Percurso";
            const ordenadas = [...trilhas].sort((a, b) => b.distancia - a.distancia);
            exibirTrilhas(ordenadas);
        });
    }

    if (btnMenorDist) {
        btnMenorDist.addEventListener("click", (e) => {
            e.preventDefault();
            if (e.currentTarget.classList.contains("ativo")) return resetarFiltro();
            marcarFiltroAtivo(e.currentTarget);
            if (tituloGaleria) tituloGaleria.textContent = "Trilhas: Menor Percurso";
            const ordenadas = [...trilhas].sort((a, b) => a.distancia - b.distancia);
            exibirTrilhas(ordenadas);
        });
    }

    if (btnMaiorDif) {
        btnMaiorDif.addEventListener("click", (e) => {
            e.preventDefault();
            if (e.currentTarget.classList.contains("ativo")) return resetarFiltro();
            marcarFiltroAtivo(e.currentTarget);
            if (tituloGaleria) tituloGaleria.textContent = "Trilhas: Mais Difíceis";
            const ordenadas = [...trilhas].sort(
                (a, b) => pesoDificuldade[b.dificuldade] - pesoDificuldade[a.dificuldade]
            );
            exibirTrilhas(ordenadas);
        });
    }

    if (btnMenorDif) {
        btnMenorDif.addEventListener("click", (e) => {
            e.preventDefault();
            if (e.currentTarget.classList.contains("ativo")) return resetarFiltro();
            marcarFiltroAtivo(e.currentTarget);
            if (tituloGaleria) tituloGaleria.textContent = "Trilhas: Mais Fáceis";
            const ordenadas = [...trilhas].sort(
                (a, b) => pesoDificuldade[a.dificuldade] - pesoDificuldade[b.dificuldade]
            );
            exibirTrilhas(ordenadas);
        });
    }

    exibirTrilhas(trilhas);
});
