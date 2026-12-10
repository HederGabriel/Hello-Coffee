/* ================== DADOS DO HERO (HOME) ================== */
// Slides exibidos no carrossel principal da página inicial.
const slides = [
  {
    title: "O seu café <span>especial</span> começa aqui",
    description: "Grãos selecionados, extração precisa e momentos acolhedores para acompanhar o seu dia.",
    image: "assets/home/hero-1.png",
    imageAlt: "Barista preparando café especial",
    primaryLabel: "Explorar Cardápio",
    primaryHref: "cardapio.html",
    secondaryLabel: "Nossa história",
    secondaryHref: "sobre.html"
  },
  {
    title: "Torra fresca, <span>toda</span> semana",
    description: "Microlotes brasileiros torrados em pequenas levas para revelar notas de chocolate, frutas e caramelo.",
    image: "assets/home/hero-2.png",
    imageAlt: "Grãos de café torrados e utensílios de preparo",
    primaryLabel: "Conhecer os grãos",
    primaryHref: "cardapio.html",
    secondaryLabel: "Origem e torra",
    secondaryHref: "sobre.html"
  },
  {
    title: "Pausas que <span>aquecem</span> o dia",
    description: "Um espaço acolhedor para desacelerar, trabalhar ou encontrar quem você gosta - com café feito na hora.",
    image: "assets/home/hero-3.png",
    imageAlt: "Interior acolhedor de uma cafeteria",
    primaryLabel: "Encontrar uma loja",
    primaryHref: "sobre.html#localizacao",
    secondaryLabel: "Ver cardápio",
    secondaryHref: "cardapio.html"
  }
];

