import { javascript } from '@codemirror/lang-javascript';
import { basicSetup, EditorView } from 'codemirror';
import { runPreview, showDemoError } from '/demo-preview.js';

export function mountEditor(panel, mount, pre, original, run) {
  let revision = 0;
  let pending;
  async function runCode() {
    clearTimeout(pending);
    const current = ++revision;
    const source = view.state.doc.toString();
    run.disabled = true;
    showDemoError(mount);
    try {
      const [{ compileDemo }, { default: libraries }] = await Promise.all([
        import('/assets/demo-compiler.js'),
        import('/assets/demo-modules.js'),
      ]);
      if (current !== revision) return;
      const evaluate = new Function('require', 'exports', 'module', 'document', compileDemo(source));
      await runPreview(mount, (session) => session.execute(libraries, evaluate, panel.hasAttribute('data-demo-component')));
    } catch (error) {
      if (current === revision) showDemoError(mount, error);
    } finally {
      if (current === revision) run.disabled = false;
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
      EditorView.updateListener.of((update) => {
        if (!update.docChanged) return;
        revision++;
        run.disabled = false;
        clearTimeout(pending);
        pending = setTimeout(runCode, 450);
      }),
      EditorView.domEventHandlers({
        keydown(event) {
          if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            runCode();
            return true;
          }
          return false;
        },
      }),
    ],
  });
  pre.hidden = true;
  return { readSource: () => view.state.doc.toString(), runCode };
}
