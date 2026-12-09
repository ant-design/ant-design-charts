const previews = new WeakMap();
let nextScope = 0;

function report(mount, error) {
  const output = mount.nextElementSibling;
  output.textContent = error ? (error.message ?? String(error)) : '';
  output.hidden = !error;
}

function createSession(mount) {
  const roots = new Set();
  const styles = new Set();
  const scope = `chart-demo-${++nextScope}`;
  mount.classList.add(scope);
  const query = {
    getElementById: (id) => id === 'container' ? mount : mount.querySelector(`#${CSS.escape(id)}`),
    getElementsByClassName: mount.getElementsByClassName.bind(mount),
    querySelector: (selector) => selector === '#container' ? mount : mount.querySelector(selector),
    querySelectorAll: mount.querySelectorAll.bind(mount),
  };
  const scopedDocument = new Proxy(document, {
    get(target, key) {
      if (Object.hasOwn(query, key)) return query[key];
      const value = Reflect.get(target, key, target);
      return typeof value === 'function' ? value.bind(target) : value;
    },
  });
  const insertCss = (css) => {
    const style = document.createElement('style');
    style.textContent = `@scope (.${scope}) { ${css} }`;
    mount.before(style);
    styles.add(style);
    return style;
  };
  insertCss.insertCss = insertCss;

  return {
    execute(libraries, evaluate, component = false) {
      const require = (name) => {
        if (name === 'insert-css') return insertCss;
        if (!Object.hasOwn(libraries, name)) throw new Error(`Module unavailable: ${name}`);
        const library = libraries[name];
        if (name !== 'react-dom/client' && name !== 'react-dom') return library;
        return {
          ...library,
          createRoot(element, options) {
            const client = libraries['react-dom/client'] ?? library;
            const root = client.createRoot(element, {
              onUncaughtError: (error) => report(mount, error),
              onCaughtError: (error) => report(mount, error),
              ...options,
            });
            roots.add(root);
            return root;
          },
        };
      };
      const module = { exports: {} };
      evaluate(require, module.exports, module, scopedDocument);
      if (component) {
        const { createElement } = require('react');
        const { createRoot } = require('react-dom/client');
        createRoot(mount).render(createElement(module.exports.default));
      }
    },
    dispose() {
      for (const root of roots) root.unmount();
      for (const style of styles) style.remove();
      mount.replaceChildren();
      mount.classList.remove(scope);
    },
  };
}

function previewState(mount) {
  if (!previews.has(mount)) previews.set(mount, { revision: 0 });
  return previews.get(mount);
}

async function render(mount, edited) {
  observer.unobserve(mount);
  const state = previewState(mount);
  if (edited !== undefined) state.edited = edited || undefined;
  if (mount.closest('[hidden]')) return;
  const revision = ++state.revision;
  report(mount);
  try {
    const run = state.edited ?? (await import(mount.dataset.demoModule)).default;
    if (revision !== state.revision) return;
    state.session?.dispose();
    state.session = createSession(mount);
    run(state.session);
  } catch (error) {
    if (revision === state.revision) report(mount, error);
  }
}

const observer = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting && !target.closest('[hidden]')) render(target);
  }
}, { rootMargin: '120px' });

export function observePreview(mount) {
  observer.observe(mount);
}

export function disposePreview(mount) {
  observer.unobserve(mount);
  const state = previewState(mount);
  state.revision++;
  state.session?.dispose();
  state.session = undefined;
}

export function showDemoError(mount, error) {
  report(mount, error);
}

export function runPreview(mount, edited) {
  return render(mount, edited);
}
