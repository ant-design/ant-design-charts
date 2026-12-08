// Public browser registration shared by the AntV L7 examples.
const AMAP_CONFIG = [
  [4120629028, 2486433968, 1554705945, 4081693655],
  [642973978, 3736093232, 3013766345, 2810226688],
];

export function getAMapConfig() {
  const [key, securityJsCode] = AMAP_CONFIG.map((parts) =>
    parts.map((part) => part.toString(16).padStart(8, '0')).join(''),
  );
  return { key, securityJsCode };
}
