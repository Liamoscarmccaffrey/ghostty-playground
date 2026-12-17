import { code, table, tryLink } from './layout.js';

export const windowsPage = () => ({
  path: '/ghostty-windows/',
  navPath: '/platforms/',
  parents: [['Platforms', '/platforms/']],
  crumb: 'Windows',
  article: true,
  title: 'Run Ghostty on Windows | Try It in Your Browser',
  description: 'Run Ghostty on Windows in your browser with nothing to install, or set up the Linux version through WSL. See how both options work.',
  h1: 'Run Ghostty on Windows',
  lead: 'Ghostty has no official Windows app, but you can still use it on a Windows computer. The quickest way is to open it in your browser. You can also run the Linux version through WSL.',
  body: `
    <p class="actions">${tryLink('Run Ghostty in your browser')}</p>

    ${table(['', 'In the browser', 'Through WSL'], [
      ['Setup', 'None', 'Install WSL and a Linux distribution'],
      ['Commands run in', 'A sandbox inside the browser tab', 'Linux on your computer'],
      ['Your Windows files', 'Not available', 'Available under <code>/mnt/c</code>'],
      ['Best for', 'Trying Ghostty, themes and configs', 'Everyday work in Linux'],
    ])}

    <section>
      <h2 id="browser">Run Ghostty on Windows in a browser</h2>
      <ol>
        <li>Open the <a href="/terminal/">Ghostty terminal</a> in a current version of Edge, Chrome or Firefox.</li>
        <li>Wait for the prompt to appear.</li>
        <li>Click the terminal and type a command.</li>
      </ol>
      <p>You get a Bash shell with Git, Node.js and npm. Try these commands to check that everything is working.</p>
      ${code(`git --version
node --version
npm --version`)}
      <p>This is a Linux-style shell, so PowerShell and Windows programs are not available in it. Right-click the terminal to change the config, or pick a look from the <a href="/themes/">theme gallery</a>.</p>
    </section>

    <section>
      <h2 id="wsl">Run Ghostty on Windows with WSL</h2>
      <p>Windows Subsystem for Linux can open Linux desktop apps on Windows 11 and recent versions of Windows 10. Open PowerShell as an administrator and install it with this command.</p>
      ${code('wsl --install')}
      <p>Restart your computer if asked, then open Ubuntu from the Start menu. Install Ghostty and start it from there.</p>
      ${code(`sudo snap install ghostty --classic
ghostty`)}
      <p>Ghostty needs OpenGL 4.3. If the window does not open, update WSL with <code>wsl --update</code> and install the latest graphics driver for your computer.</p>
    </section>

    <section>
      <h2 id="questions">Questions about Ghostty on Windows</h2>
      <h3>Is there a Ghostty download for Windows?</h3>
      <p>No. The official downloads are for macOS and Linux. You can check <a href="https://ghostty.org/download" rel="noopener">ghostty.org</a> for new releases.</p>
      <h3>Can Ghostty run PowerShell?</h3>
      <p>The browser version runs Bash only. With WSL, you can start Windows PowerShell from the Linux shell by typing <code>powershell.exe</code>.</p>
      <h3>Which similar terminals have a Windows app?</h3>
      <p>WezTerm and Alacritty both run on Windows. See <a href="/ghostty-vs-wezterm/">Ghostty vs WezTerm</a> and <a href="/ghostty-vs-alacritty/">Ghostty vs Alacritty</a> for the differences.</p>
    </section>`,
});
