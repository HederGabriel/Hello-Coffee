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

hero.previous.addEventListener("click", () => { renderSlide(activeSlide - 1); restartAutoPlay(); });
hero.next.addEventListener("click", () => { renderSlide(activeSlide + 1); restartAutoPlay(); });
hero.indicators.forEach((indicator) => indicator.addEventListener("click", () => {
  renderSlide(Number(indicator.dataset.slide));
  restartAutoPlay();
}));

renderSlide(0);
restartAutoPlay();

const coffeeSeal = document.querySelector(".coffee-seal");
coffeeSeal.addEventListener("click", () => {
  const paused = coffeeSeal.classList.toggle("is-paused");
  coffeeSeal.setAttribute("aria-pressed", String(paused));
});

const navToggle = document.querySelector(".navbar-toggler");
const navIcon = navToggle.querySelector(".material-symbols-outlined");
const mainNav = document.querySelector("#mainNav");

mainNav.addEventListener("show.bs.collapse", () => {
  navIcon.textContent = "close";
  navToggle.setAttribute("aria-label", "Fechar menu");
});

mainNav.addEventListener("hide.bs.collapse", () => {
  navIcon.textContent = "menu";
  navToggle.setAttribute("aria-label", "Abrir menu");
});
