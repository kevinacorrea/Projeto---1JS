let filmes = [];

// Cadastro
document.getElementById('btnCadastrar').addEventListener('click', cadastrarFilme);

// Filtros
document.getElementById('btnFiltrarClassificacao').addEventListener('click', filtrarClassificacao);
document.getElementById('btnFiltrarAno').addEventListener('click', filtrarAno);

function cadastrarFilme() {

    let titulo = document.getElementById('titulo').value;
    let ano = document.getElementById('ano').value;
    let classificacao = document.getElementById('classificacao').value;

    if (titulo === "" || ano === "" || classificacao === "") {
        alert("Preencha todos os campos");
        return;
    }

    let filme = {
        titulo: titulo,
        ano: Number(ano),
        classificacao: classificacao
    };

    filmes.push(filme);
    limparCampos()
    exibirFilmes(filmes);
}

function exibirFilmes(lista){
    let texto = lista.map(f=>`${f.titulo} (${f.ano}) - Classificacao: ${f.classificacao}`).join("<br>");
    
    document.getElementById("listarFilmes").innerHTML = texto;
}

// FiltrarClassificação

function filtrarClassificacao(){
    let filtro = document.getElementById('filtrarClassificacao').value;
    let resultado = filmes.filter(f => f.classificacao === filtro);
    exibirFilmes(resultado);
}

// FiltrarAno

function filtrarAno(){
    let filtro = Number(document.getElementById('filtrarAno').value);
    let resultado = filmes.filter(f => f.ano === filtro);
    exibirFilmes(resultado);
}

function limparCampos(){
    document.getElementById('titulo').value = "";
    document.getElementById('ano').value = "";
    document.getElementById('classificacao').value = "";
    document.getElementById('titulo').focus();
}