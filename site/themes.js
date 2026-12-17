import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { code, esc } from './layout.js';

function luminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function parseTheme(name, text) {
  const theme = { name, palette: [] };
  for (const line of text.split('\n')) {
    const entry = line.match(/^\s*palette\s*=\s*(\d+)\s*=\s*#?([0-9a-f]{6})/i);
    if (entry) {
      theme.palette[Number(entry[1])] = `#${entry[2]}`;
      continue;
    }
    const color = line.match(/^\s*(background|foreground)\s*=\s*#?([0-9a-f]{6})/i);
    if (color) theme[color[1]] = `#${color[2]}`;
  }
  theme.tone = luminance(theme.background) > 0.45 ? 'light' : 'dark';
  return theme;
}

export function loadThemes(root) {
  const dir = join(root, 'public');
  const names = JSON.parse(readFileSync(join(dir, 'themes.json'), 'utf8'));
  return new Map(names.map(name => (
    [name, parseTheme(name, readFileSync(join(dir, 'themes', name), 'utf8'))]
  )));
}

export function themeCard(theme) {
  const colors = theme.palette.slice(1, 7);
  const step = 100 / colors.length;
  const stops = colors
    .map((color, i) => `${color} ${(i * step).toFixed(1)}% ${((i + 1) * step).toFixed(1)}%`)
    .join(',');
  const href = `/terminal/?theme=${encodeURIComponent(theme.name)}`;
  return `<li data-tone="${theme.tone}"><a class="theme" rel="nofollow" href="${esc(href)}" style="background:${theme.background};color:${theme.foreground}"><span>${esc(theme.name)}</span><i style="background:linear-gradient(90deg,${stops})"></i></a></li>`;
}

const FAMILIES = [
  {
    name: 'Catppuccin',
    text: 'Four pastel flavours that run from the light Latte to the deep Mocha. The set is consistent enough to switch flavours without relearning the colours.',
    config: 'theme = light:Catppuccin Latte,dark:Catppuccin Mocha',
    themes: ['Catppuccin Latte', 'Catppuccin Frappe', 'Catppuccin Macchiato', 'Catppuccin Mocha'],
  },
  {
    name: 'Tokyo Night',
    text: 'Cool blues and purples on a dark navy background. Ghostty writes the name as one word, so use <code>TokyoNight</code> in your config.',
    config: 'theme = light:TokyoNight Day,dark:TokyoNight Storm',
    themes: ['TokyoNight', 'TokyoNight Storm', 'TokyoNight Moon', 'TokyoNight Day'],
  },
  {
    name: 'Gruvbox',
    text: 'Warm, retro browns and muted accents. The Hard variants use a deeper background for more contrast, and the Material variants soften the accents.',
    config: 'theme = light:Gruvbox Light,dark:Gruvbox Dark',
    themes: ['Gruvbox Dark', 'Gruvbox Dark Hard', 'Gruvbox Material', 'Gruvbox Light'],
  },
  {
    name: 'Dracula',
    text: 'Bright pink, purple and green on charcoal. It is a good match if your editor already uses Dracula.',
    config: 'theme = Dracula',
    themes: ['Dracula', 'Dracula+'],
  },
  {
    name: 'Nord',
    text: 'Quiet, arctic blues with low saturation, which suits long sessions and log reading.',
    config: 'theme = light:Nord Light,dark:Nord',
    themes: ['Nord', 'Nord Wave', 'Nordfox', 'Nord Light'],
  },
  {
    name: 'Rosé Pine',
    text: 'Soft rose and gold accents. Theme names leave out the accent, so write <code>Rose Pine</code>.',
    config: 'theme = light:Rose Pine Dawn,dark:Rose Pine Moon',
    themes: ['Rose Pine', 'Rose Pine Moon', 'Rose Pine Dawn'],
  },
  {
    name: 'Kanagawa',
    text: 'Ink blues and earthy accents inspired by Hokusai. Wave is the classic version, Dragon is darker and Lotus is light.',
    config: 'theme = light:Kanagawa Lotus,dark:Kanagawa Wave',
    themes: ['Kanagawa Wave', 'Kanagawa Dragon', 'Kanagawa Lotus'],
  },
  {
    name: 'Solarized',
    text: 'The long-running pair of light and dark palettes built around the same accent colours.',
    config: 'theme = light:iTerm2 Solarized Light,dark:iTerm2 Solarized Dark',
    themes: ['iTerm2 Solarized Dark', 'iTerm2 Solarized Light', 'Solarized Osaka Night'],
  },
  {
    name: 'Everforest',
    text: 'Green-tinted and gentle on contrast, with a matching light version.',
    config: 'theme = light:Everforest Light Med,dark:Everforest Dark Hard',
    themes: ['Everforest Dark Hard', 'Everforest Light Med'],
  },
];

const cards = (themes, names) => names
  .filter(name => themes.has(name))
  .map(name => themeCard(themes.get(name)))
  .join('');

export function themesPage(themes) {
  const all = [...themes.values()];
  const light = all.filter(theme => theme.tone === 'light').length;
  return {
    path: '/themes/',
    crumb: 'Themes',
    title: `Ghostty Themes | Preview All ${all.length} in Your Browser`,
    description: `Browse ${all.length} Ghostty themes with their real colours, including Catppuccin, Tokyo Night and Gruvbox. Click one to preview it in a live terminal.`,
    h1: 'Ghostty themes',
    lead: `All ${all.length} themes below are shown in their real colours, with ${all.length - light} dark and ${light} light. Pick one to open it in a live Ghostty terminal, then copy its name into your config.`,
    body: `
      <section>
        <h2 id="all">Browse every theme</h2>
        <form class="filter" role="search">
          <label>Search themes <input type="search" id="theme-search" autocomplete="off" placeholder="catppuccin"></label>
          <label>Background
            <select id="theme-tone">
              <option value="">Any</option>
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </label>
          <output id="theme-count" aria-live="polite">${all.length} themes</output>
        </form>
        <ul class="themes tall" id="theme-list">${all.map(themeCard).join('\n')}</ul>
      </section>

      <section>
        <h2 id="change">How to change your Ghostty theme</h2>
        <p>Open your Ghostty config file, add a <code>theme</code> line and reload the config. The name has to match the gallery, including capitals and spaces.</p>
        ${code('theme = Catppuccin Mocha')}
        <p>Reload with <kbd>Cmd</kbd> <kbd>Shift</kbd> <kbd>,</kbd> on macOS or <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>,</kbd> on Linux. The <a href="/config/#location">config guide</a> shows where the file lives.</p>
        <p>You can also browse themes from inside the desktop app with this command.</p>
        ${code('ghostty +list-themes')}
      </section>

      <section>
        <h2 id="light-dark">Switch between a light and dark theme automatically</h2>
        <p>The desktop app can follow your system appearance. Give it one theme for each mode, separated by a comma.</p>
        ${code('theme = light:Catppuccin Latte,dark:Catppuccin Mocha')}
      </section>

      <section>
        <h2 id="popular">Popular Ghostty themes</h2>
        ${FAMILIES.map(family => `
        <h3>${family.name} for Ghostty</h3>
        <p>${family.text}</p>
        ${code(family.config)}
        <ul class="themes">${cards(themes, family.themes)}</ul>`).join('\n')}
      </section>

      <section>
        <h2 id="custom">Make a custom Ghostty theme</h2>
        <p>A theme is a small text file that uses the same format as your config. Save it in <code>~/.config/ghostty/themes/</code> and use the file name as the theme name.</p>
        ${code(`background = #14142b
foreground = #e8e8ff
cursor-color = #eab3f5
selection-background = #2e2f9a
selection-foreground = #ffffff
palette = 0=#1d1d3a
palette = 1=#ff6b8b
palette = 2=#7ee0a1`)}
        <p>To adjust one or two colours in an existing theme, put the colour lines in your main config next to <code>theme</code>. They take priority over the theme.</p>
      </section>

      <section>
        <h2 id="not-found">Fix a theme that is not found</h2>
        <p>This is usually a naming problem. Ghostty 1.2 renamed many built-in themes to use capitals and spaces, so an older line such as <code>theme = catppuccin-mocha</code> needs to become <code>theme = Catppuccin Mocha</code>. Search the gallery above for the current spelling.</p>
      </section>`,
  };
}
