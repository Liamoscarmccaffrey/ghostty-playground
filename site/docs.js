import { pages } from '../src/docs-pages.js';

const docPath = slug => (slug === 'overview' ? '/docs/' : `/docs/${slug}/`);

const toStatic = content => content
  .replace(/href="#docs\/([\w-]+)" data-doc-route="[\w-]+"/g, (_, slug) => `href="${docPath(slug)}"`)
  .replace(/<(\/?)h3>/g, '<$1h2>')
  .replace(/<(\/?)h4>/g, '<$1h3>');

function neighbour(page, label) {
  if (!page) return '';
  return `<a href="${docPath(page.slug)}"><small>${label}</small>${page.nav}</a>`;
}

export function docsPages() {
  return pages.map((page, index) => {
    const nav = pages.map(item => (
      `<li><a href="${docPath(item.slug)}"${item === page ? ' aria-current="page"' : ''}>${item.nav}</a></li>`
    )).join('');

    return {
      path: docPath(page.slug),
      navPath: '/docs/',
      parents: page.slug === 'overview' ? [] : [['Docs', '/docs/']],
      crumb: page.slug === 'overview' ? 'Docs' : page.nav,
      title: page.seoTitle,
      description: page.description,
      h1: page.title,
      lead: page.lead,
      article: true,
      body: `
      <div class="docs">
        <nav class="docs-side" aria-label="Documentation"><ul>${nav}</ul></nav>
        <div>
          ${toStatic(page.content)}
          <nav class="pager" aria-label="Previous and next pages">
            ${neighbour(pages[index - 1], 'Previous')}
            ${neighbour(pages[index + 1], 'Next')}
          </nav>
        </div>
      </div>`,
    };
  });
}
