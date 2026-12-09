import ts from 'typescript';

export function compileDemo(source: string) {
  const { outputText, diagnostics } = ts.transpileModule(source, {
    fileName: 'demo.tsx',
    reportDiagnostics: true,
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  const errors = diagnostics?.filter(({ category }) => category === ts.DiagnosticCategory.Error) ?? [];
  if (errors.length) {
    throw new Error(errors.map(({ file, start, messageText }) => {
      const position = file?.getLineAndCharacterOfPosition(start ?? 0);
      const message = ts.flattenDiagnosticMessageText(messageText, '\n');
      return position ? `${position.line + 1}:${position.character + 1} ${message}` : message;
    }).join('\n'));
  }
  return outputText;
}

export function demoImports(code: string, namedModule: string) {
  const source = ts.createSourceFile('demo.js', code, ts.ScriptTarget.ESNext, true);
  const imports = new Set<string>();
  const bindings = new Map<string, ts.Identifier>();
  let useNamespace = false;

  const collectImports = (node: ts.Node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'require') {
      const argument = node.arguments[0];
      if (argument && ts.isStringLiteral(argument)) {
        imports.add(argument.text);
        if (argument.text === namedModule) {
          const declaration = node.parent;
          if (ts.isVariableDeclaration(declaration) && ts.isIdentifier(declaration.name)) {
            bindings.set(declaration.name.text, declaration.name);
          } else {
            useNamespace = true;
          }
        }
      }
    }
    ts.forEachChild(node, collectImports);
  };
  collectImports(source);

  // Named imports compile to property reads on a require binding. Keep the full module for other access patterns.
  const namedExports = new Set<string>();
  const collectExports = (node: ts.Node) => {
    if (useNamespace) return;
    if (ts.isIdentifier(node) && bindings.has(node.text) && bindings.get(node.text) !== node) {
      const access = node.parent;
      if (ts.isPropertyAccessExpression(access) && access.expression === node) {
        namedExports.add(access.name.text);
      } else {
        useNamespace = true;
      }
    }
    ts.forEachChild(node, collectExports);
  };
  if (bindings.size) collectExports(source);

  return { imports, namedExports: useNamespace ? [] : [...namedExports] };
}
