import type { GaodeInstance } from '@antv/l7';
import type { AMapBasemap, ManagedBasemap } from '../../types';
import { getAMapConfig } from './amap-config';

interface AMapSdk {
  Map: new (container: HTMLElement, options: AMap.MapOptions) => GaodeInstance & { destroy(): void };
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
let request: { key: string; sdk: Promise<AMapSdk> } | undefined;
let nextCallbackId = 0;

function loadAMap(token?: string): Promise<AMapSdk> {
  const browser = window as AMapWindow;
  if (request) {
    if (token !== undefined && token !== request.key) {
      return Promise.reject(new Error('The AMap JavaScript API already uses a different key on this page.'));
    }
    return request.sdk;
  }
  if (browser.AMap?.Map) return Promise.resolve(browser.AMap);

  const { key, securityJsCode } = token === undefined ? getAMapConfig() : { key: token, securityJsCode: undefined };
  const sdkUrl = `https://webapi.amap.com/maps?v=2.0&key=${encodeURIComponent(key)}`;
  const demoSecurityConfig = securityJsCode && !browser._AMapSecurityConfig ? { securityJsCode } : undefined;
  if (demoSecurityConfig) browser._AMapSecurityConfig = demoSecurityConfig;

  const sdk = new Promise<AMapSdk>((resolve, reject) => {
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
    if (demoSecurityConfig && browser._AMapSecurityConfig === demoSecurityConfig) delete browser._AMapSecurityConfig;
    throw error;
  });
  request = { key, sdk };
  return sdk;
}

export const defaultBasemap = {
  async create(container: HTMLElement, config: AMapBasemap = { type: 'amap' }): Promise<ManagedBasemap> {
    const { type: _type, token, center = [120.1551, 30.2741], zoom = 12, viewMode = '3D', ...options } = config;
    const { Map } = await loadAMap(token);
    const instance = new Map(container, { ...options, center, zoom, viewMode });
    return { instance, destroy: () => instance.destroy() };
  },
};
