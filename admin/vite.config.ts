import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { cmsConfig } from './config.ts';

export default defineConfig(({ command }) => {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const adminDirectory = fileURLToPath(new URL('./', import.meta.url));
  const basePath = process.env.SITE_BASE_PATH || '';
  const remote = command === 'build';
  const config = cmsConfig({ basePath, remote });
  return {
    root: adminDirectory,
    cacheDir: fileURLToPath(new URL('../node_modules/.vite-admin/', import.meta.url)),
    base: `${basePath}/admin/`,
    publicDir: command === 'serve' ? fileURLToPath(new URL('../public/', import.meta.url)) : false,
    plugins: [{
      name: 'cms-configuration',
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          if (request.url?.split('?')[0] === `${basePath}/admin/config.yml`) {
            response.setHeader('content-type', 'text/yaml');
            response.end(JSON.stringify(config));
            return;
          }
          const assetPath = request.url?.startsWith(`${basePath}/`) ? request.url.slice(basePath.length) : request.url;
          if (assetPath?.startsWith('/images/') || assetPath?.startsWith('/fonts/')) {
            request.url = `${basePath}/admin${assetPath}`;
          }
          next();
        });
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'config.yml',
          source: JSON.stringify(config),
        });
      },
    }],
    build: {
      outDir: fileURLToPath(new URL('../build/admin/', import.meta.url)),
      emptyOutDir: true,
    },
    server: { fs: { allow: [root] } },
  };
});
