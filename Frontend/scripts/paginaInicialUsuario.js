const filtros = document.querySelectorAll(".filtro");
const cartoes = document.querySelectorAll(".cartao-livro");
const mensagemSemResultados = document.querySelector(".sem-resultados");
const detalheLivro = document.querySelector(".detalhe-livro");
const detalheCapa = document.querySelector(".detalhe-capa");
const detalheTitulo = document.querySelector("#detalhe-titulo");
const detalheAutor = document.querySelector(".detalhe-autor");
const botaoFecharDetalhe = document.querySelector(".fechar-detalhe");

filtros.forEach((filtro) => {
  filtro.addEventListener("click", () => {
    const categoria = filtro.dataset.category;
    let livrosVisiveis = 0;

    filtros.forEach((item) => {
      const ativo = item === filtro;
      item.classList.toggle("ativo", ativo);
      item.setAttribute("aria-pressed", String(ativo));
    });

    cartoes.forEach((cartao) => {
      const categorias = cartao.dataset.categories.split(" ");
      const visivel = categoria === "todos" || categorias.includes(categoria);
      cartao.hidden = !visivel;
      livrosVisiveis += Number(visivel);
    });

    mensagemSemResultados.hidden = livrosVisiveis > 0;
  });
});

document.querySelectorAll(".botao-livro").forEach((botao) => {
  botao.addEventListener("click", () => {
    detalheTitulo.textContent = botao.dataset.title;
    detalheAutor.textContent = botao.dataset.author;
    detalheCapa.src = botao.dataset.cover;
    detalheCapa.alt = `Capa de ${botao.dataset.title}`;
    detalheLivro.showModal();
  });
});

botaoFecharDetalhe.addEventListener("click", () => detalheLivro.close());

detalheLivro.addEventListener("click", (evento) => {
  if (evento.target === detalheLivro) {
    detalheLivro.close();
  }
});