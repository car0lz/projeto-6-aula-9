const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "🧙 Como você tomaria uma decisão difícil no mundo mágico?",
        alternativas: [
            { texto: "Consultando um feitiço para obter uma visão clara.", tipo: "mago" },
            { texto: "Seguindo minha intuição mágica e agindo rapidamente.", tipo: "audaz" }
        ]
    },
    {
        enunciado: "🦉 Qual dessas qualidades combina mais com você?",
        alternativas: [
            { texto: "Lealdade inabalável, como o Rabo de Arraia.", tipo: "protetor" },
            { texto: "Coragem sem limites, como o Harry Potter.", tipo: "corajoso" }
        ]
    },
    {
        enunciado: "🏰 Onde você se sentiria mais à vontade em Hogwarts?",
        alternativas: [
            { texto: "Nas masmorras, estudando poções e feitiçaria.", tipo: "sábio" },
            { texto: "Nas quadras de Quadribol, mostrando minha coragem.", tipo: "corajoso" }
        ]
    },
    {
        enunciado: "⚡ Se você tivesse uma varinha mágica, o que faria primeiro?",
        alternativas: [
            { texto: "Criaria um feitiço para ajudar aos outros.", tipo: "mago" },
            { texto: "Usaria um feitiço para enfrentar perigos.", tipo: "audaz" }
        ]
    },
    {
        enunciado: "🧝 Qual papel mais combina com você?",
        alternativas: [
            { texto: "O protetor da magia, como os membros da Ordem da Fênix.", tipo: "protetor" },
            { texto: "O líder natural, como o Dumbledore ou o Harry.", tipo: "corajoso" }
        ]
    }
];

let atual = 0;
let pontuacao = {
    mago: 0,
    audaz: 0,
    protetor: 0,
    corajoso: 0,
    sábio: 0
};

function mostraPergunta() {
    const perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.innerHTML = "";

    perguntaAtual.alternativas.forEach(alternativa => {
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;
        botao.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botao);
    });
}

function respostaSelecionada(alternativaSelecionada) {
    pontuacao[alternativaSelecionada.tipo]++;
    atual++;

    if (atual < perguntas.length) {
        mostraPergunta();
    } else {
        exibeResultado();
    }
}

function exibeResultado() {
    caixaPerguntas.textContent = "";
    caixaAlternativas.innerHTML = "";
    caixaResultado.style.display = "block";

    const tipoFinal = Object.keys(pontuacao).reduce((a, b) => pontuacao[a] > pontuacao[b] ? a : b);

    let resultadoTexto = "";

    switch (tipoFinal) {
        case "mago":
            resultadoTexto = "🧙 Você seria um mago habilidoso, como o Severus Snape ou o Professor Flitwick. Sempre pensado estrategicamente e com grande conhecimento!";
            break;
        case "audaz":
            resultadoTexto = "⚡ Você seria audaz e corajoso como Harry Potter, enfrentando perigos sem hesitar e sempre buscando o bem!";
            break;
        case "protetor":
            resultadoTexto = "🛡️ Você seria um protetor, como o Sirius Black ou a Professora McGonagall. Sempre defendendo os que ama!";
            break;
        case "corajoso":
            resultadoTexto = "🔥 Você seria um líder corajoso como o Dumbledore, sempre pronto para guiar outros através da escuridão.";
            break;
        case "sábio":
            resultadoTexto = "📚 Você seria um sábio, como o Professor Dumbledore, sempre buscando o conhecimento e orientando os outros!";
            break;
    }

    textoResultado.textContent = resultadoTexto;
}

mostraPergunta();
