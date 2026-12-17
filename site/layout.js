export const ORIGIN = 'https://ghosttyplayground.com';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

export const esc = value => String(value).replace(/[&<>"]/g, c => ENTITIES[c]);

export const code = text => `
<div class="code">
  <button type="button" class="copy">Copy</button>
  <pre><code>${esc(text.trim())}</code></pre>
</div>`;

export const table = (head, rows) => `
<div class="table-wrap">
  <table>
    <thead><tr>${head.map(cell => `<th scope="col">${cell}</th>`).join('')}</tr></thead>
    <tbody>
      ${rows.map(([first, ...rest]) => (
        `<tr><th scope="row">${first}</th>${rest.map(cell => `<td>${cell}</td>`).join('')}</tr>`
      )).join('\n      ')}
    </tbody>
  </table>
</div>`;

export const tryLink = (label = 'Try Ghostty now') => (
  `<a class="button" href="/terminal/">${label}</a>`
);

const NAV = [
  ['/themes/', 'Themes'],
  ['/config/', 'Config'],
  ['/compare/', 'Compare'],
  ['/platforms/', 'Platforms'],
  ['/docs/', 'Docs'],
];

const jsonLd = data => (
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
);

function structuredData(page) {
  const url = ORIGIN + page.path;
  if (page.path === '/') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Ghostty Playground',
        url,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Ghostty Playground',
        url,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web browser',
        browserRequirements: 'Requires JavaScript and WebAssembly',
        image: `${ORIGIN}/og-image-new.jpg`,
        description: page.description,
      },
    ];
  }

  const trail = [['Ghostty Playground', '/'], ...(page.parents ?? []), [page.crumb, page.path]];
  const items = [{
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: ORIGIN + path,
    })),
  }];
  if (page.article) {
    items.push({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: page.h1,
      description: page.description,
      url,
      image: `${ORIGIN}/og-image-new.jpg`,
      publisher: { '@type': 'Organization', name: 'Ghostty Playground', url: `${ORIGIN}/` },
    });
  }
  return items;
}

function breadcrumbs(page) {
  if (page.path === '/') return '';
  const links = [['Home', '/'], ...(page.parents ?? [])]
    .map(([name, path]) => `<li><a href="${path}">${esc(name)}</a></li>`)
    .join('');
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${links}<li aria-current="page">${esc(page.crumb)}</li></ol></nav>`;
}

export function layout(page) {
  const url = ORIGIN + page.path;
  const title = esc(page.title);
  const description = esc(page.description);
  const nav = NAV.map(([path, label]) => {
    const current = page.path.startsWith(path) || page.navPath === path;
    return `<a href="${path}"${current ? ' aria-current="true"' : ''}>${label}</a>`;
  }).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#2E2F9A">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="${page.article ? 'article' : 'website'}">
  <meta property="og:site_name" content="Ghostty Playground">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${ORIGIN}/og-image-new.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="A ghost cat sitting on a terminal window">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="/ghostty-icon-small.png">
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
  <script defer data-domain="ghosttyplayground.com" src="https://plausible.leaningtech.com/js/script.js"></script>
  ${structuredData(page).map(jsonLd).join('\n  ')}
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <header class="top">
    <a class="brand" href="/">Ghostty Playground</a>
    <nav class="nav" aria-label="Main">${nav}</nav>
    <a class="button small" href="/terminal/">Try Ghostty</a>
  </header>
  <main id="content">
    ${page.full ? page.body : `
    <div class="page">
      ${breadcrumbs(page)}
      <h1>${esc(page.h1)}</h1>
      <p class="lead">${page.lead}</p>
      ${page.body}
    </div>`}
  </main>
  <footer class="foot">
    <nav aria-label="Footer">
      <a href="/terminal/">Run Ghostty online</a>
      <a href="/themes/">Ghostty themes</a>
      <a href="/config/">Ghostty config</a>
      <a href="/ghostty-windows/">Run Ghostty on Windows</a>
      <a href="/platforms/">Ghostty on Linux and macOS</a>
      <a href="/ghostty-vs-iterm2/">Ghostty vs iTerm2</a>
      <a href="/ghostty-vs-kitty/">Ghostty vs Kitty</a>
      <a href="/ghostty-vs-alacritty/">Ghostty vs Alacritty</a>
      <a href="/ghostty-vs-wezterm/">Ghostty vs WezTerm</a>
      <a href="/docs/">Playground docs</a>
      <a href="https://github.com/Liamoscarmccaffrey/ghostty-playground" rel="noopener">GitHub</a>
      <a href="https://ghostty.org" rel="noopener">ghostty.org</a>
    </nav>
    <p>Ghostty Playground is an unofficial community project and isn't provided by Ghostty.</p>
  </footer>
</body>
</html>
`;
}
