import { code, table, tryLink } from './layout.js';

const keys = (...names) => names.map(name => `<kbd>${name}</kbd>`).join(' ');

export const configPage = () => ({
  path: '/config/',
  crumb: 'Config',
  article: true,
  title: 'Ghostty Config Guide | File Location, Fonts, Keybinds',
  description: 'Find your Ghostty config file, copy a starter config, and set fonts, themes, keybinds and transparency. Test changes in a live browser terminal.',
  h1: 'Ghostty config guide',
  lead: 'Ghostty reads a plain text file made of <code>key = value</code> lines. This guide shows where it lives, what to put in it and how to fix the problems people run into most.',
  body: `
    <nav class="toc" aria-label="On this page">
      <a href="#location">File location</a>
      <a href="#starter">Starter config</a>
      <a href="#fonts">Fonts</a>
      <a href="#keybinds">Keybinds</a>
      <a href="#transparency">Transparency</a>
      <a href="#scrollback">Scrollback</a>
      <a href="#ssh">SSH errors</a>
      <a href="#check">Check and reset</a>
      <a href="#browser">Test online</a>
    </nav>

    <section>
      <h2 id="location">Where is the Ghostty config file?</h2>
      ${table(['System', 'Config file path'], [
        ['macOS and Linux', '<code>~/.config/ghostty/config</code>'],
        ['macOS only', '<code>~/Library/Application Support/com.mitchellh.ghostty/config</code>'],
      ])}
      <p>Recent releases also accept the file name <code>config.ghostty</code> in the same folders. If you set <code>XDG_CONFIG_HOME</code>, Ghostty looks in the <code>ghostty</code> folder inside it.</p>
      <p>The quickest way to open the file is ${keys('Cmd', ',')} on macOS or ${keys('Ctrl', ',')} on Linux. After saving, reload it with ${keys('Cmd', 'Shift', ',')} or ${keys('Ctrl', 'Shift', ',')}. Some settings only apply to new windows, and a few need a full restart.</p>
    </section>

    <section>
      <h2 id="starter">A starter Ghostty config</h2>
      <p>Ghostty works without a config, so you only need lines for the things you want to change. This is a comfortable starting point.</p>
      ${code(`# Text
font-family = JetBrains Mono
font-size = 14

# Colours
theme = Catppuccin Mocha

# Window
window-padding-x = 10
window-padding-y = 10

# Behaviour
cursor-style = block
copy-on-select = true
mouse-hide-while-typing = true`)}
      <p>Comments need their own line and start with <code>#</code>. You can swap the theme for any name in the <a href="/themes/">theme gallery</a>.</p>
      <h3>Split the config into several files</h3>
      <p>Use <code>config-file</code> to load another file. A question mark makes it optional, which is handy for settings that only exist on one computer.</p>
      ${code(`config-file = keybinds
config-file = ?local`)}
    </section>

    <section>
      <h2 id="fonts">Change the Ghostty font</h2>
      <p>List the fonts Ghostty can see, then copy the family name exactly.</p>
      ${code('ghostty +list-fonts')}
      ${code(`font-family = Fira Code
font-size = 14`)}
      <p>Ghostty ships with JetBrains Mono and built-in Nerd Font symbols, so prompt icons usually work without a patched font. Repeat <code>font-family</code> to add fallback fonts.</p>
      <h3>Turn off ligatures</h3>
      ${code('font-feature = -calt')}
      <h3>Make text look heavier on macOS</h3>
      ${code('font-thicken = true')}
    </section>

    <section>
      <h2 id="keybinds">Ghostty keybinds</h2>
      <p>These are the default shortcuts most people look for first.</p>
      ${table(['Action', 'macOS', 'Linux'], [
        ['New tab', keys('Cmd', 'T'), keys('Ctrl', 'Shift', 'T')],
        ['Split right', keys('Cmd', 'D'), keys('Ctrl', 'Shift', 'O')],
        ['Split down', keys('Cmd', 'Shift', 'D'), keys('Ctrl', 'Shift', 'E')],
        ['Move between splits', keys('Cmd', 'Option', 'Arrow'), keys('Ctrl', 'Alt', 'Arrow')],
        ['Zoom a split', keys('Cmd', 'Shift', 'Enter'), keys('Ctrl', 'Shift', 'Enter')],
        ['Reload config', keys('Cmd', 'Shift', ','), keys('Ctrl', 'Shift', ',')],
      ])}
      <p>Print the full list for your version with this command.</p>
      ${code('ghostty +list-keybinds --default')}
      <h3>Add your own keybinds</h3>
      <p>Each line has a trigger and an action. Add as many <code>keybind</code> lines as you need.</p>
      ${code(`keybind = ctrl+shift+r=reload_config
keybind = ctrl+a>n=new_window
keybind = ctrl+shift+e=unbind`)}
      <p>The second line is a sequence, so you press <kbd>Ctrl</kbd> <kbd>A</kbd> and then <kbd>N</kbd>. The third removes a default shortcut.</p>
      <h3>Make Shift Enter add a new line</h3>
      <p>Some command line tools expect Shift Enter to insert a line break. This sends one.</p>
      ${code('keybind = shift+enter=text:\\n')}
      <h3>Open the quick terminal with a global shortcut</h3>
      <p>The quick terminal drops down over other windows. On macOS, the global shortcut needs Accessibility permission.</p>
      ${code('keybind = global:cmd+`=toggle_quick_terminal')}
    </section>

    <section>
      <h2 id="transparency">Transparent or blurred background</h2>
      ${code(`background-opacity = 0.9
background-blur = true`)}
      <p>Opacity runs from 0 to 1. Blur works on macOS and on Linux desktops that support it, such as KDE Plasma. Restart Ghostty on macOS after changing the opacity.</p>
      <p>The browser terminal supports opacity and background images. Blur needs the desktop app.</p>
    </section>

    <section>
      <h2 id="scrollback">Increase Ghostty scrollback</h2>
      <p>The limit is measured in bytes, not lines, and applies to each terminal. The default is about 10 MB, and this example raises it to 50 MB.</p>
      ${code('scrollback-limit = 50000000')}
    </section>

    <section>
      <h2 id="ssh">Fix the xterm-ghostty error over SSH</h2>
      <p>Messages such as <code>missing or unsuitable terminal: xterm-ghostty</code> or <code>unknown terminal type</code> mean the server has no description of Ghostty. Copy it across once from your own computer.</p>
      ${code('infocmp -x xterm-ghostty | ssh YOUR-SERVER -- tic -x -')}
      <p>Ghostty 1.2 and later can handle this for you through shell integration.</p>
      ${code('shell-integration-features = ssh-env,ssh-terminfo')}
      <p>If you cannot change the server, set a widely supported terminal type for it in <code>~/.ssh/config</code>.</p>
      ${code(`Host example.com
  SetEnv TERM=xterm-256color`)}
    </section>

    <section>
      <h2 id="check">Check or reset your config</h2>
      <p>Validate the file when a setting seems to be ignored.</p>
      ${code('ghostty +validate-config')}
      <p>See every available option with its default value and documentation.</p>
      ${code('ghostty +show-config --default --docs')}
      <p>To go back to the defaults, rename your config file and reload Ghostty. Keeping the old file makes it easy to bring settings back one at a time.</p>
    </section>

    <section>
      <h2 id="browser">Test your Ghostty config online</h2>
      <p>Open the browser terminal, right-click it and choose <strong>Edit Config</strong> to paste a config, or <strong>Config Panel</strong> to change settings with visual controls. Your changes are saved in the browser.</p>
      ${table(['Setting', 'In the browser terminal'], [
        ['Themes, colours and palette', 'Supported'],
        ['Font family, size and thickness', 'Supported, using fonts on your computer'],
        ['Cursor, padding, opacity and background image', 'Supported'],
        ['Scrollback, mouse and clipboard', 'Supported'],
        ['Keybinds', 'Many actions supported, except shortcuts your browser reserves'],
        ['Blur, quick terminal and global shortcuts', 'Desktop app only'],
      ])}
      <p class="actions">${tryLink('Test a config in the browser')}</p>
      <p>For the complete list of options, see the <a href="https://ghostty.org/docs/config/reference" rel="noopener">official Ghostty config reference</a>.</p>
    </section>`,
});
