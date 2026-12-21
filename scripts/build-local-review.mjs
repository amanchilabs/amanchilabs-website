import { cp, readFile, rm, writeFile } from 'node:fs/promises';

await rm('dist-review', { recursive: true, force: true });
await cp('dist', 'dist-review', { recursive: true });
await cp('docs/legal-review/apps', 'dist-review/apps', { recursive: true });

// Activate clickable draft legal links ONLY in dist-review/ for local owner review.
const ctLinks = `<li><strong>Proposed legal documents (local review drafts &mdash; not yet published):</strong> <a href="/apps/campingtally/privacy/">Privacy Policy</a> &middot; <a href="/apps/campingtally/terms/">Terms of Use</a> &middot; <a href="/apps/campingtally/ai-data/">AI and Data Use</a> &middot; <a href="/apps/campingtally/accessibility/">Accessibility</a> &middot; <a href="/apps/campingtally/disclaimer/">Outdoor Safety &amp; Expense Disclaimer</a> &middot; <a href="/apps/campingtally/community/">Community Guidelines</a></li>`;

const llcLinks = `<li><strong>Proposed legal documents (local review drafts &mdash; not yet published):</strong> <a href="/apps/llc-tax/privacy/">Privacy Policy</a> &middot; <a href="/apps/llc-tax/terms/">Terms of Use</a> &middot; <a href="/apps/llc-tax/ai-data/">AI and Data Use</a> &middot; <a href="/apps/llc-tax/accessibility/">Accessibility</a> &middot; <a href="/apps/llc-tax/disclaimer/">Tax &amp; Bookkeeping Disclaimer</a></li>`;

for (const [file, replacement] of [
  ['dist-review/apps/campingtally/index.html', ctLinks],
  ['dist-review/apps/llc-tax/index.html', llcLinks],
]) {
  const html = await readFile(file, 'utf8');
  const updated = html.replace(/<!-- LEGAL_REVIEW_LINKS_PLACEHOLDER -->/, replacement);
  if (updated === html) {
    throw new Error(`Missing placeholder in ${file}`);
  }
  await writeFile(file, updated, 'utf8');
}

console.log('Built local owner-review bundle in dist-review/');
