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

export function demoImports(code: string) {
  const source = ts.createSourceFile('demo.js', code, ts.ScriptTarget.ESNext);
  const imports = new Set<string>();
  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'require') {
      const argument = node.arguments[0];
      if (argument && ts.isStringLiteral(argument)) imports.add(argument.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return imports;
}
