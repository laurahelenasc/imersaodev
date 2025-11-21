let cardContainer = document.querySelector(".card-container");
let dados = [];

async function carregarDados() {
    try {
        let resposta = await fetch("data.json");
        if (!resposta.ok) {
            throw new Error('Erro ao carregar os dados: ' + resposta.statusText);
        }
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error(error);
        cardContainer.innerHTML = "<p>Não foi possível carregar os dados. Tente novamente mais tarde.</p>";
    }
}

function IniciarBusca() {
    let input = document.querySelector("input[type='text']");
    let termoBusca = input.value.toLowerCase();

    if (termoBusca.trim() === "") {
        renderizarCards(dados);
        return;
    }

    let resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(dadosParaRenderizar){
    cardContainer.innerHTML = ""; 
    if (dadosParaRenderizar.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum resultado encontrado.</p>";
        return;
    }

    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais!</a>`;
        cardContainer.appendChild(article);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    carregarDados();

    let input = document.querySelector("input[type='text']");
    input.addEventListener("keyup", function(event) {
        if (event.key === "Enter") {
            IniciarBusca();
        }
    });
});