/* ================== DADOS DO HERO (HOME) ================== */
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

/* ================== LISTA DE PRODUTOS DO CARDÁPIO ================== */
const produtos = [
  {
    nome: "Ice Caramelo",
    categoria: "gelados",
    descricao: "Café gelado com leite e calda de caramelo.",
    preco: 16.00,
    imagem: "caramelo.jpeg"
  },
  {
    nome: "Ice Matcha Latte",
    categoria: "gelados",
    descricao: "Matcha combinado com leite gelado.",
    preco: 18.00,
    imagem: "matcha.jpeg"
  },
  {
    nome: "Strawberry Juice",
    categoria: "gelados",
    descricao: "Suco refrescante de morango.",
    preco: 12.00,
    imagem: "morango.jpeg"
  },
  {
    nome: "Orange Juice",
    categoria: "gelados",
    descricao: "Suco natural de laranja.",
    preco: 10.00,
    imagem: "laranja.jpeg"
  },
  {
    nome: "Frappe",
    categoria: "gelados",
    descricao: "Bebida cremosa batida com gelo.",
    preco: 18.00,
    imagem: "chocolate.jpeg"
  },
  {
    nome: "Espresso",
    categoria: "quentes",
    descricao: "Café concentrado, intenso e aromático.",
    preco: 7.00,
    imagem: "espresso.jpeg"
  },
  {
    nome: "Americano",
    categoria: "quentes",
    descricao: "Espresso suavizado com água quente.",
    preco: 9.00,
    imagem: "hot americano.jpeg"
  },
  {
    nome: "Cappuccino",
    categoria: "quentes",
    descricao: "Café com leite vaporizado e espuma cremosa.",
    preco: 14.00,
    imagem: "cappucino.jpeg"
  },
  {
    nome: "Latte",
    categoria: "quentes",
    descricao: "Espresso com leite vaporizado.",
    preco: 14.00,
    imagem: "latte.jpeg"
  },
  {
    nome: "Hot Chocolate",
    categoria: "quentes",
    descricao: "Chocolate quente e cremoso.",
    preco: 15.00,
    imagem: "Hot chocolate.jpeg"
  },
  {
    nome: "Chá",
    categoria: "quentes",
    descricao: "Uma bebida leve e aconchegante.",
    preco: 8.00,
    imagem: "cha.jpeg"
  },
  {
    nome: "Croissant",
    categoria: "doces",
    descricao: "Massa folhada dourada e amanteigada.",
    preco: 12.00,
    imagem: "croissants.jpeg"
  },
  {
    nome: "Torta Doce",
    categoria: "doces",
    descricao: "Deliciosa fatia de torta. Consulte os sabores.",
    preco: 16.00,
    imagem: "torta.jpeg"
  },
  {
    nome: "Bolo do Dia",
    categoria: "doces",
    descricao: "Bolo caseiro com sabor especial do dia.",
    preco: 12.00,
    imagem: "bolo de chocolate.jpeg"
  },
  {
    nome: "Pão de Queijo",
    categoria: "salgados",
    descricao: "Pão de queijo quentinho e macio.",
    preco: 8.00,
    imagem: "Pão de queijo.jpeg"
  },
  {
    nome: "Empada",
    categoria: "salgados",
    descricao: "Massa assada com recheio saboroso.",
    preco: 9.00,
    imagem: "empadas.jpeg"
  },
  {
    nome: "Enroladinho",
    categoria: "salgados",
    descricao: "Salgado assado, macio e saboroso.",
    preco: 9.00,
    imagem: "enroladinho.jpeg"
  }
];

/* ================== UTILITÁRIOS ================== */
function formatarPreco(preco) {
  return preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/* ================== SLIDER DO HERO (HOME) ================== */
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

function restartAutoPlay() {
  window.clearInterval(timer);
  timer = window.setInterval(() => renderSlide(activeSlide + 1), 6500);
}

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
const coffeeSeal = document.querySelector(".coffee-seal");
if (coffeeSeal) {
  coffeeSeal.addEventListener("click", () => {
    const paused = coffeeSeal.classList.toggle("is-paused");
    coffeeSeal.setAttribute("aria-pressed", String(paused));
  });
}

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

document.addEventListener("DOMContentLoaded", () => {
  const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    const destino = link.getAttribute("href");
    link.classList.toggle("active", destino === paginaAtual);
  });
});

