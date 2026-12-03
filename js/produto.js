/* ================== PÁGINA DINÂMICA DE PRODUTO ================== */
document.addEventListener("DOMContentLoaded", () => {
  const listaProdutosBase =
    typeof produtos !== "undefined" && Array.isArray(produtos) ? produtos : [];
  const listaEspeciais =
    typeof itensEspeciais !== "undefined" && Array.isArray(itensEspeciais)
      ? itensEspeciais
      : [];

  const catalogoCompleto = [...listaProdutosBase, ...listaEspeciais];
  if (!catalogoCompleto.length) return;

  const params = new URLSearchParams(window.location.search);
  const itemParam = params.get("item");
  const origem = params.get("origem");

  // Define para onde a pessoa deve voltar
  const paginaVoltar =
    origem === "promocoes" ? "promocoes.html" : "cardapio.html";

  const nomeVoltar =
    origem === "promocoes" ? "Voltar às promoções" : "Voltar ao cardápio";

  const produto =
    catalogoCompleto.find(
      (p) =>
        p.slug === itemParam ||
        (typeof criarSlug === "function" && criarSlug(p.nome) === itemParam)
    ) || catalogoCompleto[0];

  const categoriaTexto =
    (typeof categoriasLabel !== "undefined" && categoriasLabel[produto.categoria]) ||
    produto.categoria;

  const ingredientes =
    Array.isArray(produto.ingredientes) && produto.ingredientes.length
      ? produto.ingredientes
      : ["Ingredientes selecionados da casa"];

  const sobreTexto =
    produto.sobre ||
    `${produto.nome} preparado com cuidado pela Hello Coffee! para acompanhar o seu dia.`;

  const preparoTexto =
    produto.preparo ||
    `Preparado na hora seguindo o padrão artesanal da Hello Coffee!.`;

  const caminhoImagem = produto.imagemUrl || `assets/cardapio/${produto.imagem}`;

  // Atualiza título da aba
  document.title = `${produto.nome} - Hello Coffee!`;

  // Atualiza breadcrumb
  const elBreadcrumbAtual = document.querySelector(".produto-breadcrumb span:last-child");
  if (elBreadcrumbAtual) elBreadcrumbAtual.textContent = produto.nome;

  // Atualiza o link do breadcrumb conforme a origem
  const linkBreadcrumb = document.querySelector(".produto-breadcrumb a");

  if (linkBreadcrumb) {
    linkBreadcrumb.href = paginaVoltar;
    linkBreadcrumb.textContent =
      origem === "promocoes" ? "Promoções" : "Cardápio";
  }

  // Atualiza o botão de voltar conforme a origem
  const botaoVoltar = document.querySelector(".btn-produto");

  if (botaoVoltar) {
    botaoVoltar.href = paginaVoltar;
    botaoVoltar.innerHTML = `
      ${nomeVoltar}
      <span class="material-symbols-outlined">arrow_forward</span>
    `;
  }

  // Atualiza destaque principal
  const elCategoria = document.getElementById("produtoCategoria");
  const elNome = document.getElementById("produtoNome");
  const elDescricao = document.getElementById("produtoDescricao");
  const elPreco = document.getElementById("produtoPreco");
  const elImagem = document.getElementById("produtoImagem");

  if (elCategoria) elCategoria.textContent = categoriaTexto;
  if (elNome) elNome.textContent = produto.nome;
  if (elDescricao) elDescricao.textContent = produto.descricao;
  if (elPreco) {
    const promoAtiva =
      typeof obterPromocaoPorSlug === "function"
        ? obterPromocaoPorSlug(produto.slug)
        : null;

    const formatar = (valor) =>
      typeof formatarPreco === "function"
        ? formatarPreco(valor)
        : `R$ ${valor.toFixed(2).replace(".", ",")}`;

    if (promoAtiva) {
      const descontoTexto =
        promoAtiva.badge ||
        (produto.preco > 0
          ? `-${Math.round(((produto.preco - promoAtiva.precoPromocional) / produto.preco) * 100)}%`
          : "");

      elPreco.classList.add("is-promocao");
      elPreco.innerHTML = `
        <span class="produto-preco-topo">
          <del class="produto-preco-original">${formatar(produto.preco)}</del>
          ${descontoTexto ? `<span class="produto-desconto-tag">${descontoTexto}</span>` : ""}
        </span>
        <strong class="produto-preco-final">${formatar(promoAtiva.precoPromocional)}</strong>
      `;
    } else {
      elPreco.classList.remove("is-promocao");
      elPreco.textContent = formatar(produto.preco);
    }
  }

  if (elImagem) {
    elImagem.src = caminhoImagem;
    elImagem.alt = `${produto.nome} da Hello Coffee!`;
  }

  // Atualiza "Sobre o produto", "Ingredientes" e "Modo de preparo"
  const elSobre =
    document.getElementById("produtoSobre") ||
    document.querySelector(".produto-sobre-texto > p");
  const elIngredientes = document.getElementById("produtoIngredientes");
  const elPreparo = document.getElementById("produtoPreparo");

  if (elSobre) elSobre.textContent = sobreTexto;
  if (elPreparo) elPreparo.textContent = preparoTexto;

  if (elIngredientes) {
    elIngredientes.innerHTML = ingredientes
      .map((ingrediente) => `<li>${ingrediente}</li>`)
      .join("");
  }

  // Atualiza seção "Outros produtos" usando o cardápio base
  const outrosContainer = document.querySelector(".produto-outros .row");

  if (outrosContainer && listaProdutosBase.length) {
    const mesmaCategoria = listaProdutosBase.filter(
      (p) => p.slug !== produto.slug && p.categoria === produto.categoria
    );

    const outrasCategorias = listaProdutosBase.filter(
      (p) => p.slug !== produto.slug && p.categoria !== produto.categoria
    );

    const sugestoes = [...mesmaCategoria, ...outrasCategorias].slice(0, 3);

    outrosContainer.innerHTML = sugestoes
      .map((sug) => {
        const sugComPromo =
          typeof obterProdutoComPromocao === "function"
            ? obterProdutoComPromocao(sug)
            : { ...sug, precoFinal: sug.preco };

        const sugCategoria =
          (typeof categoriasLabel !== "undefined" && categoriasLabel[sug.categoria]) ||
          sug.categoria;

        const sugPreco =
          typeof formatarPreco === "function"
            ? formatarPreco(sugComPromo.precoFinal)
            : `R$ ${sugComPromo.precoFinal.toFixed(2).replace(".", ",")}`;

        const sugImagem = sug.imagemUrl || `assets/cardapio/${sug.imagem}`;

        // Mantém a origem ao navegar para outro produto
        const origemLink =
          origem === "promocoes" ? "&origem=promocoes" : "";

        return `
          <div class="col-12 col-sm-6 col-lg-4">
            <a href="produto.html?item=${encodeURIComponent(sug.slug)}${origemLink}" class="outro-card">
              <div class="outro-foto">
                <img
                  src="${sugImagem}"
                  alt="${sug.nome}"
                >
              </div>
              <div class="outro-info">
                <span>${sugCategoria}</span>
                <h3>${sug.nome}</h3>
                <strong>${sugPreco}</strong>
              </div>
            </a>
          </div>
        `;
      })
      .join("");
  }
});