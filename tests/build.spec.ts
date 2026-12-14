import { expect, test } from '@playwright/test';
import { existsSync } from 'node:fs';
import { access } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const root = resolve(__dirname, '..');
const siteRequire = createRequire(resolve(root, 'site/package.json'));
const packages = [
  ['charts', 'Line', 'Charts'],
  ['plots', 'Line', 'Plots'],
  ['graphs', 'MindMap', 'Graphs'],
  ['maps', 'DotMap'],
  ['util', 'measureTextWidth', 'ChartsUtils'],
];

test('loads the published package entrypoints', async ({ page }) => {
  test.skip(
    !process.env.CI && !existsSync(resolve(root, 'packages/charts/dist/charts.min.js')),
    'Run pnpm build first',
  );

  const scripts: [string, string, string][] = [];
  for (const [name, symbol, global] of packages) {
    const dir = resolve(root, 'packages', name);
    const meta = require(resolve(dir, 'package.json'));
    expect(require(resolve(dir, meta.main))[symbol], `${meta.name} CommonJS entry`).toBeTruthy();
    await access(resolve(dir, meta.module));
    await access(resolve(dir, meta.types));
    if (global) scripts.push([`/packages/${name}/${meta.unpkg}`, symbol, global]);
  }

  const { outputFiles } = await siteRequire('esbuild').build({
    stdin: {
      resolveDir: resolve(root, 'site'),
      contents: `
        import * as React from 'react';
        import * as ReactDOM from 'react-dom';
        import { createRoot } from 'react-dom/client';
        import _ from 'lodash';
        import { DotMap, Line, MindMap } from '@ant-design/charts';
        Object.assign(window, { React, ReactDOM, _, createRoot, esm: { DotMap, Line, MindMap } });
      `,
    },
    bundle: true,
    write: false,
    define: { 'process.env.NODE_ENV': '"production"' },
  });

  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const origin = 'http://build.test';
  await page.route(`${origin}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === '/') return route.fulfill({ contentType: 'text/html', body: '<div id="chart"></div>' });
    if (pathname === '/fixture.js') {
      return route.fulfill({ contentType: 'text/javascript', body: outputFiles[0].text });
    }
    if (/^\/packages\/(charts|plots|graphs|util)\/dist\/[\w.-]+\.js$/.test(pathname)) {
      return route.fulfill({ path: resolve(root, pathname.slice(1)) });
    }
    return route.abort();
  });

  await page.goto(origin);
  await page.addScriptTag({ url: `${origin}/fixture.js` });
  expect(await page.evaluate(() => Object.values(window['esm']).every(Boolean)), 'ESM entry').toBe(true);
  for (const [path, symbol, global] of scripts) {
    await page.addScriptTag({ url: origin + path });
    expect(await page.evaluate(([name, key]) => Boolean(window[name]?.[key]), [global, symbol]), path).toBe(true);
  }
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
