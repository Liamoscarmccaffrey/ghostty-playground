import { code, table, tryLink } from './layout.js';

export const platformsPage = () => ({
  path: '/platforms/',
  crumb: 'Platforms',
  article: true,
  title: 'Ghostty on Windows, Linux, macOS and the Web',
  description: 'How to run Ghostty on Windows, Linux and macOS, with install commands for each system and a browser version that works on all of them.',
  h1: 'Run Ghostty on Windows, Linux, macOS or the web',
  lead: 'Ghostty has desktop apps for macOS and Linux. The browser version runs on those and on Windows, so you can try it on almost any computer.',
  body: `
    ${table(['System', 'Desktop app', 'In the browser'], [
      ['<a href="#windows">Windows</a>', 'No official release', 'Yes'],
      ['<a href="#linux">Linux</a>', 'Yes', 'Yes'],
      ['<a href="#macos">macOS</a>', 'Yes', 'Yes'],
    ])}

    <section>
      <h2 id="web">Ghostty on the web</h2>
      <p>Ghostty Playground runs Ghostty's terminal engine in a browser tab and connects it to Bash, Git, Node.js and npm. You need a current desktop browser with JavaScript and WebAssembly enabled.</p>
      <p>It is a good fit for trying Ghostty, comparing themes and working on small projects. It cannot reach the files or programs on your computer, so use the desktop app for that. The <a href="/docs/native-differences/">browser and native comparison</a> has the details.</p>
      <p class="actions">${tryLink()}</p>
    </section>

    <section>
      <h2 id="windows">Ghostty on Windows</h2>
      <p>There is no official Windows app. You can use Ghostty in the browser without any setup, or run the Linux version through WSL.</p>
      <p><a href="/ghostty-windows/">How to run Ghostty on Windows</a></p>
    </section>

    <section>
      <h2 id="linux">Ghostty on Linux</h2>
      <p>The Linux app is built with GTK and works on Wayland and X11. Packages depend on your distribution.</p>
      <h3>Arch Linux</h3>
      ${code('sudo pacman -S ghostty')}
      <h3>Ubuntu and other distributions with Snap</h3>
      ${code('sudo snap install ghostty --classic')}
      <h3>Nix</h3>
      ${code('nix run nixpkgs#ghostty')}
      <p>Fedora, Debian and others have community packages. The <a href="https://ghostty.org/docs/install/binary" rel="noopener">official install page</a> keeps the current list, along with instructions for building from source.</p>
    </section>

    <section>
      <h2 id="macos">Ghostty on macOS</h2>
      <p>The Mac app is a native application for Apple silicon and Intel. Install it with Homebrew, or download it from <a href="https://ghostty.org/download" rel="noopener">ghostty.org</a>.</p>
      ${code('brew install --cask ghostty')}
      <p>If you are moving from another Mac terminal, see <a href="/ghostty-vs-iterm2/">Ghostty vs iTerm2</a>.</p>
    </section>

    <section>
      <h2 id="next">Set up Ghostty after installing</h2>
      <p>Ghostty works without any configuration. When you are ready to change something, the <a href="/config/">config guide</a> shows where the file lives, and the <a href="/themes/">theme gallery</a> lets you preview colours first.</p>
    </section>`,
});
