// Aguarda o carregamento completo do DOM para inicializar as seções de novidades.
document.addEventListener("DOMContentLoaded", () => {
  // Base local com os dados das notícias, lançamentos, workshops e novas unidades.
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

  // Prioriza uma base global externa (window.NOVIDADES_DATA) se estiver definida; caso contrário, usa o array local.
  const items = Array.isArray(window.NOVIDADES_DATA) ? window.NOVIDADES_DATA : NOVIDADES_DATA;

  // Escapa caracteres especiais HTML para evitar quebra de estrutura ou injeção de código.
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Monta o HTML de um card de novidade com link direcionado para o slug correspondente.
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
  // Exibe até 3 novidades em destaque na grade da página inicial.
  const indexGridEl = document.getElementById("indexNovidadesGrid");
  if (indexGridEl) {
    indexGridEl.innerHTML = items
      .slice(0, 3)
      .map((post) => renderNewsCard(post, "col-md-4"))
      .join("");
  }

  /* ---------------- PÁGINA NOVIDADES.HTML ---------------- */
  // Seleciona a grade, os chips de filtro, o contador e a mensagem de estado vazio.
  const gridEl = document.getElementById("novidadesGrid");
  const chipsContainer = document.getElementById("novidadesChips");
  const countBadgeEl = document.getElementById("novidadesCount");
  const emptyEl = document.getElementById("novidadesVazia");

  if (gridEl) {
    let activeFilter = "todas";

    // Atualiza o badge com o total de novidades exibidas conforme o filtro ativo.
    function updateBadge(visibleCount, filter) {
      if (!countBadgeEl) return;
      const word = visibleCount === 1 ? "novidade" : "novidades";
      const suffix = filter === "todas" ? "neste mês" : "nesta categoria";
      countBadgeEl.innerHTML = `${visibleCount} ${word}<br>${suffix}`;
    }

    // Filtra as novidades por categoria, renderiza os cards e alterna o aviso de vazio.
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

    // Gerencia os cliques nos chips de categoria, atualizando estado visual, ARIA e a grade.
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

    // Renderiza a listagem inicial com todas as novidades.
    renderGrid(activeFilter);
  }

  /* ---------------- PÁGINA NOVIDADE-ITEM.HTML ---------------- */
  // Carrega o artigo completo correspondente ao parâmetro ?item= da URL (ou usa o primeiro como fallback).
  const articleEl = document.getElementById("novidadeDetalhe");
  if (articleEl && items.length) {
    const params = new URLSearchParams(window.location.search);
    const requestedSlug = params.get("item");
    const currentPost = items.find((post) => post.slug === requestedSlug) || items[0];

    // Atualiza o título da aba com o título da novidade aberta.
    document.title = `${currentPost.title} - Hello Coffee!`;

    // Mapeia os elementos da página de detalhe do artigo.
    const imgEl = document.getElementById("novidadeImagem");
    const capEl = document.getElementById("novidadeLegenda");
    const crumbCatEl = document.getElementById("novidadeBreadcrumbCat");
    const badgeEl = document.getElementById("novidadeBadge");
    const dateEl = document.getElementById("novidadeData");
    const metaInfoEl = document.getElementById("novidadeMetaInfo");
    const headlineEl = document.getElementById("novidadeTitulo");
    const paragraphsEl = document.getElementById("novidadeCorpo");
    const relatedGridEl = document.getElementById("outrasNovidadesGrid");

    // Preenche imagem, legenda, breadcrumb, badge, data, metadados, título e parágrafos do post.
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

    // Exibe as demais novidades na seção de leitura relacionada, excluindo o artigo atual.
    if (relatedGridEl) {
      const others = items.filter((post) => post.slug !== currentPost.slug);
      relatedGridEl.innerHTML = others
        .map((post) => renderNewsCard(post, "col-md-6"))
        .join("");
    }

    // Configura o botão de compartilhamento nativo (Web Share API) com fallback para copiar o link.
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