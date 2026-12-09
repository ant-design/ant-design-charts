import { javascript } from '@codemirror/lang-javascript';
import { basicSetup, EditorView } from 'codemirror';
import { runPreview, showDemoError } from '/demo-preview.js';

export function mountEditor(panel, mount, pre, original) {
  const run = panel.querySelector('[data-demo-run]');
  const reset = panel.querySelector('[data-demo-reset]');
  let revision = 0;

  async function runCode() {
    const request = ++revision;
    const source = view.state.doc.toString();
    run.disabled = true;
    showDemoError(mount);
    try {
      const [{ compileDemo }, { default: libraries }] = await Promise.all([
        import('/assets/demo-compiler.js'),
        import('/assets/demo-modules.js'),
      ]);
      // Only editor content submitted through Run is evaluated.
      const evaluate = new Function('require', 'exports', 'module', 'document', compileDemo(source));
      if (request === revision) await runPreview(mount, (session) => session.execute(libraries, evaluate, panel.hasAttribute('data-demo-component')));
    } catch (error) {
      if (request === revision) showDemoError(mount, error);
    } finally {
      if (request === revision) run.disabled = false;
    }
  }

  const view = new EditorView({
    doc: original,
    parent: panel,
    extensions: [
      basicSetup,
      EditorView.lineWrapping,
      javascript({ jsx: true, typescript: true }),
      EditorView.contentAttributes.of({ 'aria-label': panel.dataset.editorLabel }),
      EditorView.domEventHandlers({
        keydown(event) {
          if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            if (!run.disabled) runCode();
            return true;
          }
          return false;
        },
      }),
    ],
  });
  pre.hidden = true;
  run.hidden = false;
  reset.hidden = false;
  run.addEventListener('click', runCode);
  reset.addEventListener('click', () => {
    revision++;
    run.disabled = false;
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: original },
      selection: { anchor: 0 },
      scrollIntoView: true,
    });
    runPreview(mount, null);
  });

  return view;
}
