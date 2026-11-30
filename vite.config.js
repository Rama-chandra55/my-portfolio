import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';

function localApiDevPlugin() {
  return {
    name: 'local-vercel-api-dev',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      for (const [key, val] of Object.entries(env)) {
        if (!(key in process.env)) {
          process.env[key] = val;
        }
      }

      server.middlewares.use(async (req, res, next) => {
        const urlPath = (req.url || '').split('?')[0];
        if (req.method !== 'POST' || urlPath !== '/api/livekit-token') {
          return next();
        }

        try {
          const chunks = [];
          for await (const chunk of req) {
            chunks.push(chunk);
          }
          const bodyBuffer = Buffer.concat(chunks);

          const headers = new Headers();
          for (const [k, v] of Object.entries(req.headers)) {
            if (typeof v === 'string') headers.set(k, v);
            else if (Array.isArray(v)) headers.set(k, v.join(', '));
          }

          const webRequest = new Request(`http://localhost:5173${req.url}`, {
            method: 'POST',
            headers,
            body: bodyBuffer.length > 0 ? bodyBuffer : undefined,
          });

          const mod = await import('./api/livekit-token.js');
          const webResponse = await mod.POST(webRequest);

          res.statusCode = webResponse.status;
          webResponse.headers.forEach((value, key) => {
            res.setHeader(key, value);
          });
          const respBuffer = Buffer.from(await webResponse.arrayBuffer());
          res.end(respBuffer);
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err?.message || 'Internal dev API error' }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), localApiDevPlugin()],
});
