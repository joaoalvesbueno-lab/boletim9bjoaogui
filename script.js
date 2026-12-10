
// DADOS FICTÍCIOS DO 9º ANO
const disciplinas = [
    { disciplina: "Língua Portuguesa", tri1: 78, tri2: "8,2", tri3: 8.6, faltas: [2, 2, 1] },
    { disciplina: "Matemática", tri1: 55, tri2: "5,4", tri3: null, faltas: [3, 2, 2] },
    { disciplina: "Ciências", tri1: 84, tri2: 7.9, tri3: "8,3", faltas: [1, 1, 1] },
    { disciplina: "História", tri1: "7,1", tri2: 82, tri3: null, faltas: [1, 2, 1] },
    { disciplina: "Geografia", tri1: 69, tri2: "7,5", tri3: 7.8, faltas: [0, 1, 1] },
    { disciplina: "Língua Inglesa", tri1: 88, tri2: 8.4, tri3: null, faltas: [1, 0, 1] },
    { disciplina: "Arte", tri1: "9,2", tri2: 87, tri3: 9.0, faltas: [1, 1, 0] },
    { disciplina: "Educação Física", tri1: 96, tri2: "9,3", tri3: null, faltas: [0, 1, 0] },
    { disciplina: "Educação Digital", tri1: 91, tri2: 8.9, tri3: "9,4", faltas: [1, 1, 0] },
    { disciplina: "Educação Financeira", tri1: 76, tri2: "7,2", tri3: null, faltas: [1, 1, 1] },
    { disciplina: "Rec. Aprend. Matemática", tri1: 58, tri2: "5,9", tri3: 6.2, faltas: [2, 2, 1] },
    { disciplina: "Leitura Rec. Aprend. Lingua Portuguesa", tri1: 72, tri2: "7,6", tri3: null, faltas: [2, 1, 1] },
    { disciplina: "Pensamento Lógico", tri1: 49, tri2: 5.5, tri3: "5,8", faltas: [2, 2, 2] },
    { disciplina: "Literatura Arte e Movimento", tri1: "8,0", tri2: 84, tri3: null, faltas: [1, 1, 0] },
    { disciplina: "Práticas Experimentais", tri1: 64, tri2: "6,6", tri3: 7.0, faltas: [1, 1, 1] }
];


// NORMALIZAÇÃO DAS NOTAS
function normalizarNota(valor) {
    if (valor === null || valor === undefined || valor === "") {
        return null;
    }

    if (typeof valor === "string") {
        valor = valor.trim().replace(",", ".");
    }

    if (valor === "") {
        return null;
    }

    const numero = Number(valor);

    if (!Number.isFinite(numero) || numero < 0 || numero > 100) {
        return null;
    }

    if (numero > 10) {
        return numero / 10;
    }

    return numero;
}


// FORMATAÇÃO DAS NOTAS
function formatarNota(nota) {
    if (nota === null) {
        return "Ainda não lançada";
    }

    return nota.toFixed(1).replace(".", ",");
}


// CÁLCULO DA MÉDIA
function calcularMedia(notas) {
    const notasValidas = notas
        .map(normalizarNota)
        .filter(nota => nota !== null);

    if (notasValidas.length === 0) {
        return null;
    }

    const soma = notasValidas.reduce(
        (total, nota) => total + nota, 0
    );

    return soma / notasValidas.length;
}


// SOMA DAS FALTAS
function somarFaltas(faltas) {
    return faltas.reduce((total, falta) => total + falta, 0);
}


// DEFINIÇÃO DA SITUAÇÃO
function definirSituacao(media) {
    if (media === null) {
        return "Nota ainda não disponível";
    }

    if (media >= 6) {
        return "Bom desempenho";
    }

    return "Atenção";
}


// CRIAÇÃO DA TABELA
function preencherTabela() {
    const tabela = document.getElementById("tabelaNotas");

    tabela.innerHTML = "";

    disciplinas.forEach(item => {
        const notas = [
            normalizarNota(item.tri1),
            normalizarNota(item.tri2),
            normalizarNota(item.tri3)
        ];

        const media = calcularMedia([
            item.tri1,
            item.tri2,
            item.tri3
        ]);

        const faltas = somarFaltas(item.faltas);
        const situacao = definirSituacao(media);

        let classe = "pending";

        if (situacao === "Bom desempenho") {
            classe = "good";
        } else if (situacao === "Atenção") {
            classe = "warning";
        }

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${item.disciplina}</td>
            <td>${formatarNota(notas[0])}</td>
            <td>${formatarNota(notas[1])}</td>
            <td>${formatarNota(notas[2])}</td>
            <td>${formatarNota(media)}</td>
            <td>${faltas}</td>
            <td>
                <span class="status ${classe}">
                    ${situacao}
                </span>
            </td>
        `;

        tabela.appendChild(linha);
    });
}


// ATUALIZAÇÃO DOS CARDS
function atualizarResumo() {
    const medias = disciplinas.map(item =>
        calcularMedia([item.tri1, item.tri2, item.tri3])
    );

    const mediasValidas = medias.filter(
        media => media !== null
    );

    const mediaGeral = mediasValidas.length > 0
        ? mediasValidas.reduce((total, media) => total + media, 0)
            / mediasValidas.length
        : null;

    const totalFaltas = disciplinas.reduce(
        (total, item) => total + somarFaltas(item.faltas), 0
    );

    const bomDesempenho = medias.filter(
        media => media !== null && media >= 6
    ).length;

    const atencao = medias.filter(
        media => media !== null && media < 6
    ).length;

    document.getElementById("mediaGeral").textContent =
        mediaGeral === null ? "—" : formatarNota(mediaGeral);

    document.getElementById("totalFaltas").textContent =
        totalFaltas;

    document.getElementById("bomDesempenho").textContent =
        bomDesempenho;

    document.getElementById("atencao").textContent =
        atencao;
}


// FREQUÊNCIA DEMONSTRATIVA
// O percentual de 92% é fictício e será tratado de outra forma no futuro.


// INICIALIZAÇÃO DO BOLETIM
preencherTabela();
atualizarResumo();
