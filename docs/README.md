# docs/ — Documentação do Norva Studio

Páginas para clientes em `norva.cloud/docs`. HTML, CSS e JS puros, sem build.
Fora dos buscadores (`<meta name="robots" content="noindex">` em cada página e
cabeçalho `X-Robots-Tag` no `vercel.json`) e fora do `sitemap.xml`.
Este README não é publicado (`.vercelignore`).

## Adicionar uma página
1. Copie uma página parecida (ex.: `revisar-publicar.html`) para `docs/<slug>.html`.
2. Troque `<title>`, `<meta name="description">` e o conteúdo dentro de `<main>`,
   do `<header class="doc-head">` até antes de `<nav class="pager">`.
3. Acrescente `{ href: "/docs/<slug>", title: "..." }` em `PAGES`, no `docs.js`.
   O sumário lateral e o "anterior / próximo" saem dessa lista.

Cada `<h2>` com `id` entra automaticamente em "Nesta página".

## Componentes
| Uso | HTML |
|---|---|
| Passos numerados | `<ol class="steps-list"><li><h3>…</h3><p>…</p></li></ol>` |
| Aviso | `<aside class="note">` (azul), `note tip` (verde), `note warn` (âmbar), com `<span class="mono">Rótulo</span>` |
| Nome de botão ou tela | `<span class="ui">Publicar</span>` |
| Perfil | `<span class="role role-admin">`, `role-analista`, `role-usuario` |
| Tabela | `<div class="tbl-wrap"><table class="tbl">…</table></div>` |
| Ponto a confirmar | `<span class="confirm">[CONFIRMAR: …]</span>` |

Antes de publicar, nenhuma página pode ter `CONFIRMAR`:

```bash
grep -rn "CONFIRMAR" docs/*.html
```

## Prints
Salve em `assets/docs/` (PNG ou WebP, largura ~1600px) e troque o placeholder:

```html
<figure class="shot">
  <div class="shot-frame"><img src="/assets/docs/login.png" alt="Tela de login do Studio" width="1600" height="900" loading="lazy" /></div>
  <figcaption>Tela de login, com a marca da sua empresa.</figcaption>
</figure>
```

## Vídeos (YouTube não listado)
Preencha `data-yt` com o ID do vídeo (o trecho depois de `v=` no link):

```html
<figure class="yt" data-yt="dQw4w9WgXcQ" data-title="Tour pelo Studio" data-len="3:00">
  <div class="yt-frame"></div>
  <figcaption>…</figcaption>
</figure>
```

O player só carrega quando a pessoa clica (`youtube-nocookie.com`), então nada
do YouTube roda antes disso. A capa vem de `i.ytimg.com`; para usar uma capa
própria, acrescente `data-poster="/assets/docs/capa.jpg"`.

## Ver localmente
As URLs são limpas (`/docs/primeiro-acesso`, sem `.html`), como na Vercel.
Use um servidor que entenda isso, na raiz do repositório:

```bash
npx serve .        # ou: vercel dev
```
