// Declara a função principal para realizar a pesquisa.
function pesquisar() {
  // Seleciona o elemento HTML com o ID "resultados-pesquisa" para exibir os resultados.
  let section = document.getElementById("resultados-pesquisa");

  let campoPesquisa = document.getElementById("campo-pesquisa").value;

  if (!campoPesquisa) {
    section.innerHTML = "O Campo pesquisar não pode estar vázio";
    return;
  }
  //Transforma o que o usuário digitou tudo em minúsculo
  campoPesquisa = campoPesquisa.toLowerCase();
  let = titulo = "";
  let = descricao = "";
  let = tags = "";

  // Inicializa uma string vazia para armazenar o HTML dos resultados da pesquisa.
  let resultados = " ";
  let filmeEncontrado = false;

  // Itera sobre a lista de dados (a variável 'lista_dados' deve estar definida em outro lugar).
  // Para cada item na lista, um novo bloco HTML será criado.
  for (let _dado of lista_dados) {
    titulo = _dado.titulo.toLowerCase();
    descricao = _dado.descricao.toLowerCase();
    tags = _dado.tags.toLowerCase();
    if (
      titulo.includes(campoPesquisa) ||
      descricao.includes(campoPesquisa) ||
      tags.includes(campoPesquisa)
    ) {
      resultados += `
        <div class="item-resultado">
        <h2>
        <a href = "#" target="_blank">${_dado.titulo}</a>
        </h2>
        <p class="descricao"> 
        ${_dado.descricao} 
        </p>

        <a href=${_dado.link}
        target="_blank"
        >Para mais informações</a
        >

        </div>`;
      // Adiciona ao final da string 'resultados' um bloco HTML formatado.
      // Utiliza template literals (` `) para inserir dinamicamente os dados do objeto '_dado'.
    } else {
      resultados = "<p> Nenhum Filme Encontrado</p>";
    }
  }

  // Após o loop, insere todo o HTML gerado dentro do elemento 'section'.
  // O innerHTML substitui qualquer conteúdo pré-existente por este novo.
  section.innerHTML = resultados;
}
