import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const testFiles = '**/*{.,-}{test,spec}.[jt]s?(x)';

export default defineConfig({
  resolve: {
    alias: {
      '@ant-design/charts-util': fileURLToPath(new URL('./packages/util/src', import.meta.url)),
    },
  },
  test: {
    testTimeout: 30_000,
    projects: [
      {
        extends: true,
        test: {
          name: 'dom',
          include: [`packages/{plots,util}/tests/${testFiles}`],
          environment: 'jsdom',
          setupFiles: ['./config/vitest.setup.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'node',
          include: [`packages/{charts,graphs,maps}/tests/${testFiles}`],
        },
      },
    ],
  },
});
