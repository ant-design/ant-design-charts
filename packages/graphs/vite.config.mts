import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  root: './tests',
  server: {
    port: 8084,
    open: '/',
  },
  plugins: [{ name: 'isolation' }],
  resolve: {
    alias: {
      '@ant-design/graphs': fileURLToPath(new URL('./src/index.ts', import.meta.url)),
    },
  },
});
