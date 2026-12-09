import { stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import type { SiteContext } from './types.ts';

export async function checkLinks(context: SiteContext, files: Map<string, string>, publicDir: string) {
  const origin = context.url?.origin ?? 'https://preview.invalid';
  const issues = new Set<string>();
  const siteIssues = new Set<string>();
  const publicFiles = new Map<string, boolean>();
  for (const [file, html] of files) {
    if (!file.endsWith('.html')) continue;
    const route = context.base + file.replace(/index\.html$/, '');
    const proseStart = html.indexOf('<article class="prose">');
    const proseEnd = html.indexOf('</article>', proseStart);
    for (const match of html.matchAll(/(?:\s(?:href|src)|property="og:image" content)="([^"]*)"/g)) {
      const report = match.index > proseStart && match.index < proseEnd ? issues : siteIssues;
      const href = match[1].replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
      const target = new URL(href, origin + route);
      if (!['https:', 'http:', 'mailto:', 'tel:'].includes(target.protocol)) {
        report.add(`${route} → ${href} (unsupported URL scheme)`);
        continue;
      }
      if (target.origin !== origin) continue;
      if (!target.pathname.startsWith(context.base)) {
        if (!/^(?:https?:)?\/\//i.test(href)) report.add(`${route} → ${href} (outside site base)`);
        continue;
      }
      const path = decodeURIComponent(target.pathname.slice(context.base.length));
      const output = path.endsWith('/') || !path ? path + 'index.html' : path;
      const destination = files.get(output) ?? files.get(output + '/index.html');
      if (destination !== undefined) {
        if (target.hash && !destination.includes(` id="${decodeURIComponent(target.hash.slice(1))}"`)) {
          report.add(`${route} → ${href} (missing anchor)`);
        }
        continue;
      }
      if (!publicFiles.has(output)) {
        const candidate = resolve(publicDir, output);
        const exists = candidate.startsWith(publicDir + sep) && await stat(candidate).then((item) => item.isFile(), () => false);
        publicFiles.set(output, exists);
      }
      if (!publicFiles.get(output)) report.add(`${route} → ${href} (missing file)`);
    }
  }
  if (siteIssues.size) throw new Error(`Broken site links:\n${[...siteIssues].join('\n')}`);
  return [...issues];
}
