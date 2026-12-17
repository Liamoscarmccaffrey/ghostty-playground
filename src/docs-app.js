import './docs-app.css';
import { pages } from './docs-pages.js';

const pageBySlug = new Map(pages.map(page => [page.slug, page]));
const docsRoot = document.getElementById('page-content');
const docsView = document.getElementById('docs-view');
const desktopNav = document.getElementById('docs-nav');
const mobileNav = document.getElementById('docs-mobile-nav');
const descriptionMeta = document.querySelector('meta[name="description"]');
const baseTitle = document.title;
const baseDescription = descriptionMeta?.content ?? '';

function routeFromLocation() {
  const prefix = '#docs/';
  if (!window.location.hash.startsWith(prefix)) return pages[0].slug;
  const slug = decodeURIComponent(window.location.hash.slice(prefix.length));
  return pageBySlug.has(slug) ? slug : pages[0].slug;
}

function navMarkup() {
  return pages.map(page => (
    `<a class="docs-nav-link" href="#docs/${page.slug}" data-doc-route="${page.slug}">${page.nav}</a>`
  )).join('');
}

function adjacentLink(page, direction) {
  if (!page) return '<span class="docs-nav-empty" aria-hidden="true"></span>';
  const className = direction === 'next' ? 'docs-next' : 'docs-previous';
  const label = direction === 'next' ? 'Next' : 'Previous';
  const arrow = direction === 'next' ? ' &rarr;' : '&larr; ';
  return `
    <a class="${className}" href="#docs/${page.slug}" data-doc-route="${page.slug}">
      <small>${label}</small>
      <strong>${direction === 'next' ? `${page.nav}${arrow}` : `${arrow}${page.nav}`}</strong>
    </a>
  `;
}

function pageMarkup(page) {
  const index = pages.indexOf(page);
  return `
    <article data-doc-page="${page.slug}">
      <header class="docs-page-head">
        <h2>${page.title}</h2>
        <p class="docs-lead">${page.lead}</p>
      </header>
      ${page.content}
      <nav class="docs-page-nav" aria-label="Previous and next documentation pages">
        ${adjacentLink(pages[index - 1], 'previous')}
        ${adjacentLink(pages[index + 1], 'next')}
      </nav>
    </article>
  `;
}

function updateActiveNavigation(slug) {
  document.querySelectorAll('.docs-nav-link[data-doc-route]').forEach(link => {
    if (link.dataset.docRoute === slug) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function updatePageMetadata(page) {
  const onDocs = window.location.hash.startsWith('#docs/');
  document.title = onDocs ? page.seoTitle : baseTitle;
  descriptionMeta?.setAttribute('content', onDocs ? page.description : baseDescription);
}

function renderPage(slug, { scroll = false } = {}) {
  const page = pageBySlug.get(slug) ?? pages[0];
  docsView.innerHTML = pageMarkup(page);
  updateActiveNavigation(page.slug);
  updatePageMetadata(page);

  if (scroll) {
    const top = docsView.getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({ top, behavior: 'auto' });
    docsView.focus({ preventScroll: true });
  }
}

function navigateTo(slug) {
  const page = pageBySlug.get(slug);
  if (!page) return;
  const hash = `#docs/${page.slug}`;
  if (window.location.hash !== hash) {
    window.history.pushState({ docsRoute: page.slug }, '', hash);
  }
  renderPage(page.slug, { scroll: true });
}

async function copyCode(button) {
  const target = document.getElementById(button.dataset.copyTarget);
  if (!target) return;

  try {
    await navigator.clipboard.writeText(target.textContent);
    button.textContent = 'Copied';
    button.classList.add('copied');
    window.setTimeout(() => {
      button.textContent = 'Copy';
      button.classList.remove('copied');
    }, 1200);
  } catch {
    button.textContent = 'Copy failed';
  }
}

desktopNav.innerHTML = navMarkup();
mobileNav.innerHTML = navMarkup();
renderPage(routeFromLocation(), {
  scroll: window.location.hash.startsWith('#docs/'),
});

docsRoot.addEventListener('click', event => {
  const copyButton = event.target.closest('.docs-copy');
  if (copyButton) {
    void copyCode(copyButton);
    return;
  }

  const routeLink = event.target.closest('[data-doc-route]');
  if (!routeLink) return;
  event.preventDefault();
  navigateTo(routeLink.dataset.docRoute);
});

window.addEventListener('popstate', () => {
  renderPage(routeFromLocation(), {
    scroll: window.location.hash.startsWith('#docs/'),
  });
});

window.addEventListener('hashchange', () => {
  const slug = routeFromLocation();
  if (docsView.querySelector('article')?.dataset.docPage !== slug) {
    renderPage(slug, {
      scroll: window.location.hash.startsWith('#docs/'),
    });
  }
});
