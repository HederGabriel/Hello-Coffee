document.addEventListener("DOMContentLoaded", () => {
  const NOVIDADES_DATA = [
    {
      slug: "microlote-mantiqueira-de-minas",
      category: "lancamento",
      badgeClass: "tag-launch",
      badgeLabel: "Lançamento",
      date: "22 nov 2026",
      datetime: "2026-11-22",
      footerMetaIcon: "schedule",
      footerMetaText: "3 min de leitura",
      ctaLabel: "Ler mais",
      title: "Chegou o microlote Mantiqueira de Minas",
      headlineHtml: "Chegou o microlote <em>Mantiqueira</em> de Minas",
      summary: "Fermentação natural com notas de mel, laranja e cacau. Disponível em grãos e moído para filtrados.",
      image: "assets/home/novidades-1.png",
      alt: "Grãos selecionados do microlote Mantiqueira de Minas",
      caption: "Grãos crus e torrados do novo microlote · Foto: Hello Coffee!",
      paragraphs: [
        "Cultivado a 1.350 metros de altitude na Serra da Mantiqueira, este microlote de Catuaí Amarelo passou por fermentação natural de 72 horas antes da secagem lenta em terreiro suspenso. O resultado é uma xícara doce e vibrante, com notas de mel, laranja-baía e cacau, corpo sedoso e final longo.",
        "Já disponível em todas as nossas lojas, em grãos ou moído para filtrados (250 g). Recomendamos preparar em V60 ou Chemex — e, no balcão, você pode prová-lo como espresso durante todo o mês."
      ]
    },
    {
      slug: "workshop-coar-em-casa",
      category: "workshop",
      badgeClass: "tag-workshop",
      badgeLabel: "Workshop",
      date: "15 nov 2026",
      datetime: "2026-11-15",
      footerMetaIcon: "event",
      footerMetaText: "Sábados, 10h",
      ctaLabel: "Inscrever-se",
      title: "Aprenda a coar em casa com nossos baristas",
      headlineHtml: "Aprenda a coar <em>em casa</em> com nossos baristas",
      summary: "Turmas aos sábados com V60, Chemex e prensa francesa. Vagas limitadas e degustação inclusa.",
      image: "assets/home/novidades-2.png",
      alt: "Barista preparando café especial durante workshop",
      caption: "Prática de extração e degustação guiada no balcão · Foto: Hello Coffee!",
      paragraphs: [
        "Nos nossos encontros de sábado pela manhã, você explora proporção de água, granulometria, temperatura e tempo de extração em métodos clássicos como V60, Chemex e prensa francesa, tudo acompanhado de degustação comparativa.",
        "As turmas são reduzidas para garantir atenção individual a cada participante. Garanta seu lugar direto com a nossa equipe na loja de Pinheiros ou pelos nossos canais de atendimento."
      ]
    },
    {
      slug: "nova-loja-pinheiros",
      category: "loja",
      badgeClass: "tag-new-store",
      badgeLabel: "Nova Loja",
      date: "08 nov 2026",
      datetime: "2026-11-08",
      footerMetaIcon: "location_on",
      footerMetaText: "R. dos Pinheiros, 812",
      ctaLabel: "Como chegar",
      title: "Abrimos as portas em Pinheiros",
      headlineHtml: "Abrimos as portas <em>em Pinheiros</em>",
      summary: "Uma casa com jardim, bar de filtrados e torrefação à vista. Venha conhecer o nosso espaço.",
      image: "assets/home/novidades-3.png",
      alt: "Interior acolhedor da unidade Hello Coffee! em Pinheiros",
      caption: "Salão iluminado e área externa em Pinheiros · Foto: Hello Coffee!",
      paragraphs: [
        "Projetamos a unidade da Rua dos Pinheiros, 812 para ser um refúgio tranquilo no meio da rotina: iluminação natural, cantinho com jardim, bar dedicado a métodos filtrados e espaço pensado tanto para uma conversa demorada quanto para trabalhar com calma.",
        "Funcionamos de segunda a sábado, das 7h às 20h, e aos domingos, das 8h às 18h. Venha tomar o seu próximo café com a gente."
      ]
    }
  ];

  const items = Array.isArray(window.NOVIDADES_DATA) ? window.NOVIDADES_DATA : NOVIDADES_DATA;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderNewsCard(post, colClass = "col-md-4") {
    const href = `novidade-item.html?item=${encodeURIComponent(post.slug)}`;
    const ctaText = post.ctaLabel || "Ler mais";
    return `
      <div class="${colClass}">
        <article class="news-card">
          <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.alt)}">
          <div class="news-content">
            <div class="news-meta">
              <span class="${escapeHtml(post.badgeClass)}">${escapeHtml(post.badgeLabel)}</span>
              <time datetime="${escapeHtml(post.datetime)}">${escapeHtml(post.date)}</time>
            </div>
            <h3>${escapeHtml(post.title)}</h3>
            <p>${escapeHtml(post.summary)}</p>
            <div class="news-footer">
              <small>
                <span class="material-symbols-outlined" aria-hidden="true">${escapeHtml(post.footerMetaIcon)}</span>
                ${escapeHtml(post.footerMetaText)}
              </small>
              <a href="${href}">${escapeHtml(ctaText)} <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span></a>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  /* ---------------- PÁGINA INDEX.HTML ---------------- */
  const indexGridEl = document.getElementById("indexNovidadesGrid");
  if (indexGridEl) {
    indexGridEl.innerHTML = items
      .slice(0, 3)
      .map((post) => renderNewsCard(post, "col-md-4"))
      .join("");
  }

  /* ---------------- PÁGINA NOVIDADES.HTML ---------------- */
  const gridEl = document.getElementById("novidadesGrid");
  const chipsContainer = document.getElementById("novidadesChips");
  const countBadgeEl = document.getElementById("novidadesCount");
  const emptyEl = document.getElementById("novidadesVazia");

  if (gridEl) {
    let activeFilter = "todas";

    function updateBadge(visibleCount, filter) {
      if (!countBadgeEl) return;
      const word = visibleCount === 1 ? "novidade" : "novidades";
      const suffix = filter === "todas" ? "neste mês" : "nesta categoria";
      countBadgeEl.innerHTML = `${visibleCount} ${word}<br>${suffix}`;
    }

    function renderGrid(filter) {
      const filtered = filter === "todas"
        ? items
        : items.filter((post) => post.category === filter);

      if (!filtered.length) {
        gridEl.innerHTML = "";
        if (emptyEl) emptyEl.classList.remove("d-none");
        updateBadge(0, filter);
        return;
      }

      if (emptyEl) emptyEl.classList.add("d-none");
      gridEl.innerHTML = filtered.map((post) => renderNewsCard(post, "col-md-4")).join("");
      updateBadge(filtered.length, filter);
    }

    if (chipsContainer) {
      chipsContainer.addEventListener("click", (event) => {
        const chip = event.target.closest(".chip");
        if (!chip || !chip.dataset.f) return;

        activeFilter = chip.dataset.f;
        chipsContainer.querySelectorAll(".chip").forEach((btn) => {
          const isSelected = btn === chip;
          btn.classList.toggle("on", isSelected);
          btn.setAttribute("aria-pressed", String(isSelected));
        });

        renderGrid(activeFilter);
      });
    }

    renderGrid(activeFilter);
  }

  /* ---------------- PÁGINA NOVIDADE-ITEM.HTML ---------------- */
  const articleEl = document.getElementById("novidadeDetalhe");
  if (articleEl && items.length) {
    const params = new URLSearchParams(window.location.search);
    const requestedSlug = params.get("item");
    const currentPost = items.find((post) => post.slug === requestedSlug) || items[0];

    document.title = `${currentPost.title} - Hello Coffee!`;

    const imgEl = document.getElementById("novidadeImagem");
    const capEl = document.getElementById("novidadeLegenda");
    const crumbCatEl = document.getElementById("novidadeBreadcrumbCat");
    const badgeEl = document.getElementById("novidadeBadge");
    const dateEl = document.getElementById("novidadeData");
    const metaInfoEl = document.getElementById("novidadeMetaInfo");
    const headlineEl = document.getElementById("novidadeTitulo");
    const paragraphsEl = document.getElementById("novidadeCorpo");
    const relatedGridEl = document.getElementById("outrasNovidadesGrid");

    if (imgEl) {
      imgEl.src = currentPost.image;
      imgEl.alt = currentPost.alt;
    }
    if (capEl) capEl.textContent = currentPost.caption;
    if (crumbCatEl) crumbCatEl.textContent = currentPost.badgeLabel;
    if (badgeEl) {
      badgeEl.className = currentPost.badgeClass;
      badgeEl.textContent = currentPost.badgeLabel;
    }
    if (dateEl) {
      dateEl.dateTime = currentPost.datetime;
      dateEl.textContent = currentPost.date;
    }
    if (metaInfoEl) {
      metaInfoEl.innerHTML = `
        <span class="material-symbols-outlined" aria-hidden="true">${escapeHtml(currentPost.footerMetaIcon)}</span>
        ${escapeHtml(currentPost.footerMetaText)}
      `;
    }
    if (headlineEl) {
      headlineEl.innerHTML = currentPost.headlineHtml || escapeHtml(currentPost.title);
    }
    if (paragraphsEl) {
      paragraphsEl.innerHTML = currentPost.paragraphs
        .map((text) => `<p>${escapeHtml(text)}</p>`)
        .join("");
    }

    if (relatedGridEl) {
      const others = items.filter((post) => post.slug !== currentPost.slug);
      relatedGridEl.innerHTML = others
        .map((post) => renderNewsCard(post, "col-md-6"))
        .join("");
    }

    const shareBtn = document.getElementById("shareArticleBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const label = shareBtn.querySelector("span:last-child");
        const shareUrl = window.location.href;

        if (navigator.share) {
          try {
            await navigator.share({ title: currentPost.title, url: shareUrl });
            return;
          } catch (_) {
            // Usuário cancelou o compartilhamento
          }
        }

        if (navigator.clipboard && label) {
          await navigator.clipboard.writeText(shareUrl);
          const original = label.textContent;
          label.textContent = "Link copiado!";
          setTimeout(() => {
            label.textContent = original;
          }, 2000);
        }
      });
    }
  }
});