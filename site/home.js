import { code, tryLink } from './layout.js';
import { themeCard } from './themes.js';

const FEATURED = [
  'Catppuccin Mocha', 'TokyoNight', 'Gruvbox Dark', 'Dracula',
  'Nord', 'Rose Pine', 'Kanagawa Wave', 'Catppuccin Latte',
];

const FAQ = [
  ['Can I try Ghostty without installing it?',
    'Yes. Open the <a href="/terminal/">browser terminal</a>, wait for the prompt and start typing. There is nothing to download.'],
  ['Is this the real Ghostty?',
    'The terminal uses ghostty-web, which is Ghostty\'s terminal engine compiled to WebAssembly. The shell behind it runs in BrowserPod instead of your operating system. The desktop app lives at <a href="https://ghostty.org" rel="noopener">ghostty.org</a>.'],
  ['Can I run Ghostty on Windows this way?',
    'Yes, because the terminal runs in the browser and not on Windows itself. The guide to <a href="/ghostty-windows/">running Ghostty on Windows</a> covers this and the WSL option.'],
  ['Can I test my own Ghostty config?',
    'Yes. Right-click the terminal, choose Edit Config and paste it in. Fonts, colours, cursor, padding, scrollback and many keybinds are supported. Settings that need a desktop window are skipped.'],
  ['Are my files saved?',
    'Files are stored in your browser and are normally still there on your next visit. Clearing the site data removes them. Running processes stop when the page closes.'],
  ['Can commands in the terminal touch my computer?',
    'No. Commands run inside the browser sandbox with their own file system, so your local files are not visible to them.'],
];

export function homePage(themes) {
  const featured = FEATURED.filter(name => themes.has(name));
  return {
    path: '/',
    full: true,
    title: 'Try Ghostty Online | Run Ghostty in Your Browser',
    description: `Try Ghostty in your browser with nothing to install. Use a live terminal with Bash, Git and Node.js, preview ${themes.size} themes and test your config.`,
    body: `
    <div class="hero">
      <div class="hero-copy">
        <img class="icon" src="/ghostty-icon-small.png" width="112" height="112" alt="Ghostty Playground ghost cat icon">
        <h1>Try Ghostty in your browser</h1>
        <p class="lead">A live Ghostty terminal with Bash, Git, Node.js and npm. Open it, run real commands, switch themes and test a config before you install anything.</p>
        <p class="actions">${tryLink('Open the terminal')} <a class="button quiet" href="/themes/">Preview themes</a></p>
      </div>
      <a class="screen" href="/terminal/" aria-label="Open the live Ghostty terminal">
        <pre aria-hidden="true"><b>$</b> echo "Hello from Ghostty"
Hello from Ghostty
<b>$</b> mkdir my-project &amp;&amp; cd my-project
<b>$</b> git init
<b>$</b> npm init<span class="cursor"> </span></pre>
      </a>
    </div>

    <div class="page wide">
      <section>
        <h2>What you can do in the online terminal</h2>
        <dl class="uses">
          <div><dt>Run real commands</dt><dd>Use Bash, Git, Node.js and npm. Files you create stay in your browser between visits.</dd></div>
          <div><dt>Preview a Ghostty theme</dt><dd>Choose from <a href="/themes/">${themes.size} themes</a> and see each one in a working terminal.</dd></div>
          <div><dt>Test a Ghostty config</dt><dd>Paste your settings into the editor, or use the visual panel and watch appearance changes as you make them.</dd></div>
          <div><dt>Use tabs and splits</dt><dd>Open several shells side by side with Ghostty-style keybinds. They all share the same files.</dd></div>
          <div><dt>Start a web server</dt><dd>Run a Node.js server and open it through a <a href="/docs/portals/">Portal link</a>.</dd></div>
          <div><dt>Chat with a model</dt><dd>The <a href="/docs/local-models/"><code>ghostty-ai</code> command</a> works with your own API key or with a local model on WebGPU.</dd></div>
        </dl>
      </section>

      <section>
        <h2>Start with a Ghostty theme</h2>
        <p>Click a theme to open the terminal with it already applied.</p>
        <ul class="themes">${featured.map(name => themeCard(themes.get(name))).join('')}</ul>
        <p><a href="/themes/">Browse all ${themes.size} Ghostty themes</a></p>
      </section>

      <section>
        <h2>Try a Ghostty config</h2>
        <p>Ghostty is configured with a plain text file made of <code>key = value</code> lines. Copy this one, right-click the terminal, choose Edit Config and paste it in.</p>
        ${code(`font-size = 15
theme = Catppuccin Mocha
cursor-style = bar
window-padding-x = 12
window-padding-y = 12
copy-on-select = true`)}
        <p>The <a href="/config/">Ghostty config guide</a> covers the file location, fonts, keybinds, transparency and common errors.</p>
      </section>

      <section>
        <h2>How Ghostty runs in a browser</h2>
        <p>Two WebAssembly projects do the work. <strong>ghostty-web</strong> reads terminal output and draws the screen using Ghostty's own engine. <strong>BrowserPod</strong> supplies Bash, Node.js and the file system. The Playground connects them, so what you type reaches a real shell inside the tab.</p>
        <p>Read <a href="/docs/architecture/">how the pieces fit together</a>, or see <a href="/docs/native-differences/">how the browser version differs from the desktop app</a>.</p>
      </section>

      <section>
        <h2>Install Ghostty on your computer</h2>
        <p>When you want Ghostty with your own files and tools, install the desktop app. On macOS you can use Homebrew.</p>
        ${code('brew install --cask ghostty')}
        <p>See the <a href="/platforms/">platform guide</a> for Linux packages, or find out how to <a href="/ghostty-windows/">run Ghostty on Windows</a>. If you are choosing between terminals, compare Ghostty with <a href="/ghostty-vs-iterm2/">iTerm2</a>, <a href="/ghostty-vs-kitty/">Kitty</a>, <a href="/ghostty-vs-alacritty/">Alacritty</a> or <a href="/ghostty-vs-wezterm/">WezTerm</a>.</p>
      </section>

      <section>
        <h2>Questions about trying Ghostty online</h2>
        ${FAQ.map(([question, answer]) => `<h3>${question}</h3>\n        <p>${answer}</p>`).join('\n        ')}
      </section>

      <p class="actions">${tryLink('Run Ghostty in your browser')}</p>
    </div>
    <script>
      const route = location.hash.match(/^#docs\\/([\\w-]+)$/);
      if (route) location.replace(route[1] === 'overview' ? '/docs/' : '/docs/' + route[1] + '/');
    </script>`,
  };
}
