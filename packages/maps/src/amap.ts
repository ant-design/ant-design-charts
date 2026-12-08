import type { GaodeInstance } from '@antv/l7';
import type { ExternalBasemap } from './types';
import { getAMapConfig } from './utils/amap-config';

interface AMapSdk {
  Map: new (
    container: HTMLElement,
    options: { center: [number, number]; zoom: number; viewMode: '3D' },
  ) => GaodeInstance & { destroy(): void };
}

type AMapWindow = Window & {
  AMap?: AMapSdk;
  _AMapSecurityConfig?: { securityJsCode?: string; serviceHost?: string };
  define?: { amd?: unknown };
  require?: (modules: string[], onLoad: (sdk: AMapSdk) => void, onError: () => void) => void;
};

const DOWNLOAD_ERROR = 'Could not download the AMap JavaScript API from webapi.amap.com.';
const INITIALIZATION_ERROR =
  'The AMap JavaScript API failed to initialize. Check the browser key and authorized domains.';
let request: Promise<AMapSdk> | undefined;
let nextCallbackId = 0;

function loadAMap(): Promise<AMapSdk> {
  const browser = window as AMapWindow;
  if (request) return request;
  if (browser.AMap?.Map) return Promise.resolve(browser.AMap);

  const { key, securityJsCode } = getAMapConfig();
  const sdkUrl = `https://webapi.amap.com/maps?v=2.0&key=${key}`;
  browser._AMapSecurityConfig ??= { securityJsCode };
  request = new Promise<AMapSdk>((resolve, reject) => {
    let script: HTMLScriptElement | undefined;
    let callback: string | undefined;
    const fail = (message: string) => {
      cleanup();
      reject(new Error(message));
    };
    const timeout = setTimeout(() => fail('Timed out waiting for the AMap JavaScript API to initialize.'), 30000);
    const cleanup = () => {
      clearTimeout(timeout);
      if (callback) delete browser[callback];
      script?.remove();
    };
    const loaded = (sdk: AMapSdk | undefined) => {
      if (!sdk?.Map) {
        fail(INITIALIZATION_ERROR);
        return;
      }
      cleanup();
      resolve(sdk);
    };

    // AMap registers as an AMD module when an editor such as Monaco provides define.amd.
    if (browser.define?.amd && typeof browser.require === 'function') {
      try {
        browser.require([sdkUrl], loaded, () => fail(DOWNLOAD_ERROR));
      } catch {
        fail(INITIALIZATION_ERROR);
      }
      return;
    }

    callback = `__antDesignChartsAMapReady_${nextCallbackId++}`;
    script = document.createElement('script');
    script.async = true;
    script.src = `${sdkUrl}&callback=${callback}`;
    script.onerror = () => fail(DOWNLOAD_ERROR);
    browser[callback] = (error?: unknown) => loaded(error ? undefined : browser.AMap);
    document.head.appendChild(script);
  }).catch((error: Error) => {
    request = undefined;
    throw error;
  });
  return request;
}

export const defaultBasemap: ExternalBasemap = {
  async create(container) {
    const { Map } = await loadAMap();
    const instance = new Map(container, { center: [120.1551, 30.2741], zoom: 12, viewMode: '3D' });
    return { instance, destroy: () => instance.destroy() };
  },
};
