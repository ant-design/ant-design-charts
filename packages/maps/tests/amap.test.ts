/** @vitest-environment jsdom */

import { afterEach, beforeEach, expect, test, vi } from 'vitest';

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  delete window['AMap'];
  delete window['_AMapSecurityConfig'];
  delete window['define'];
  delete window['require'];
});

test('waits for the AMap ready callback and retries failed initialization', async () => {
  const { defaultBasemap } = await import('../src/core/basemaps/amap');
  const container = document.createElement('div');
  const scripts = () =>
    document.head.querySelectorAll<HTMLScriptElement>('script[src^="https://webapi.amap.com/maps"]');
  const callbackName = () => new URL(scripts()[0].src).searchParams.get('callback');

  const failedDownload = defaultBasemap.create(container);
  scripts()[0].dispatchEvent(new Event('error'));
  await expect(failedDownload).rejects.toThrow('Could not download the AMap JavaScript API from webapi.amap.com.');
  expect(scripts()).toHaveLength(0);

  const failedInit = defaultBasemap.create(container);
  const failedCallback = callbackName();
  window[failedCallback]('INVALID_USER_DOMAIN');
  await expect(failedInit).rejects.toThrow('The AMap JavaScript API failed to initialize.');
  expect(scripts()).toHaveLength(0);
  expect(window[failedCallback]).toBeUndefined();

  const first = defaultBasemap.create(container);
  const ready = callbackName();
  scripts()[0].dispatchEvent(new Event('load'));
  const destroy = vi.fn();
  const Map = vi.fn(function (container: HTMLElement) {
    return { container, destroy };
  });
  Object.assign(window, { AMap: { Map } });
  const second = defaultBasemap.create(container);
  await Promise.resolve();
  expect(scripts()).toHaveLength(1);
  expect(Map).not.toHaveBeenCalled();
  window[ready]();

  const basemaps = await Promise.all([first, second]);
  expect(window[ready]).toBeUndefined();
  expect(Map).toHaveBeenCalledTimes(2);
  expect(Map).toHaveBeenNthCalledWith(1, container, { center: [120.1551, 30.2741], zoom: 12, viewMode: '3D' });
  for (const basemap of basemaps) basemap.destroy();
  expect(destroy).toHaveBeenCalledTimes(2);
});

test('uses the AMD export when Monaco defines an AMD loader', async () => {
  const { defaultBasemap } = await import('../src/core/basemaps/amap');
  const container = document.createElement('div');
  const destroy = vi.fn();
  const Map = vi.fn(function (container: HTMLElement) {
    return { container, destroy };
  });
  const define = Object.assign(vi.fn(), { amd: {} });
  const requireModule = vi.fn((_modules, ready) => ready({ Map }));
  Object.assign(window, { define, require: requireModule });

  const basemap = await defaultBasemap.create(container);
  expect(Map.mock.calls[0][0]).toBe(container);
  const [moduleUrl] = requireModule.mock.calls[0][0];
  expect(new URL(moduleUrl).origin).toBe('https://webapi.amap.com');
  expect(new URL(moduleUrl).searchParams.has('callback')).toBe(false);
  expect(window['define']).toBe(define);
  expect(window['require']).toBe(requireModule);
  expect(window['AMap']).toBeUndefined();
  expect(document.head.querySelector('script[src^="https://webapi.amap.com/maps"]')).toBeNull();

  basemap.destroy();
  expect(destroy).toHaveBeenCalledTimes(1);
});

test('loads the supplied key and forwards native AMap options without injecting demo security configuration', async () => {
  const { defaultBasemap } = await import('../src/core/basemaps/amap');
  const container = document.createElement('div');
  const demo = defaultBasemap.create(container);
  document.head.querySelector('script[src^="https://webapi.amap.com/maps"]').dispatchEvent(new Event('error'));
  await expect(demo).rejects.toThrow('Could not download');

  const custom = defaultBasemap.create(container, {
    type: 'amap',
    token: 'custom-key',
    center: [116.4, 39.9],
    zoom: 10,
    pitch: 30,
    mapStyle: 'amap://styles/dark',
    dragEnable: false,
  });
  const script = document.head.querySelector<HTMLScriptElement>('script[src^="https://webapi.amap.com/maps"]');
  const params = new URL(script.src).searchParams;
  expect(params.get('key')).toBe('custom-key');
  expect(window['_AMapSecurityConfig']).toBeUndefined();
  await expect(defaultBasemap.create(container, { type: 'amap', token: 'another-key' })).rejects.toThrow(
    'already uses a different key',
  );

  const destroy = vi.fn();
  const Map = vi.fn(function () {
    return { destroy };
  });
  Object.assign(window, { AMap: { Map } });
  window[params.get('callback')]();
  (await custom).destroy();
  expect(Map).toHaveBeenCalledWith(container, {
    center: [116.4, 39.9],
    zoom: 10,
    viewMode: '3D',
    pitch: 30,
    mapStyle: 'amap://styles/dark',
    dragEnable: false,
  });
  expect(destroy).toHaveBeenCalledOnce();
});
