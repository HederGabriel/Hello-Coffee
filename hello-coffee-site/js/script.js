const slides = [
  {
    title: "O seu café <span>especial</span> começa aqui",
    description: "Grãos selecionados, extração precisa e momentos acolhedores para acompanhar o seu dia.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Barista preparando café especial",
    primaryLabel: "Explorar Cardápio",
    primaryHref: "#cardapio",
    secondaryLabel: "Nossa história",
    secondaryHref: "#sobre"
  },
  {
    title: "Torra fresca, <span>toda</span> semana",
    description: "Microlotes brasileiros torrados em pequenas levas para revelar notas de chocolate, frutas e caramelo.",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Grãos de café torrados e utensílios de preparo",
    primaryLabel: "Conhecer os grãos",
    primaryHref: "#cardapio",
    secondaryLabel: "Assinatura mensal",
    secondaryHref: "#sobre"
  },
  {
    title: "Pausas que <span>aquecem</span> o dia",
    description: "Um espaço acolhedor para desacelerar, trabalhar ou encontrar quem você gosta - com café feito na hora.",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Interior acolhedor de uma cafeteria",
    primaryLabel: "Encontrar uma loja",
    primaryHref: "#contato",
    secondaryLabel: "Ver horários",
    secondaryHref: "#contato"
  }
];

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

const coffeeSeal = document.querySelector(".coffee-seal");
if (coffeeSeal) {
  coffeeSeal.addEventListener("click", () => {
    const paused = coffeeSeal.classList.toggle("is-paused");
    coffeeSeal.setAttribute("aria-pressed", String(paused));
  });
}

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
  const heartBtn = document.querySelector(".coffee-tag .tag-heart");
  if (!heartBtn) return;

  heartBtn.addEventListener("click", () => {
    const isLiked = heartBtn.classList.toggle("is-liked");
    heartBtn.setAttribute("aria-pressed", String(isLiked));

    // Reinicia a animação de batida mesmo em cliques rápidos
    heartBtn.classList.remove("is-beating");
    void heartBtn.offsetWidth;
    heartBtn.classList.add("is-beating");
  });

  heartBtn.addEventListener("animationend", () => {
    heartBtn.classList.remove("is-beating");
  });
});

/*==================SEARCH==================*/ 
const menuItems = [
  {
    id: "cappuccino-cremoso",
    name: "Cappuccino Cremoso",
    category: "Cafés Especiais",
    price: "R$ 16,50",
    description: "Espresso duplo, leite vaporizado aveludado e toque de cacau.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80",
    url: "produto.html?id=cappuccino-cremoso"
  },
  {
    id: "croissant-manteiga",
    name: "Croissant de Manteiga",
    category: "Padaria & Doces",
    price: "R$ 14,90",
    description: "Massa folhada artesanal assada na casa todas as manhãs.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80",
    url: "produto.html?id=croissant-manteiga"
  },
  {
    id: "mantiqueira-de-minas",
    name: "Microlote Mantiqueira de Minas",
    category: "Grãos & Filtrados",
    price: "R$ 48,00",
    description: "Fermentação natural com notas de mel, laranja e cacau. Grãos ou moído.",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=400&q=80",
    url: "produto.html?id=mantiqueira-de-minas"
  },
  {
    id: "v60-filtrado",
    name: "Café Filtrado V60",
    category: "Métodos Filtrados",
    price: "R$ 15,00",
    description: "Extração limpa e aromática preparada na hora no Hario V60.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80",
    url: "produto.html?id=v60-filtrado"
  }
];

const popularTerms = ["Cappuccino", "Croissant", "Mantiqueira", "V60"];

const searchTriggers = document.querySelectorAll('.round-action[aria-label="Pesquisar"]');
const searchModal = document.querySelector("#searchModal");
const searchInput = document.querySelector("#menuSearchInput");
const searchResults = document.querySelector("#searchResults");
const closeSearchBtn = document.querySelector("#closeSearchBtn");

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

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

  const matches = menuItems.filter((item) => {
    const searchable = normalizeText(`${item.name} ${item.category} ${item.description}`);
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
      ${matches.map((item) => `
        <a class="search-item" href="${item.url}">
          <img src="${item.image}" alt="${item.name}">
          <div class="search-item-info">
            <strong>${item.name}</strong>
            <span>${item.category} · ${item.description}</span>
          </div>
          <span class="search-item-price">${item.price}</span>
        </a>
      `).join("")}
    </div>
  `;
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