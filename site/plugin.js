import { buildSite } from './build.js';

export function sitePages() {
  let root = process.cwd();
  let files = null;

  return {
    name: 'site-pages',

    configResolved(config) {
      root = config.root;
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const [path, query] = (req.url ?? '/').split('?');
        files ??= buildSite(root);

        const isPage = path === '/terminal' || files.has(`${path.slice(1)}/index.html`);
        if (path !== '/' && !path.endsWith('/') && isPage) {
          res.statusCode = 302;
          res.setHeader('Location', `${path}/${query ? `?${query}` : ''}`);
          res.end();
          return;
        }

        const name = path.slice(1) + (path.endsWith('/') ? 'index.html' : '');
        const body = files.get(name);
        if (body === undefined) {
          next();
          return;
        }
        res.setHeader('Content-Type', name.endsWith('.xml') ? 'application/xml' : 'text/html');
        res.end(body);
      });
    },

    generateBundle() {
      for (const [fileName, source] of buildSite(root)) {
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
  };
}
