/* ================== PÁGINA DINÂMICA DE PRODUTO ================== */
// Aguarda o carregamento do DOM para preencher os dados do produto selecionado na URL.
document.addEventListener("DOMContentLoaded", () => {
  // Reúne produtos padrão e itens especiais em um único catálogo disponível na página.
  const listaProdutosBase =
    typeof produtos !== "undefined" && Array.isArray(produtos) ? produtos : [];
  const listaEspeciais =
    typeof itensEspeciais !== "undefined" && Array.isArray(itensEspeciais)
      ? itensEspeciais
      : [];

  const catalogoCompleto = [...listaProdutosBase, ...listaEspeciais];
  if (!catalogoCompleto.length) return;

  // Lê os parâmetros ?item= e ?origem= da URL para identificar o produto e a rota de retorno.
  const params = new URLSearchParams(window.location.search);
  const itemParam = params.get("item");
  const origem = params.get("origem");

  // Define rota e texto de retorno conforme o usuário veio de promoções ou do cardápio.
  const paginaVoltar =
    origem === "promocoes" ? "promocoes.html" : "cardapio.html";

  const nomeVoltar =
    origem === "promocoes" ? "Voltar às promoções" : "Voltar ao cardápio";

  // Localiza o produto por slug ou slug gerado do nome; usa o primeiro item como fallback.
  const produto =
    catalogoCompleto.find(
      (p) =>
        p.slug === itemParam ||
        (typeof criarSlug === "function" && criarSlug(p.nome) === itemParam)
    ) || catalogoCompleto[0];

  // Prepara rótulos, textos de apoio e caminho da imagem com valores padrão caso faltem.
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

  // Atualiza o título da aba do navegador com o nome do produto.
  document.title = `${produto.nome} - Hello Coffee!`;

  // Atualiza o item final do breadcrumb com o nome do produto atual.
  const elBreadcrumbAtual = document.querySelector(".produto-breadcrumb span:last-child");
  if (elBreadcrumbAtual) elBreadcrumbAtual.textContent = produto.nome;

  // Ajusta o link do breadcrumb de acordo com a página de origem.
  const linkBreadcrumb = document.querySelector(".produto-breadcrumb a");

  if (linkBreadcrumb) {
    linkBreadcrumb.href = paginaVoltar;
    linkBreadcrumb.textContent =
      origem === "promocoes" ? "Promoções" : "Cardápio";
  }

  // Atualiza o botão de voltar com link e rótulo correspondentes à origem.
  const botaoVoltar = document.querySelector(".btn-produto");

  if (botaoVoltar) {
    botaoVoltar.href = paginaVoltar;
    botaoVoltar.innerHTML = `
      ${nomeVoltar}
      <span class="material-symbols-outlined">arrow_forward</span>
    `;
  }

  // Seleciona os elementos principais de apresentação do produto.
  const elCategoria = document.getElementById("produtoCategoria");
  const elNome = document.getElementById("produtoNome");
  const elDescricao = document.getElementById("produtoDescricao");
  const elPreco = document.getElementById("produtoPreco");
  const elImagem = document.getElementById("produtoImagem");

  // Preenche categoria, título, descrição, preço (normal ou promocional) e imagem principal.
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

  // Seleciona e preenche as seções de detalhes: sobre, preparo e lista de ingredientes.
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

  // Monta até 3 sugestões em "Outros produtos", priorizando itens da mesma categoria.
  const outrosContainer = document.querySelector(".produto-outros .row");

  if (outrosContainer && listaProdutosBase.length) {
    const mesmaCategoria = listaProdutosBase.filter(
      (p) => p.slug !== produto.slug && p.categoria === produto.categoria
    );

    const outrasCategorias = listaProdutosBase.filter(
      (p) => p.slug !== produto.slug && p.categoria !== produto.categoria
    );

    const sugestoes = [...mesmaCategoria, ...outrasCategorias].slice(0, 3);

    // Renderiza os cards de sugestão preservando a origem na URL de destino.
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