/* ================== UTILITÁRIOS ================== */
// Formata valores numéricos para moeda brasileira (BRL).
function formatarPreco(preco) {
  return preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// Converte texto para minúsculas e remove acentos para buscas e comparações.
function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Gera um slug amigável para URLs a partir de um texto.
function criarSlug(texto) {
  return normalizeText(texto)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Mapeia os identificadores internos de categoria para os rótulos exibidos na interface.
const categoriasLabel = {
  gelados: "Bebidas geladas",
  quentes: "Bebidas quentes",
  doces: "Doces",
  salgados: "Salgados",
  combos: "Combos"
};

/* ================== LISTA DE PRODUTOS DO CARDÁPIO ================== */
// Catálogo principal de bebidas, doces e salgados; cada item recebe um slug automático.
const produtos = [
  {
    nome: "Ice Caramelo",
    categoria: "gelados",
    descricao: "Café gelado com leite e calda de caramelo.",
    preco: 16.00,
    imagem: "caramelo.jpeg",
    sobre:
      "O Ice Caramelo une a intensidade do café à suavidade do leite, finalizado com o sabor marcante e adocicado do caramelo. Servido gelado, é uma opção equilibrada para quem gosta de bebidas à base de café com um toque doce.",
    ingredientes: ["Espresso", "Leite", "Calda de caramelo", "Gelo"],
    preparo:
      "Preparado com café espresso, leite gelado, gelo e calda de caramelo, criando uma bebida cremosa e refrescante."
  },
  {
    nome: "Ice Matcha Latte",
    categoria: "gelados",
    descricao: "Matcha combinado com leite gelado.",
    preco: 18.00,
    imagem: "matcha.jpeg",
    sobre:
      "O Ice Matcha Latte traz notas vegetais suaves e equilibradas do chá verde matcha harmonizadas com a cremosidade do leite gelado. Uma bebida refrescante, leve e cheia de personalidade.",
    ingredientes: ["Matcha", "Água filtrada", "Leite gelado", "Gelo"],
    preparo:
      "O matcha é peneirado, dissolvido e batido até formar espuma leve, sendo servido sobre leite gelado e cubos de gelo."
  },
  {
    nome: "Strawberry Juice",
    categoria: "gelados",
    descricao: "Suco refrescante de morango.",
    preco: 12.00,
    imagem: "morango.jpeg",
    sobre:
      "Natural, vibrante e refrescante, o Strawberry Juice preserva o frescor e a acidez equilibrada dos morangos selecionados, perfeito para acompanhar qualquer momento do dia.",
    ingredientes: ["Morangos selecionados", "Água gelada", "Gelo"],
    preparo:
      "Batido na hora com morangos frescos e água gelada, servido imediatamente com gelo para manter todo o frescor."
  },
  {
    nome: "Orange Juice",
    categoria: "gelados",
    descricao: "Suco natural de laranja.",
    preco: 10.00,
    imagem: "laranja.jpeg",
    sobre:
      "Clássico e revitalizante, o Orange Juice é espremido na hora com laranjas doces e suculentas, entregando sabor cítrico natural sem adição de conservantes.",
    ingredientes: ["Laranjas frescas", "Gelo (opcional)"],
    preparo:
      "Laranjas selecionadas são espremidas no momento do pedido e servidas frescas na temperatura ideal."
  },
  {
    nome: "Frappe",
    categoria: "gelados",
    descricao: "Bebida cremosa batida com gelo.",
    preco: 18.00,
    imagem: "chocolate.jpeg",
    sobre:
      "Encorpado, gelado e aveludado, o Frappe combina o sabor intenso do chocolate e do café em uma textura cremosa irresistível para dias quentes ou pausas doces.",
    ingredientes: ["Espresso", "Leite", "Calda de chocolate", "Gelo"],
    preparo:
      "Todos os ingredientes são batidos juntos com gelo até atingir textura cremosa e homogênea, finalizado com calda."
  },
  {
    nome: "Espresso",
    categoria: "quentes",
    descricao: "Café concentrado, intenso e aromático.",
    preco: 7.00,
    imagem: "espresso.jpeg",
    sobre:
      "A essência da Hello Coffee! em sua forma mais pura. Extraído sob pressão ideal para revelar crema dourada, corpo aveludado e notas marcantes dos nossos grãos especiais.",
    ingredientes: ["Grãos de café especial 100% Arábica", "Água filtrada"],
    preparo:
      "Moído na hora e extraído em máquina de espresso com controle preciso de temperatura, tempo e pressão."
  },
  {
    nome: "Americano",
    categoria: "quentes",
    descricao: "Espresso suavizado com água quente.",
    preco: 9.00,
    imagem: "hot americano.jpeg",
    sobre:
      "Para quem aprecia uma xícara mais longa sem abrir mão da complexidade aromática do espresso. Suave, limpo e reconfortante do primeiro ao último gole.",
    ingredientes: ["Espresso duplo", "Água quente filtrada"],
    preparo:
      "Preparamos uma extração fresca de espresso e adicionamos água quente na proporção ideal para preservar a crema."
  },
  {
    nome: "Cappuccino",
    categoria: "quentes",
    descricao: "Café com leite vaporizado e espuma cremosa.",
    preco: 14.00,
    imagem: "cappucino.jpeg",
    sobre:
      "Equilíbrio perfeito entre a intensidade do espresso, a doçura natural do leite vaporizado e uma camada generosa de microespuma aveludada.",
    ingredientes: ["Espresso", "Leite integral", "Toque de cacau em pó (opcional)"],
    preparo:
      "O leite é vaporizado até atingir textura sedosa e vertido sobre o espresso recém-extraído."
  },
  {
    nome: "Latte",
    categoria: "quentes",
    descricao: "Espresso com leite vaporizado.",
    preco: 14.00,
    imagem: "latte.jpeg",
    sobre:
      "Suave e reconfortante, o Latte destaca a cremosidade do leite vaporizado com uma base delicada de espresso, ideal para começar a manhã com calma.",
    ingredientes: ["Espresso", "Leite vaporizado"],
    preparo:
      "Extraímos o espresso na xícara e finalizamos com leite vaporizado cremoso e fina camada de espuma."
  },
  {
    nome: "Hot Chocolate",
    categoria: "quentes",
    descricao: "Chocolate quente e cremoso.",
    preco: 15.00,
    imagem: "Hot chocolate.jpeg",
    sobre:
      "Feito para abraçar nos dias mais frescos, nosso Hot Chocolate tem textura densa, brilho intenso e equilíbrio entre o dulçor e o sabor profundo do cacau.",
    ingredientes: ["Chocolate meio amargo", "Cacau em pó", "Leite vaporizado"],
    preparo:
      "O chocolate é derretido e incorporado ao leite vaporizado até atingir cremosidade encorpada."
  },
  {
    nome: "Chá",
    categoria: "quentes",
    descricao: "Uma bebida leve e aconchegante.",
    preco: 8.00,
    imagem: "cha.jpeg",
    sobre:
      "Uma pausa aromática e delicada. Nossas infusões são selecionadas para oferecer aroma envolvente, sabor limpo e sensação de bem-estar.",
    ingredientes: ["Blends selecionados de ervas ou folhas", "Água filtrada"],
    preparo:
      "Infusionado na temperatura e no tempo exatos de cada erva para extrair aroma e sabor sem amargor."
  },
  {
    nome: "Croissant",
    categoria: "doces",
    descricao: "Massa folhada dourada e amanteigada.",
    preco: 12.00,
    imagem: "croissants.jpeg",
    sobre:
      "Casquinha crocante e dourada por fora, camadas leves e alveoladas por dentro. Nosso croissant artesanal é assado diariamente na casa para acompanhar seu café.",
    ingredientes: ["Farinha de trigo", "Manteiga extra", "Leite", "Fermento natural", "Açúcar", "Sal"],
    preparo:
      "Massa laminada artesanalmente com manteiga, fermentada lentamente e assada até dourar."
  },
  {
    nome: "Torta Doce",
    categoria: "doces",
    descricao: "Deliciosa fatia de torta. Consulte os sabores.",
    preco: 16.00,
    imagem: "torta.jpeg",
    sobre:
      "Fatias generosas preparadas com bases crocantes e recheios cremosos que variam conforme a seleção fresca da nossa vitrine do dia.",
    ingredientes: ["Base amanteigada", "Recheio cremoso do dia", "Cobertura artesanal"],
    preparo:
      "Produzida artesanalmente em pequenas fornadas e servida fresca diretamente da nossa vitrine."
  },
  {
    nome: "Bolo do Dia",
    categoria: "doces",
    descricao: "Bolo caseiro com sabor especial do dia.",
    preco: 12.00,
    imagem: "bolo de chocolate.jpeg",
    sobre:
      "Massa fofinha, úmida e cheia de afeto, com receita caseira que muda ao longo da semana para surpreender quem passa por aqui.",
    ingredientes: ["Farinha de trigo", "Ovos", "Manteiga", "Açúcar", "Ingrediente especial do dia"],
    preparo:
      "Assado todas as manhãs em nossa cozinha e servido em fatias macias na temperatura ambiente ou levemente aquecido."
  },
  {
    nome: "Pão de Queijo",
    categoria: "salgados",
    descricao: "Pão de queijo quentinho e macio.",
    preco: 8.00,
    imagem: "Pão de queijo.jpeg",
    sobre:
      "Receita mineira clássica com casquinha levemente crocante e interior elástico, macio e rico em queijo curado. O par perfeito para um espresso.",
    ingredientes: ["Polvilho doce e azedo", "Queijo meia cura", "Leite", "Ovos", "Óleo", "Sal"],
    preparo:
      "Assado em fornadas contínuas ao longo do dia para chegar sempre quentinho e dourado à sua mesa."
  },
  {
    nome: "Empada",
    categoria: "salgados",
    descricao: "Massa assada com recheio saboroso.",
    preco: 9.00,
    imagem: "empadas.jpeg",
    sobre:
      "Massa podre delicada que derrete na boca, recheada generosamente com temperos caseiros equilibrados para um lanche rápido e saboroso.",
    ingredientes: ["Farinha de trigo", "Manteiga", "Ovos", "Recheio temperado da casa"],
    preparo:
      "Modelada artesanalmente, pincelada com gema e assada até ficar dourada e aromática."
  },
  {
    nome: "Enroladinho",
    categoria: "salgados",
    descricao: "Salgado assado, macio e saboroso.",
    preco: 9.00,
    imagem: "enroladinho.jpeg",
    sobre:
      "Massa leve, macia e dourada envolvendo um recheio suculento e bem temperado. Prático e reconfortante para qualquer hora do dia.",
    ingredientes: ["Farinha de trigo", "Leite", "Manteiga", "Fermento biológico", "Recheio especial"],
    preparo:
      "Enrolado manualmente após a fermentação da massa e assado no forno até ficar macio por dentro e dourado por fora."
  }
].map((produto) => ({
  ...produto,
  slug: produto.slug || criarSlug(produto.nome)
}));

/* ================== ITENS ESPECIAIS / COMBOS (FORA DO CARDÁPIO) ================== */
// Combos e itens sazonais que não entram na grade padrão do cardápio, mas podem aparecer em promoções e detalhes.
const itensEspeciais = [
  {
    nome: "Combo Manhã Especial",
    slug: "combo-manha-especial",
    categoria: "combos",
    descricao: "Cappuccino cremoso com croissant de manteiga artesanal, assado na casa todas as manhãs.",
    preco: 31.00,
    imagem: "combo-1.png",
    imagemUrl: "assets/home/combo-1.png",
    sobre:
      "Disponível até às 11h todos os dias, o Combo Manhã Especial reúne um cappuccino cremoso e um croissant de manteiga folhado e assado na casa com 20% de desconto em relação aos itens avulsos.",
    ingredientes: [
      "Cappuccino (espresso e leite vaporizado)",
      "Croissant artesanal de manteiga"
    ],
    preparo:
      "O cappuccino é preparado na hora com espresso e leite vaporizado cremoso, acompanhado de croissant recém-assado."
  }
].map((item) => ({
  ...item,
  slug: item.slug || criarSlug(item.nome)
}));

/* ================== PROMOÇÕES ATIVAS (VINCULADAS AOS PRODUTOS E COMBOS) ================== */
// Regras promocionais associadas ao slug de produtos ou itens especiais.
const promocoes = [
  {
    slug: "combo-manha-especial",
    badge: "-20%",
    selo: "ATÉ ÀS 11H · TODOS OS DIAS",
    descricao: "Cappuccino cremoso com croissant de manteiga artesanal, assado na casa todas as manhãs.",
    precoPromocional: 24.90
  },
  {
    slug: "espresso",
    badge: "-20%",
    selo: "CLÁSSICO DA CASA",
    descricao: "Um espresso encorpado para acompanhar sua pausa.",
    precoPromocional: 5.00
  },
  {
    slug: "strawberry-juice",
    badge: "-15%",
    selo: "REFRESCÂNCIA",
    descricao: "Uma opção refrescante e cheia de sabor.",
    precoPromocional: 10.00
  },
  {
    slug: "ice-caramelo",
    badge: "-10%",
    selo: "PAUSA DELICIOSA",
    descricao: "Uma bebida cremosa com um toque especial de caramelo.",
    precoPromocional: 14.00
  }
];

// Busca a promoção ativa para um slug específico ou retorna null.
function obterPromocaoPorSlug(slug) {
  return promocoes.find((promo) => promo.slug === slug) || null;
}

// Retorna o produto enriquecido com dados da promoção e o preço final calculado.
function obterProdutoComPromocao(produto) {
  const promo = obterPromocaoPorSlug(produto.slug);
  return {
    ...produto,
    promocao: promo,
    emPromocao: Boolean(promo),
    precoFinal: promo ? promo.precoPromocional : produto.preco
  };
}

/* ================== SLIDER DO HERO (HOME) ================== */
// Mapeia os elementos do DOM e controles do carrossel inicial.
const hero = {
  title: document.querySelector("#heroTitle"),
  description: document.querySelector("#heroDescription"),
  image: document.querySelector("#heroImage"),
  primary: document.querySelector("#heroPrimaryCta"),
  secondary: document.querySelector("#heroSecondaryCta"),
  count: document.querySelector("#slideCount"),
  indicators: [...document.querySelectorAll("[data-slide]")],
  previous: document.querySelector("#prevSlide"),
  next: document.querySelector("#nextSlide")
};

let activeSlide = 0;
let timer;

// Atualiza textos, imagem, CTAs, contador e indicadores visuais do slide ativo.
function renderSlide(index) {
  if (!hero.title) return;
  activeSlide = (index + slides.length) % slides.length;
  const slide = slides[activeSlide];
  hero.title.innerHTML = slide.title;
  hero.description.textContent = slide.description;
  hero.image.src = slide.image;
  hero.image.alt = slide.imageAlt;
  hero.primary.href = slide.primaryHref;
  hero.primary.firstChild.nodeValue = `${slide.primaryLabel} `;
  hero.secondary.textContent = slide.secondaryLabel;
  hero.secondary.href = slide.secondaryHref;
  hero.count.textContent = `${String(activeSlide + 1).padStart(2, "0")} / 03`;
  hero.indicators.forEach((indicator, itemIndex) => {
    const selected = itemIndex === activeSlide;
    indicator.className = selected ? "active-line" : "muted-dot";
    indicator.setAttribute("aria-current", String(selected));
  });
}

// Reinicia o temporizador de troca automática dos slides.
function restartAutoPlay() {
  window.clearInterval(timer);
  timer = window.setInterval(() => renderSlide(activeSlide + 1), 6500);
}

// Liga os botões de navegação e inicia o carrossel quando os elementos existem na página.
if (hero.previous && hero.next && hero.title) {
  hero.previous.addEventListener("click", () => {
    renderSlide(activeSlide - 1);
    restartAutoPlay();
  });
  hero.next.addEventListener("click", () => {
    renderSlide(activeSlide + 1);
    restartAutoPlay();
  });
  hero.indicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
      renderSlide(Number(indicator.dataset.slide));
      restartAutoPlay();
    });
  });

  renderSlide(0);
  restartAutoPlay();
}

