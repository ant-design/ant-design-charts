import { expect, test } from '@playwright/test';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, resolve } from 'node:path';

const site = resolve(__dirname, '../site');
const dist = resolve(__dirname, '../packages/charts/dist');
const siteRequire = createRequire(resolve(site, 'package.json'));

test('renders a chart from the CDN UMD bundle', async ({ page }) => {
  const filename = 'charts.min.js';
  test.skip(!process.env.CI && !existsSync(resolve(dist, filename)), 'Run pnpm build first');

  const {
    outputFiles: [globals],
  } = await siteRequire('esbuild').build({
    stdin: {
      resolveDir: site,
      contents: `
        import * as React from 'react';
        import * as ReactDOM from 'react-dom';
        import { createRoot } from 'react-dom/client';
        import _ from 'lodash';
        Object.assign(window, { React, ReactDOM, _, createRoot });
      `,
    },
    bundle: true,
    write: false,
    define: { 'process.env.NODE_ENV': '"production"' },
  });

  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const origin = 'http://build.test/';
  await page.route(origin, (route) => route.fulfill({ contentType: 'text/html', body: '<div id="chart"></div>' }));
  await page.route(`${origin}*.js`, (route) =>
    route.fulfill({ path: resolve(dist, basename(new URL(route.request().url()).pathname)) }),
  );
  await page.goto(origin);
  await page.addScriptTag({ content: globals.text });
  await page.addScriptTag({ url: origin + filename });
  await page.evaluate(() => {
    const data = [
      { x: 1, y: 2 },
      { x: 2, y: 3 },
    ];
    const { Charts, React, createRoot } = window as any;
    createRoot(document.getElementById('chart')).render(
      React.createElement(Charts.Line, { data, xField: 'x', yField: 'y' }),
    );
  });
  await expect(page.locator('#chart canvas')).toBeVisible();
  expect(errors).toEqual([]);
});
