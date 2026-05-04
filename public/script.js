const catalogo = [
    { id: 1, titulo: "Inception", tipo: "filme", ano: 2010, generos: ["Ação", "Ficção Científica"], nota: 8.8, assistido: true },
    { id: 2, titulo: "The Office", tipo: "serie", ano: 2005, generos: ["Comédia"], nota: 8.9, assistido: true },
    { id: 3, titulo: "Interstellar", tipo: "filme", ano: 2014, generos: ["Aventura", "Drama"], nota: 8.7, assistido: false },
    { id: 4, titulo: "Breaking Bad", tipo: "serie", ano: 2008, generos: ["Crime", "Drama"], nota: 9.5, assistido: true },
    { id: 5, titulo: "The Matrix", tipo: "filme", ano: 1999, generos: ["Ação"], nota: 8.7, assistido: false },
    { id: 6, titulo: "Stranger Things", tipo: "serie", ano: 2016, generos: ["Terror", "Mistério"], nota: 8.7, assistido: true }
];

console.log("Catálogo Completo:", catalogo);

console.log("Título do primeiro item:", catalogo[0].titulo);

console.log("Ano do último item:", catalogo[catalogo.length - 1].ano);

const terceiroItem = catalogo[2];
if (terceiroItem.generos.length >= 2) {
    console.log("Segundo gênero do terceiro item:", terceiroItem.generos[1]);
} else {
    console.log("O terceiro item possui apenas um gênero.");
}

console.log("--- Listagem de Títulos ---");
catalogo.forEach(item => {
    console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());
console.log("Títulos em Maiúsculo:", titulosEmCaixaAlta);

const naoAssistidos = catalogo.filter(item => item.assistido === false);
console.log(`Quantidade de itens não assistidos: ${naoAssistidos.length}`);


const notaAlta = catalogo.find(item => item.nota >= 9);
if (notaAlta) {
    console.log(`Destaque (Nota >= 9): ${notaAlta.titulo} - Nota: ${notaAlta.nota}`);
} else {
    console.log("Nenhum item com nota superior a 9 foi encontrado.");
}

const somaNotasGeral = catalogo.reduce((acc, item) => acc + item.nota, 0);
const mediaGeral = somaNotasGeral / catalogo.length;

const assistidos = catalogo.filter(item => item.assistido);
const somaNotasAssistidos = assistidos.reduce((acc, item) => acc + item.nota, 0);
const mediaAssistidos = assistidos.length > 0 ? somaNotasAssistidos / assistidos.length : 0;

console.log(`Média geral das notas: ${mediaGeral.toFixed(2)}`);
console.log(`Média das notas (assistidos): ${mediaAssistidos.toFixed(2)}`);

const existeAntigo = catalogo.some(item => item.ano < 2000);
const todosTemGenero = catalogo.every(item => item.generos.length > 0);

console.log(`Existe algum item antes de 2000? ${existeAntigo ? "Sim" : "Não"}`);
console.log(`Todos os itens possuem gênero? ${todosTemGenero ? "Sim" : "Não"}`);


const divOutput = document.getElementById("output");

// Cálculos para o resumo
const totalItens = catalogo.length;
const qtdFilmes = catalogo.filter(item => item.tipo === "filme").length;
const qtdSeries = catalogo.filter(item => item.tipo === "serie").length;
const qtdNaoAssistidos = catalogo.filter(item => item.assistido === false).length;


const ranking = [...catalogo]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3);

divOutput.innerHTML = `
    <h2>Resumo do Catálogo</h2>
    <p><strong>Total de itens:</strong> ${totalItens}</p>
    <p><strong>Filmes:</strong> ${qtdFilmes} | <strong>Séries:</strong> ${qtdSeries}</p>
    <p><strong>Não assistidos:</strong> ${qtdNaoAssistidos}</p>
    <p><strong>Média geral:</strong> ${mediaGeral.toFixed(2)}</p>
    
    <h3>Top 3 Ranking:</h3>
    <ul>
        ${ranking.map(item => `<li>${item.titulo} - Nota: ${item.nota}</li>`).join('')}
    </ul>
`;