/* ================== INTERAÇÕES DA HOME ================== */
// Alterna o estado de pausa do selo decorativo na home.
const coffeeSeal = document.querySelector(".coffee-seal");
if (coffeeSeal) {
  coffeeSeal.addEventListener("click", () => {
    const paused = coffeeSeal.classList.toggle("is-paused");
    coffeeSeal.setAttribute("aria-pressed", String(paused));
  });
}

// Alterna o estado de curtida e dispara a animação de pulso no botão de coração.
const heartBtn = document.querySelector(".coffee-tag .tag-heart");
if (heartBtn) {
  heartBtn.addEventListener("click", () => {
    const isLiked = heartBtn.classList.toggle("is-liked");
    heartBtn.setAttribute("aria-pressed", String(isLiked));

    heartBtn.classList.remove("is-beating");
    void heartBtn.offsetWidth;
    heartBtn.classList.add("is-beating");
  });

  heartBtn.addEventListener("animationend", () => {
    heartBtn.classList.remove("is-beating");
  });
}

/* ================== NAVBAR (MOBILE E LINK ATIVO) ================== */
// Sincroniza ícone e acessibilidade do botão hamburguer com o collapse do Bootstrap.
const navToggle = document.querySelector(".navbar-toggler");
const navIcon = navToggle?.querySelector(".material-symbols-outlined");
const mainNav = document.querySelector("#mainNav");

