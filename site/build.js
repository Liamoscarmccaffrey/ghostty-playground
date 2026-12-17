import { layout, ORIGIN } from './layout.js';
import { loadThemes, themesPage } from './themes.js';
import { homePage } from './home.js';
import { configPage } from './config.js';
import { platformsPage } from './platforms.js';
import { windowsPage } from './windows.js';
import { comparePages } from './compare.js';
import { docsPages } from './docs.js';

const sitemap = pages => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url><loc>${ORIGIN}${page.path}</loc></url>`).join('\n')}
</urlset>
`;

export function buildSite(root) {
  const themes = loadThemes(root);
  const pages = [
    homePage(themes),
    configPage(),
    themesPage(themes),
    platformsPage(),
    windowsPage(),
    ...comparePages(),
    ...docsPages(),
  ];

  const files = new Map(pages.map(page => [
    `${page.path.slice(1)}index.html`,
    layout(page),
  ]));
  files.set('sitemap.xml', sitemap(pages));
  return files;
}
