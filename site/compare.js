import { code, table, tryLink } from './layout.js';

const GHOSTTY = {
  systems: 'macOS, Linux',
  config: 'Text file with <code>key = value</code> lines',
  tabs: 'Tabs and splits, using native interface elements',
  images: 'Kitty graphics protocol',
  ligatures: 'Yes',
  language: 'Zig, with Swift on macOS and GTK on Linux',
};

const ROWS = [
  ['systems', 'Operating systems'],
  ['config', 'Configuration'],
  ['tabs', 'Tabs and splits'],
  ['images', 'Images in the terminal'],
  ['ligatures', 'Font ligatures'],
  ['language', 'Built with'],
];

const TERMINALS = [
  {
    slug: 'iterm2',
    name: 'iTerm2',
    description: 'Compare Ghostty and iTerm2 on Mac for settings, splits, tmux, scripting and themes, then try Ghostty in your browser before you switch.',
    lead: 'Both are strong Mac terminals. Ghostty is simpler to configure and feels at home on macOS with little setup. iTerm2 has far more built-in features, especially for tmux and automation.',
    specs: {
      systems: 'macOS',
      config: 'Settings window with profiles',
      tabs: 'Tabs and splits',
      images: 'iTerm2 inline images and Sixel',
      ligatures: 'Yes, as a profile option',
      language: 'Mostly Objective-C and Swift',
    },
    ghostty: [
      'You want one readable config file that is easy to copy between computers.',
      'You use both macOS and Linux.',
      'You prefer good defaults to a large settings window.',
    ],
    other: [
      'You rely on tmux integration that turns tmux windows into native tabs.',
      'You use triggers, the Python scripting API or the built-in password manager.',
      'You prefer to change settings with menus and checkboxes.',
    ],
    detail: `<p>The biggest adjustment is configuration. iTerm2 stores options in profiles that you edit in a window. Ghostty has no profiles, and one text file controls everything. That makes it quicker to share and back up, with less room for different setups per host.</p>
      <p>Splits will feel familiar, because <kbd>Cmd</kbd> <kbd>D</kbd> and <kbd>Cmd</kbd> <kbd>Shift</kbd> <kbd>D</kbd> do the same job in both apps.</p>`,
    mapping: [
      ['Profiles, Text, Font', 'font-family = JetBrains Mono'],
      ['Profiles, Colors, Color Presets', 'theme = Dracula'],
      ['Profiles, Window, Transparency', 'background-opacity = 0.9'],
      ['Profiles, Terminal, Scrollback lines (Ghostty counts bytes)', 'scrollback-limit = 10000000'],
    ],
    sourceLabel: 'iTerm2 setting',
  },
  {
    slug: 'kitty',
    name: 'Kitty',
    description: 'Compare Ghostty and Kitty for config, layouts, graphics, remote control and native feel, then try Ghostty in your browser before you switch.',
    lead: 'Ghostty and Kitty share a lot, including GPU rendering and the Kitty graphics and keyboard protocols. Ghostty puts native interface design first. Kitty gives you more layouts, scripting and built-in tools.',
    specs: {
      systems: 'macOS, Linux, BSD',
      config: 'Text file named <code>kitty.conf</code>',
      tabs: 'Tabs and several automatic window layouts',
      images: 'Kitty graphics protocol',
      ligatures: 'Yes',
      language: 'C, Python and Go',
    },
    ghostty: [
      'You want tabs, splits and menus that match your desktop.',
      'You want sensible defaults and a short config.',
      'You like having a large theme collection included.',
    ],
    other: [
      'You control your terminal from scripts with remote control commands.',
      'You use kittens, the small tools that come with Kitty.',
      'You want layouts that arrange windows automatically.',
    ],
    detail: `<p>Programs that show images with the Kitty graphics protocol generally work in Ghostty too. Both terminals also support the Kitty keyboard protocol, which lets editors such as Neovim recognise more key combinations.</p>
      <p>Kitty draws its own tab bar and windows, so it looks the same everywhere. Ghostty uses the platform interface, so it looks like a Mac app on macOS and a GTK app on Linux.</p>`,
    mapping: [
      ['font_family JetBrains Mono', 'font-family = JetBrains Mono'],
      ['font_size 14.0', 'font-size = 14'],
      ['background_opacity 0.9', 'background-opacity = 0.9'],
      ['window_padding_width 10', 'window-padding-x = 10\nwindow-padding-y = 10'],
      ['map ctrl+shift+t new_tab', 'keybind = ctrl+shift+t=new_tab'],
    ],
    sourceLabel: 'kitty.conf',
  },
  {
    slug: 'alacritty',
    name: 'Alacritty',
    description: 'Compare Ghostty and Alacritty for speed, splits, ligatures, images and Windows support, then try Ghostty in your browser before you switch.',
    lead: 'Alacritty is deliberately minimal and leaves splits to tmux or your window manager. Ghostty is also GPU accelerated, and includes splits, ligatures, images and themes.',
    specs: {
      systems: 'Windows, macOS, Linux, BSD',
      config: 'TOML file',
      tabs: 'No splits, with native tabs on macOS only',
      images: 'No',
      ligatures: 'No',
      language: 'Rust',
    },
    ghostty: [
      'You want tabs and splits without running tmux.',
      'You use a font with ligatures.',
      'You want to view images in the terminal.',
    ],
    other: [
      'You use Windows and want a native app.',
      'You already do everything in tmux or a tiling window manager.',
      'You want a small feature set that rarely changes.',
    ],
    detail: `<p>Both feel quick in everyday use, so features are usually the better way to decide. Results from speed tests vary with hardware, font settings and the program you are running.</p>
      <p>If you use tmux today, you can keep it in Ghostty. If you only use it for splits, Ghostty can replace that part. tmux is still useful for keeping remote sessions alive after you disconnect.</p>`,
    mapping: [
      ['[font]\nsize = 14', 'font-size = 14'],
      ['[font]\nnormal = { family = "JetBrains Mono" }', 'font-family = JetBrains Mono'],
      ['[window]\nopacity = 0.9', 'background-opacity = 0.9'],
      ['[window]\npadding = { x = 10, y = 10 }', 'window-padding-x = 10\nwindow-padding-y = 10'],
      ['[cursor]\nstyle = "Beam"', 'cursor-style = bar'],
    ],
    sourceLabel: 'alacritty.toml',
  },
  {
    slug: 'wezterm',
    name: 'WezTerm',
    description: 'Compare Ghostty and WezTerm for Lua config, multiplexing, Windows support and themes, then try Ghostty in your browser before you switch.',
    lead: 'WezTerm is a programmable terminal with a Lua config, a built-in multiplexer and Windows support. Ghostty has a much simpler config and a more native interface on macOS and Linux.',
    specs: {
      systems: 'Windows, macOS, Linux, BSD',
      config: 'Lua script',
      tabs: 'Tabs and splits, with local and remote multiplexing',
      images: 'Kitty, iTerm2 and Sixel',
      ligatures: 'Yes',
      language: 'Rust',
    },
    ghostty: [
      'You want to change a few settings without writing code.',
      'You want an interface that matches macOS or your Linux desktop.',
      'You do not need the same terminal on Windows.',
    ],
    other: [
      'You want one terminal and one config across Windows, macOS and Linux.',
      'You want logic in your config, such as different settings for each host.',
      'You use its multiplexer to reconnect to remote sessions.',
    ],
    detail: `<p>A WezTerm config is a Lua program, so it can react to events and build settings as it runs. A Ghostty config is a list of values. That is easier to read, and it covers what most people change.</p>
      <p>Both come with a large collection of colour schemes. Many have similar names, so you can usually find your current one in the <a href="/themes/">Ghostty theme gallery</a>.</p>`,
    mapping: [
      ['config.font = wezterm.font("JetBrains Mono")', 'font-family = JetBrains Mono'],
      ['config.font_size = 14', 'font-size = 14'],
      ['config.color_scheme = "Catppuccin Mocha"', 'theme = Catppuccin Mocha'],
      ['config.window_background_opacity = 0.9', 'background-opacity = 0.9'],
    ],
    sourceLabel: 'wezterm.lua',
  },
];