if (navToggle && navIcon && mainNav) {
  mainNav.addEventListener("show.bs.collapse", () => {
    navIcon.textContent = "close";
    navToggle.setAttribute("aria-label", "Fechar menu");
  });

  mainNav.addEventListener("hide.bs.collapse", () => {
    navIcon.textContent = "menu";
    navToggle.setAttribute("aria-label", "Abrir menu");
  });
}

// Marca o link da navegação correspondente à página atual como ativo.
document.addEventListener("DOMContentLoaded", () => {
  const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    const destino = link.getAttribute("href");
    link.classList.toggle("active", destino === paginaAtual);
  });
});

/* ================== CATÁLOGO DO CARDÁPIO E PROMOÇÕES ================== */
// Seleciona elementos de listagem, busca, estado vazio e filtros de categoria.
const listaProdutos = document.getElementById("lista-produtos");
const listaPromocoes = document.getElementById("lista-promocoes");
const pesquisa = document.getElementById("pesquisa");
const mensagemVazia = document.getElementById("mensagem-vazia");
const botoesCategoria = document.querySelectorAll(".categoria");

let categoriaAtual = "todos";

// Renderiza os cards promocionais combinando a lista de promoções com o catálogo base e especiais.
function mostrarPromocoes() {
  if (!listaPromocoes) return;

  const listaProdutosBase =
    typeof produtos !== "undefined" && Array.isArray(produtos) ? produtos : [];
  const listaEspeciais =
    typeof itensEspeciais !== "undefined" && Array.isArray(itensEspeciais)
      ? itensEspeciais
      : [];

  const catalogoCompleto = [...listaProdutosBase, ...listaEspeciais];

  const itensEmPromocao = promocoes
    .map((promo) => {
      const produtoBase = catalogoCompleto.find((p) => p.slug === promo.slug);
      if (!produtoBase) return null;

      return {
        ...produtoBase,
        promocao: promo,
        precoFinal: promo.precoPromocional
      };
    })
    .filter(Boolean);

  listaPromocoes.innerHTML = itensEmPromocao
    .map((item) => {
      const urlProduto = `produto.html?item=${encodeURIComponent(item.slug)}&origem=promocoes`;
      const imagemSrc = item.imagemUrl || `assets/cardapio/${item.imagem}`;
      const seloTexto =
        item.promocao.selo || categoriasLabel[item.categoria] || item.categoria;
      const descricaoTexto = item.promocao.descricao || item.descricao;
      const isFullbleed = Boolean(item.imagemUrl) || item.slug === "combo-manha-especial";
      const fotoClass = isFullbleed ? "offer-photo is-fullbleed" : "offer-photo";

      return `
        <div class="col-md-6 col-lg-4">
          <a href="${urlProduto}" class="offer-card-link">
            <article class="offer-card">
              <div class="${fotoClass}">
                <span class="discount-tag">${item.promocao.badge}</span>
                <img src="${imagemSrc}" alt="${item.nome}">
              </div>
              <div class="offer-info">
                <small>${seloTexto}</small>
                <h3>${item.nome}</h3>
                <p>${descricaoTexto}</p>
                <div class="offer-prices">
                  <del>${formatarPreco(item.preco)}</del>
                  <strong>${formatarPreco(item.precoFinal)}</strong>
                </div>
              </div>
            </article>
          </a>
        </div>
      `;
    })
    .join("");
}