/* ================== CATÁLOGO DO CARDÁPIO ================== */
const listaProdutos = document.getElementById("lista-produtos");
const pesquisa = document.getElementById("pesquisa");
const mensagemVazia = document.getElementById("mensagem-vazia");
const botoesCategoria = document.querySelectorAll(".categoria");

let categoriaAtual = "todos";

function mostrarProdutos() {
  if (!listaProdutos || !pesquisa || !mensagemVazia) return;

  const textoPesquisa = normalizeText(pesquisa.value.trim());

  const produtosFiltrados = produtos.filter((produto) => {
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
    listaProdutos.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
        <div class="card-produto">
          <div class="foto-produto">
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
            <small>${produto.categoria}</small>
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            <span class="preco">${formatarPreco(produto.preco)}</span>
          </div>
        </div>
      </div>
    `;
  });

  mensagemVazia.style.display = produtosFiltrados.length === 0 ? "block" : "none";
}

if (listaProdutos && pesquisa && mensagemVazia) {
  botoesCategoria.forEach((botao) => {
    botao.addEventListener("click", () => {
      const ativaAtual = document.querySelector(".categoria.ativa");
      if (ativaAtual) ativaAtual.classList.remove("ativa");

      botao.classList.add("ativa");
      categoriaAtual = botao.dataset.categoria;
      mostrarProdutos();
    });
  });

  pesquisa.addEventListener("input", mostrarProdutos);
  mostrarProdutos();
}

/* ================== MODAL DE BUSCA GLOBAL ================== */
const popularTerms = ["Cappuccino", "Croissant", "Matcha", "Pão de Queijo"];

const searchTriggers = document.querySelectorAll('.round-action[aria-label="Pesquisar"]');
const searchModal = document.querySelector("#searchModal");
const searchInput = document.querySelector("#menuSearchInput");
const searchResults = document.querySelector("#searchResults");
const closeSearchBtn = document.querySelector("#closeSearchBtn");

const categoriasLabel = {
  gelados: "Bebidas geladas",
  quentes: "Bebidas quentes",
  doces: "Doces",
  salgados: "Salgados"
};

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

  const naPaginaCardapio = Boolean(listaProdutos);

  searchResults.innerHTML = `
    <div class="search-section-label">Resultados (${matches.length})</div>
    <div class="d-flex flex-column gap-1">
      ${matches.map((item) => {
        const destino = naPaginaCardapio
          ? "#cardapio"
          : `cardapio.html?busca=${encodeURIComponent(item.nome)}#cardapio`;

        return `
          <a class="search-item" href="${destino}" data-select-product="${item.nome}">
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

  if (naPaginaCardapio) {
    searchResults.querySelectorAll("[data-select-product]").forEach((link) => {
      link.addEventListener("click", () => {
        if (pesquisa) {
          pesquisa.value = link.dataset.selectProduct;
          mostrarProdutos();
        }
        closeSearch();
      });
    });
  }
}

function openSearch() {
  if (!searchModal || !searchInput) return;
  searchModal.classList.add("is-open");
  searchModal.setAttribute("aria-hidden", "false");
  renderSearchResults(searchInput.value);
  window.setTimeout(() => searchInput.focus(), 50);
}

function closeSearch() {
  if (!searchModal || !searchInput) return;
  searchModal.classList.remove("is-open");
  searchModal.setAttribute("aria-hidden", "true");
  searchInput.value = "";
}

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
const buscaUrl = new URLSearchParams(window.location.search).get("busca");
if (buscaUrl && pesquisa && listaProdutos) {
  pesquisa.value = buscaUrl;
  mostrarProdutos();
}

/* ================== AUTOCOMPLETE CUSTOMIZADO (#pesquisa) ================== */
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

  function closeAutocomplete() {
    autocompleteBox.classList.remove("is-open");
    activeSuggestionIndex = -1;
  }

  function openAutocomplete() {
    renderAutocomplete();
    autocompleteBox.classList.add("is-open");
  }

  function selectSuggestion(nomeProduto) {
    pesquisa.value = nomeProduto;
    mostrarProdutos();
    closeAutocomplete();
  }

  function updateSuggestionHighlight(items) {
    items.forEach((el, idx) => {
      el.classList.toggle("is-selected", idx === activeSuggestionIndex);
    });
  }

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

  pesquisa.addEventListener("focus", openAutocomplete);
  pesquisa.addEventListener("input", () => {
    mostrarProdutos();
    openAutocomplete();
  });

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

  document.addEventListener("click", (e) => {
    if (pesquisaContainer && !pesquisaContainer.contains(e.target)) {
      closeAutocomplete();
    }
  });
}