const pathFor = terminal => `/ghostty-vs-${terminal.slug}/`;
const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
const inline = text => text
  .split('\n')
  .map(line => `<code>${line.replace(/</g, '&lt;')}</code>`)
  .join('<br>');

function versusPage(terminal) {
  const { name } = terminal;
  const others = TERMINALS.filter(item => item !== terminal);
  return {
    path: pathFor(terminal),
    navPath: '/compare/',
    parents: [['Compare', '/compare/']],
    crumb: `Ghostty vs ${name}`,
    article: true,
    title: `Ghostty vs ${name} | Features and Config Compared`,
    description: terminal.description,
    h1: `Ghostty vs ${name}`,
    lead: terminal.lead,
    body: `
      ${table(['', 'Ghostty', name], ROWS.map(([key, label]) => (
        [label, GHOSTTY[key], terminal.specs[key]]
      )))}

      <section class="choose">
        <div><h2>Choose Ghostty if</h2>${list(terminal.ghostty)}</div>
        <div><h2>Choose ${name} if</h2>${list(terminal.other)}</div>
      </section>

      <section>
        <h2>What changes when you switch</h2>
        ${terminal.detail}
      </section>

      <section>
        <h2>Move your ${name} settings to Ghostty</h2>
        <p>These are the closest matches for common settings. Put the Ghostty lines in <code>~/.config/ghostty/config</code>.</p>
        ${table([terminal.sourceLabel, 'Ghostty config'], terminal.mapping.map(([from, to]) => (
          [terminal.slug === 'iterm2' ? from : inline(from), inline(to)]
        )))}
        <p>The <a href="/config/">Ghostty config guide</a> covers fonts, keybinds and the rest.</p>
      </section>

      <section>
        <h2>Try Ghostty before you switch from ${name}</h2>
        <p>The browser version lets you test the look, a theme and your new config without installing anything. It runs in a sandbox, so it is a good way to judge appearance and keybinds. Use the desktop app to judge speed.</p>
        ${code('theme = Catppuccin Mocha')}
        <p class="actions">${tryLink('Try Ghostty in your browser')}</p>
      </section>

      <section>
        <h2>More comparisons</h2>
        ${list(others.map(item => `<a href="${pathFor(item)}">Ghostty vs ${item.name}</a>`))}
      </section>`,
  };
}