// Filtra e renderiza os produtos do cardápio conforme a categoria ativa e o texto pesquisado.
function mostrarProdutos() {
  if (!listaProdutos || !pesquisa || !mensagemVazia) return;

  const textoPesquisa = normalizeText(pesquisa.value.trim());

  const produtosFiltrados = produtos
    .map(obterProdutoComPromocao)
    .filter((produto) => {
      const correspondeCategoria =
        categoriaAtual === "todos" || produto.categoria === categoriaAtual;

      const correspondePesquisa =
        !textoPesquisa ||
        normalizeText(`${produto.nome} ${produto.categoria} ${produto.descricao}`).includes(
          textoPesquisa
        );

      return correspondeCategoria && correspondePesquisa;
    });

  listaProdutos.innerHTML = "";

  produtosFiltrados.forEach((produto) => {
    const urlProduto = `produto.html?item=${encodeURIComponent(produto.slug)}`;
    const seloPromoHtml = produto.emPromocao
      ? `<span class="selo-promo-card">${produto.promocao.badge}</span>`
      : "";

    const precoHtml = produto.emPromocao
      ? `
        <div class="preco-cardapio preco-promocional">
          <del>${formatarPreco(produto.preco)}</del>
          <span class="preco">${formatarPreco(produto.precoFinal)}</span>
        </div>
      `
      : `
        <div class="preco-cardapio">
          <span class="preco">${formatarPreco(produto.precoFinal)}</span>
        </div>
      `;

    listaProdutos.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
        <a href="${urlProduto}" class="card-produto d-block text-decoration-none text-reset h-100">
          <div class="foto-produto">
            ${seloPromoHtml}
            <img
              src="assets/cardapio/${produto.imagem}"
              alt="${produto.nome}"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            >
            <div class="foto-placeholder" style="display:none">
              <span class="material-symbols-outlined">add_a_photo</span>
              Adicione a foto
            </div>
          </div>
          <div class="info-produto">
            <small>${categoriasLabel[produto.categoria] || produto.categoria}</small>
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            ${precoHtml}
          </div>
        </a>
      </div>
    `;
  });

  mensagemVazia.style.display = produtosFiltrados.length === 0 ? "block" : "none";
}

// Dispara a renderização inicial de promoções e configura os eventos do cardápio.
mostrarPromocoes();

if (listaProdutos && pesquisa && mensagemVazia) {
  // Atualiza a categoria ativa e refiltra os itens ao clicar nos botões de categoria.
  botoesCategoria.forEach((botao) => {
    botao.addEventListener("click", () => {
      const ativaAtual = document.querySelector(".categoria.ativa");
      if (ativaAtual) ativaAtual.classList.remove("ativa");

      botao.classList.add("ativa");
      categoriaAtual = botao.dataset.categoria;
      mostrarProdutos();
    });
  });

  // Refiltra os produtos conforme o usuário digita na barra de busca.
  pesquisa.addEventListener("input", mostrarProdutos);
  mostrarProdutos();
}

/* ================== MODAL DE BUSCA GLOBAL ================== */
// Termos sugeridos quando a busca global está vazia e referências do modal.
const popularTerms = ["Cappuccino", "Croissant", "Matcha", "Pão de Queijo"];

const searchTriggers = document.querySelectorAll('.round-action[aria-label="Pesquisar"]');
const searchModal = document.querySelector("#searchModal");
const searchInput = document.querySelector("#menuSearchInput");
const searchResults = document.querySelector("#searchResults");
const closeSearchBtn = document.querySelector("#closeSearchBtn");

// Renderiza chips de termos populares ou os itens do cardápio que correspondem à busca.
function renderSearchResults(query = "") {
  if (!searchResults || !searchInput) return;
  const cleaned = normalizeText(query.trim());

  if (!cleaned) {
    searchResults.innerHTML = `
      <div class="search-section-label">Mais buscados no cardápio</div>
      <div class="search-suggestions">
        ${popularTerms.map((term) => `<button type="button" class="search-chip" data-term="${term}">${term}</button>`).join("")}
      </div>
    `;
    searchResults.querySelectorAll("[data-term]").forEach((chip) => {
      chip.addEventListener("click", () => {
        searchInput.value = chip.dataset.term;
        renderSearchResults(chip.dataset.term);
        searchInput.focus();
      });
    });
    return;
  }

  const matches = produtos.filter((item) => {
    const categoriaTexto = categoriasLabel[item.categoria] || item.categoria;
    const searchable = normalizeText(`${item.nome} ${item.categoria} ${categoriaTexto} ${item.descricao}`);
    return searchable.includes(cleaned);
  });

  if (!matches.length) {
    searchResults.innerHTML = `
      <div class="search-empty">
        <p class="mb-2">Nenhum item encontrado para "<strong>${query}</strong>".</p>
        <a href="cardapio.html" class="text-link">Ver cardápio completo</a>
      </div>
    `;
    return;
  }

  searchResults.innerHTML = `
    <div class="search-section-label">Resultados (${matches.length})</div>
    <div class="d-flex flex-column gap-1">
      ${matches.map((item) => {
        const destino = `produto.html?item=${encodeURIComponent(item.slug)}`;

        return `
          <a class="search-item" href="${destino}">
            <img src="assets/cardapio/${item.imagem}" alt="${item.nome}" onerror="this.style.display='none';">
            <div class="search-item-info">
              <strong>${item.nome}</strong>
              <span>${categoriasLabel[item.categoria] || item.categoria} · ${item.descricao}</span>
            </div>
            <span class="search-item-price">${formatarPreco(item.preco)}</span>
          </a>
        `;
      }).join("")}
    </div>
  `;
}

// Abre o modal de busca, atualiza os resultados e foca no campo de entrada.
function openSearch() {
  if (!searchModal || !searchInput) return;
  searchModal.classList.add("is-open");
  searchModal.setAttribute("aria-hidden", "false");
  renderSearchResults(searchInput.value);
  window.setTimeout(() => searchInput.focus(), 50);
}

// Fecha o modal de busca e limpa o texto digitado.
function closeSearch() {
  if (!searchModal || !searchInput) return;
  searchModal.classList.remove("is-open");
  searchModal.setAttribute("aria-hidden", "true");
  searchInput.value = "";
}

// Registra gatilhos de abertura, fechamento, digitação e tecla Escape para o modal.
searchTriggers.forEach((btn) => {
  btn.addEventListener("click", openSearch);
});

if (closeSearchBtn) {
  closeSearchBtn.addEventListener("click", closeSearch);
}

if (searchModal) {
  searchModal.querySelectorAll("[data-close-search]").forEach((el) => {
    el.addEventListener("click", closeSearch);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && searchModal?.classList.contains("is-open")) {
    closeSearch();
  }
});

/* ================== APLICA BUSCA DA URL (EX.: ?busca=Cappuccino) ================== */
// Lê o parâmetro ?busca= da URL, preenche o filtro do cardápio e renderiza os resultados.
const buscaUrl = new URLSearchParams(window.location.search).get("busca");
if (buscaUrl && pesquisa && listaProdutos) {
  pesquisa.value = buscaUrl;
  mostrarProdutos();
}

/* ================== AUTOCOMPLETE CUSTOMIZADO (#pesquisa) ================== */
// Cria e gerencia o dropdown de sugestões com suporte a clique e navegação por teclado.
if (pesquisa && listaProdutos) {
  const pesquisaContainer = pesquisa.closest(".pesquisa-container");
  const autocompleteBox = document.createElement("div");
  autocompleteBox.className = "pesquisa-autocomplete";
  autocompleteBox.id = "pesquisaAutocomplete";
  autocompleteBox.setAttribute("role", "listbox");
  autocompleteBox.setAttribute("aria-label", "Sugestões de produtos");

  if (pesquisaContainer) {
    pesquisaContainer.appendChild(autocompleteBox);
  }

  let activeSuggestionIndex = -1;

  // Fecha o menu de sugestões e limpa o índice selecionado.
  function closeAutocomplete() {
    autocompleteBox.classList.remove("is-open");
    activeSuggestionIndex = -1;
  }

  // Renderiza as sugestões atuais e abre o dropdown.
  function openAutocomplete() {
    renderAutocomplete();
    autocompleteBox.classList.add("is-open");
  }

  // Seleciona um produto sugerido, atualiza a grade do cardápio e fecha o dropdown.
  function selectSuggestion(nomeProduto) {
    pesquisa.value = nomeProduto;
    mostrarProdutos();
    closeAutocomplete();
  }

  // Destaca visualmente a opção selecionada via setas do teclado.
  function updateSuggestionHighlight(items) {
    items.forEach((el, idx) => {
      el.classList.toggle("is-selected", idx === activeSuggestionIndex);
    });
  }

  // Monta o conteúdo do autocomplete: termos populares, aviso de vazio ou até 6 resultados.
  function renderAutocomplete() {
    const cleaned = normalizeText(pesquisa.value.trim());
    activeSuggestionIndex = -1;

    if (!cleaned) {
      autocompleteBox.innerHTML = `
        <div class="search-section-label">Mais buscados no cardápio</div>
        <div class="search-suggestions">
          ${popularTerms
            .map(
              (term) =>
                `<button type="button" class="search-chip" data-suggest="${term}">${term}</button>`
            )
            .join("")}
        </div>
      `;

      autocompleteBox.querySelectorAll("[data-suggest]").forEach((chip) => {
        chip.addEventListener("click", () => {
          selectSuggestion(chip.dataset.suggest);
          pesquisa.focus();
        });
      });
      return;
    }

    const matches = produtos.filter((item) => {
      const categoriaTexto = categoriasLabel[item.categoria] || item.categoria;
      const searchable = normalizeText(
        `${item.nome} ${item.categoria} ${categoriaTexto} ${item.descricao}`
      );
      return searchable.includes(cleaned);
    });

    if (!matches.length) {
      autocompleteBox.innerHTML = `
        <div class="search-empty">
          <p class="mb-0">Nenhum produto encontrado para "<strong>${pesquisa.value}</strong>".</p>
        </div>
      `;
      return;
    }

    autocompleteBox.innerHTML = `
      <div class="search-section-label">Sugestões (${matches.length})</div>
      <div class="d-flex flex-column gap-1">
        ${matches
          .slice(0, 6)
          .map(
            (item) => `
          <button type="button" class="search-item" role="option" data-product-name="${item.nome}">
            <img src="assets/cardapio/${item.imagem}" alt="${item.nome}" onerror="this.style.display='none';">
            <div class="search-item-info">
              <strong>${item.nome}</strong>
              <span>${categoriasLabel[item.categoria] || item.categoria} · ${item.descricao}</span>
            </div>
            <span class="search-item-price">${formatarPreco(item.preco)}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    autocompleteBox.querySelectorAll("[data-product-name]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectSuggestion(btn.dataset.productName);
      });
    });
  }

  // Abre ou atualiza as sugestões ao focar ou digitar no campo de pesquisa.
  pesquisa.addEventListener("focus", openAutocomplete);
  pesquisa.addEventListener("input", () => {
    mostrarProdutos();
    openAutocomplete();
  });

  // Controla navegação por ArrowUp/ArrowDown, seleção com Enter e fechamento com Escape.
  pesquisa.addEventListener("keydown", (e) => {
    if (!autocompleteBox.classList.contains("is-open")) return;

    const optionButtons = [...autocompleteBox.querySelectorAll("[data-product-name]")];

    if (e.key === "ArrowDown" && optionButtons.length) {
      e.preventDefault();
      activeSuggestionIndex = (activeSuggestionIndex + 1) % optionButtons.length;
      updateSuggestionHighlight(optionButtons);
    } else if (e.key === "ArrowUp" && optionButtons.length) {
      e.preventDefault();
      activeSuggestionIndex =
        (activeSuggestionIndex - 1 + optionButtons.length) % optionButtons.length;
      updateSuggestionHighlight(optionButtons);
    } else if (e.key === "Enter" && activeSuggestionIndex >= 0 && optionButtons[activeSuggestionIndex]) {
      e.preventDefault();
      selectSuggestion(optionButtons[activeSuggestionIndex].dataset.productName);
    } else if (e.key === "Escape") {
      closeAutocomplete();
    }
  });

  // Fecha o autocomplete ao clicar fora do contêiner de pesquisa.
  document.addEventListener("click", (e) => {
    if (pesquisaContainer && !pesquisaContainer.contains(e.target)) {
      closeAutocomplete();
    }
  });
}