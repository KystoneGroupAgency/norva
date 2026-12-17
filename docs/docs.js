/* ============================================================
   NORVA — Documentação do Norva Studio
   ------------------------------------------------------------
   PAGES é a única lista de páginas. Ela gera o sumário lateral,
   o "anterior / próximo" e o título do menu no celular.
   Para adicionar uma página: crie docs/<slug>.html a partir de
   uma página existente e acrescente uma linha aqui.

   Também cuida de:
   - "Nesta página": lista os <h2 id> do artigo, com scroll-spy;
   - vídeos: <figure class="yt" data-yt="ID_DO_YOUTUBE"> vira
     um botão; o iframe (youtube-nocookie) só carrega no clique;
   - preferências de cookies no rodapé (cookie-consent.js).
   ============================================================ */
(function () {
  "use strict";

  var PAGES = [
    { group: "Comece aqui", items: [
      { href: "/docs", title: "Visão geral" },
      { href: "/docs/primeiro-acesso", title: "Primeiro acesso" },
      { href: "/docs/usar-dashboards", title: "Usar um dashboard" }
    ] },
    { group: "Criar dashboards", role: "Analista", items: [
      { href: "/docs/conectar-dados", title: "Conectar os dados" },
      { href: "/docs/proteger-colunas", title: "Proteger colunas" },
      { href: "/docs/descrever-decisao", title: "Descrever a decisão" },
      { href: "/docs/revisar-publicar", title: "Revisar e publicar" },
      { href: "/docs/editar-versoes", title: "Editar e restaurar versões" }
    ] }
  ];

  var doc = document.documentElement;
  doc.classList.add("js");
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* Normaliza /docs/, /docs/index.html e /docs/x.html para /docs e /docs/x */
  function norm(p) {
    return p.replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/+$/, "") || "/";
  }
  var here = norm(location.pathname);

  var flat = [];
  PAGES.forEach(function (g) { g.items.forEach(function (it) { flat.push(it); }); });
  var idx = -1;
  flat.forEach(function (it, i) { if (norm(it.href) === here) idx = i; });
  // Fora da Vercel (ex.: arquivo aberto direto), compara só o fim do caminho.
  if (idx < 0) {
    var slug = here.split("/").pop();
    flat.forEach(function (it, i) { if (idx < 0 && it.href.split("/").pop() === slug) idx = i; });
  }
  var current = flat[idx];

  /* ---------- 1. Sumário lateral ---------- */
  var side = $("#docsSide");
  if (side) {
    var n = 0, html = "";
    html += '<button type="button" class="docs-toggle" aria-expanded="false" aria-controls="sidePanel">' +
            '<span>Documentação</span><b>' + esc(current ? current.title : "") + '</b><i aria-hidden="true"></i></button>';
    html += '<nav class="side-panel" id="sidePanel" aria-label="Documentação">';
    PAGES.forEach(function (g) {
      html += '<div class="side-group"><p class="mono side-label">' + esc(g.group) +
              (g.role ? '<span class="side-role">' + esc(g.role) + '</span>' : "") + '</p><ul class="side-list">';
      g.items.forEach(function (it) {
        n++;
        var on = current === it ? ' aria-current="page"' : "";
        html += '<li><a href="' + it.href + '"' + on + '><span class="side-n">' + (n < 10 ? "0" + n : n) + '</span>' + esc(it.title) + '</a></li>';
      });
      html += "</ul></div>";
    });
    html += '<div class="side-help"><span class="mono">Precisa de ajuda?</span>Fale com o time Norva em <a class="link" href="mailto:hello@norva.cloud">hello@norva.cloud</a></div>';
    html += "</nav>";
    side.innerHTML = html;

    var tg = $(".docs-toggle", side);
    tg.addEventListener("click", function () {
      var open = side.classList.toggle("is-open");
      tg.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && side.classList.contains("is-open")) { side.classList.remove("is-open"); tg.setAttribute("aria-expanded", "false"); tg.focus(); }
    });
  }

  /* ---------- 2. Anterior / próximo ---------- */
  var pager = $("#pager");
  if (pager && idx >= 0) {
    var prev = flat[idx - 1], next = flat[idx + 1], p = "";
    if (prev) p += '<a class="prev" href="' + prev.href + '"><span class="mono">← Anterior</span><b>' + esc(prev.title) + "</b></a>";
    if (next) p += '<a class="next" href="' + next.href + '"><span class="mono">Próximo →</span><b>' + esc(next.title) + "</b></a>";
    pager.innerHTML = p;
  }

  /* ---------- 3. Nesta página + scroll-spy ---------- */
  var toc = $("#docsToc");
  var heads = $$(".docs-main h2[id]");
  if (toc) {
    if (heads.length < 2) { toc.hidden = true; }
    else {
      var list = $("ul", toc);
      list.innerHTML = heads.map(function (h) { return '<li><a href="#' + h.id + '">' + esc(h.textContent) + "</a></li>"; }).join("");
      var links = $$("a", list);
      if ("IntersectionObserver" in window) {
        var visible = {};
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
          var first = null;
          heads.forEach(function (h) { if (!first && visible[h.id]) first = h.id; });
          if (first) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + first); });
        }, { rootMargin: "-72px 0px -55% 0px" });
        heads.forEach(function (h) { io.observe(h); });
      }
    }
  }

  /* ---------- 4. Vídeos do YouTube (carrega só no clique) ---------- */
  $$("figure.yt[data-yt]").forEach(function (fig) {
    var id = fig.getAttribute("data-yt");
    if (!/^[\w-]{6,20}$/.test(id)) return;
    var frame = $(".yt-frame", fig);
    var title = fig.getAttribute("data-title") || "Vídeo";
    var poster = fig.getAttribute("data-poster") || "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    var len = fig.getAttribute("data-len");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "yt-play";
    btn.style.backgroundImage = "url('" + poster.replace(/'/g, "%27") + "')";
    btn.setAttribute("aria-label", "Assistir: " + title);
    btn.innerHTML = '<span class="yt-btn"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>Assistir</span>' +
                    (len ? '<span class="yt-len">' + esc(len) + "</span>" : "");
    frame.className = "yt-frame";
    frame.innerHTML = "";
    frame.appendChild(btn);
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1";
      f.title = title;
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      frame.innerHTML = "";
      frame.appendChild(f);
      f.focus();
    });
  });

  /* ---------- 5. Preferências de cookies ---------- */
  var prefs = $("#cookiePrefs");
  if (prefs) prefs.addEventListener("click", function () { if (window.NorvaConsent) window.NorvaConsent.open(); });
})();
