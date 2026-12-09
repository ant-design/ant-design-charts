import { expect, test } from '@playwright/test';

const ordinal = '/options/plots/scale/ordinal/';

test('deep links reveal their active chapter and keep tables inside the document', async ({ page }) => {
  await page.goto(ordinal);
  await page.reload();
  const active = page.locator('.chapter-sidebar a[aria-current="page"]');
  await expect(active).toHaveText('ordinal');
  await expect(active).toBeInViewport();
  const table = page.locator('.docs-table').first();
  await expect.poll(() => table.evaluate((wrapper) => wrapper.clientWidth === wrapper.firstElementChild?.clientWidth)).toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.chapter-current')).toHaveText('ordinal');
  await page.locator('[data-chapters] > summary').click();
  await expect(active).toBeInViewport();
});

test('wide view keeps the chart and live editor together, resizes the canvas, and closes with Escape', async ({ page }, info) => {
  await page.goto(ordinal);
  const wide = page.locator('[data-demo-wide]').first();
  const canvas = page.locator('[data-demo-mount] canvas').first();
  await wide.scrollIntoViewIfNeeded();
  await expect(canvas).toBeVisible();
  const initial = (await canvas.boundingBox())!;
  await wide.click();
  const dialog = page.locator('[data-demo-dialog]');
  const editor = dialog.locator('.cm-content');
  const preview = dialog.locator('[data-demo-mount]');
  await expect(editor).toBeInViewport();
  await expect(canvas).toBeInViewport();
  await expect.poll(async () => (await canvas.boundingBox())!.height).toBeGreaterThan(initial.height + 20);
  await expect.poll(async () => Math.abs((await canvas.boundingBox())!.width - (await preview.boundingBox())!.width)).toBeLessThan(2);

  await editor.press('ControlOrMeta+End');
  await page.keyboard.insertText("\ndocument.getElementById('container').dataset.edited = 'yes';");
  await expect(preview).toHaveAttribute('data-edited', 'yes');
  await expect.poll(() => canvas.evaluate((element: HTMLCanvasElement) => {
    const context = element.getContext('2d');
    return context?.getImageData(0, 0, element.width, element.height).data.some((value, index) => index % 4 === 3 && value > 0);
  })).toBe(true);

  await page.screenshot({ path: info.outputPath('wide-desktop.png') });
  await editor.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(wide).toBeFocused();
  await expect.poll(async () => (await canvas.boundingBox())!.width).toBeCloseTo(initial.width, 0);

  await page.setViewportSize({ width: 390, height: 844 });
  await wide.click();
  await expect(canvas).toBeInViewport();
  await expect(editor).toBeInViewport();
  await expect(editor).toContainText('dataset.edited');
  await expect.poll(async () => {
    const chart = (await canvas.boundingBox())!;
    const pane = (await preview.boundingBox())!;
    return Math.max(Math.abs(chart.width - pane.width), Math.abs(chart.height - pane.height));
  }).toBeLessThan(2);
  // The canvas resizes before the marks finish animating into the new layout.
  await expect.poll(() => canvas.evaluate((element: HTMLCanvasElement) => {
    const context = element.getContext('2d');
    const { width, height } = element;
    const pixels = context?.getImageData(width * 0.75, height * 0.55, width * 0.25, height * 0.3).data;
    return pixels?.some((red, i) => i % 4 === 0 && red === 197 && pixels[i + 1] === 100 && pixels[i + 2] === 190);
  })).toBe(true);
  await page.screenshot({ path: info.outputPath('wide-mobile.png') });
  await dialog.getByRole('button', { name: '退出宽屏' }).click();
  await expect(dialog).not.toBeVisible();
});

test('a hovered chart tooltip does not expand the scrollable preview area', async ({ page }) => {
  await page.goto(ordinal);
  const stage = page.locator('.demo-stage').first();
  const canvas = stage.locator('canvas');
  await stage.scrollIntoViewIfNeeded();
  await expect(canvas).toBeVisible();
  const box = (await canvas.boundingBox())!;
  const measure = () => stage.evaluate((element) => [element.scrollWidth - element.clientWidth, element.scrollHeight - element.clientHeight]);
  const before = await measure();

  const tooltip = stage.locator('.g2-tooltip:visible').first();
  for (const x of [0.88, 0.7, 0.5, 0.3, 0.12]) {
    if (await tooltip.isVisible()) break;
    await page.mouse.move(box.x + box.width * x, box.y + box.height * 0.78);
  }
  await expect(tooltip).toBeVisible();
  expect(await measure()).toEqual(before);
});

test('the searchable examples index links to editable documentation examples', async ({ page }) => {
  await page.goto('/examples/');
  await expect(page).toHaveURL(/\/examples\/all\/$/);
  await expect(page.getByRole('heading', { name: '全部示例' })).toBeVisible();
  expect(await page.locator('.gallery-card').count()).toBeGreaterThan(200);
  await page.getByRole('button', { name: '文档示例' }).click();
  await page.locator('[data-gallery-search]').fill('框选散点');
  await page.getByRole('link', { name: /框选散点/ }).click();
  await expect(page).toHaveURL(/brush-highlight\/#example-brush-highlight-basic$/);
  await page.locator('#example-brush-highlight-basic [data-demo-toggle]').click();
  await expect(page.locator('#example-brush-highlight-basic .cm-content')).toBeVisible();
});

test('search has a stable height before, during, and after showing results', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-search-toggle]').click();
  const dialog = page.locator('[data-search]');
  const height = (await dialog.boundingBox())!.height;
  const input = dialog.getByRole('searchbox');
  await input.fill('ordinal');
  await expect(dialog.getByRole('link', { name: /ordinal/ }).first()).toBeVisible();
  expect((await dialog.boundingBox())!.height).toBe(height);
  await input.fill('no-match-here');
  await expect(dialog.getByRole('link')).toHaveCount(0);
  expect((await dialog.boundingBox())!.height).toBe(height);
});