export function comparePages() {
  const hub = {
    path: '/compare/',
    crumb: 'Compare',
    article: true,
    title: 'Ghostty vs iTerm2, Kitty, Alacritty and WezTerm',
    description: 'See how Ghostty compares with iTerm2, Kitty, Alacritty and WezTerm on systems, config, splits, images and ligatures, with a guide for each.',
    h1: 'Ghostty compared with other terminals',
    lead: 'Ghostty suits people who want a fast, native terminal with good defaults and a short config. Other terminals are a better match for Windows, scripting or a minimal setup.',
    body: `
      ${table(['Terminal', 'Systems', 'Configuration', 'Tabs and splits', 'Ligatures'], [
        ['Ghostty', GHOSTTY.systems, GHOSTTY.config, GHOSTTY.tabs, GHOSTTY.ligatures],
        ...TERMINALS.map(({ name, specs }) => (
          [name, specs.systems, specs.config, specs.tabs, specs.ligatures]
        )),
      ])}
      ${TERMINALS.map(terminal => `
      <section>
        <h2>Ghostty vs ${terminal.name}</h2>
        <p>${terminal.lead}</p>
        <p><a href="${pathFor(terminal)}">Read the full Ghostty vs ${terminal.name} comparison</a></p>
      </section>`).join('')}
      <section>
        <h2>Decide by trying it</h2>
        <p>You can open Ghostty in your browser, apply a theme and run a few commands without installing it.</p>
        <p class="actions">${tryLink()}</p>
      </section>`,
  };
  return [hub, ...TERMINALS.map(versusPage)];
}
