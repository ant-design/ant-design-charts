import { defineConfig } from 'vite';

export default defineConfig({
  root: './examples/',
  server: {
    port: 3001,
    open: '/',
  },
});
