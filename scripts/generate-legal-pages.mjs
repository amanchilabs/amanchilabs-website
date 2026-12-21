import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const STAGING = '/Volumes/T7/GoogleDrive/amanchilabs/Disclaimer';

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInline(text) {
  // Handle markdown links [label](url), bold **text**, and bare https:// URLs
  let out = '';
  let i = 0;
  const linkRe = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  for (const m of text.matchAll(linkRe)) {
    out += formatPlain(text.slice(lastIndex, m.index));
    const label = formatPlain(m[1]);
    const href = escapeHtml(m[2]);
    out += `<a href="${href}">${label}</a>`;
    lastIndex = m.index + m[0].length;
  }
  out += formatPlain(text.slice(lastIndex));
  return out;
}

function formatPlain(text) {
  let escaped = escapeHtml(text);
  // Bold **...**
  escaped = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return escaped;
}

function markdownToHtml(md) {
  const lines = md
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter(line => !/^Review draft\b/i.test(line.trim()));
  let title = '';
  const bodyBlocks = [];
  let currentSection = null;
  let listItems = [];

  const flushList = () => {
    if (listItems.length > 0) {
      const html = `<ul>\n${listItems.map(item => `  <li>${renderInline(item)}</li>`).join('\n')}\n</ul>`;
      if (currentSection) currentSection.blocks.push(html);
      else bodyBlocks.push(html);
      listItems = [];
    }
  };

  for (let idx = 0; idx < lines.length; idx++) {
    const raw = lines[idx];
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushList();
      continue;
    }
    if (line.startsWith('# ') && !title) {
      title = line.slice(2).trim();
      continue;
    }
    if (line.startsWith('## ')) {
      flushList();
      if (currentSection) bodyBlocks.push(currentSection);
      currentSection = { heading: line.slice(3).trim(), blocks: [] };
      continue;
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      listItems.push(line.slice(2).trim());
      continue;
    }
    flushList();
    // Handle hard line breaks (two trailing spaces) inside consecutive non-blank lines
    const paraLines = [line.trim()];
    while (
      idx + 1 < lines.length &&
      lines[idx + 1].trim() !== '' &&
      !lines[idx + 1].startsWith('#') &&
      !lines[idx + 1].startsWith('- ') &&
      !lines[idx + 1].startsWith('* ')
    ) {
      idx++;
      paraLines.push(lines[idx].trim());
    }
    const paraHtml = `<p>${paraLines.map(renderInline).join('<br>\n')}</p>`;
    if (currentSection) currentSection.blocks.push(paraHtml);
    else bodyBlocks.push(paraHtml);
  }
  flushList();
  if (currentSection) bodyBlocks.push(currentSection);

  let secNum = 0;
  const renderedBody = bodyBlocks
    .map(item => {
      if (typeof item === 'string') return `    ${item}`;
      secNum += 1;
      const sid = `s${secNum}`;
      return `    <section id="${sid}" aria-labelledby="${sid}-h">\n      <h2 id="${sid}-h">${renderInline(item.heading)}</h2>\n${item.blocks.map(b => `      ${b}`).join('\n')}\n    </section>`;
    })
    .join('\n');

  return { title, renderedBody };
}

function wrapPage({
  bodyClass,
  pageTitle,
  description,
  canonical,
  noindex,
  iconSrc,
  productName,
  productHref,
  draftBanner,
  h1,
  renderedBody,
  crossLinks,
  subnavLinks,
  activeHref,
  footerLinks,
}) {
  const robots = noindex ? '\n  <meta name="robots" content="noindex">' : '';
  const subnavHtml =
    subnavLinks && subnavLinks.length
      ? `\n  <nav class="subnav" aria-label="${escapeHtml(productName)} sections">${subnavLinks.map(l => `<a href="${l.href}"${l.href === activeHref ? ' aria-current="page"' : ''}>${escapeHtml(l.label)}</a>`).join('')}</nav>`
      : '';
  const iconHtml = iconSrc
    ? `\n    <p class="legal-product"><img class="app-icon" src="${iconSrc}" alt="${escapeHtml(productName)} app icon" width="48" height="48" style="width:48px;height:48px;border-radius:12px;vertical-align:middle;margin-right:10px;"><strong>${escapeHtml(productName)}</strong></p>`
    : '';
  const bannerHtml = draftBanner
    ? `\n    <p class="draft" role="note"><strong>Draft for owner and qualified legal review &mdash; not yet effective.</strong> Do not rely on this text or submit it to an app store until approved for publication.</p>`
    : '';
  const crossHtml =
    crossLinks && crossLinks.length
      ? `\n    <nav class="legal-cross" aria-label="Related ${escapeHtml(productName)} legal documents">\n      <p><strong>${escapeHtml(productName)} documents:</strong> ${crossLinks.map(l => `<a href="${l.href}">${escapeHtml(l.label)}</a>`).join(' &middot; ')}</p>\n    </nav>`
      : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#FAFAF8">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">${robots}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Amanchi Labs">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="https://amanchilabs.com/brand/og-image.png">
  <meta name="twitter:card" content="summary">
  <link rel="icon" href="/brand/favicon.ico">
  <link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Plus+Jakarta+Sans:wght@400;600;700;800&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/styles.css">
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="brand" href="/"><img src="/brand/logo-header.png" alt="Amanchi Labs home" width="640" height="100"></a>
    <nav aria-label="Site">
      <a href="/#products">Products</a>
      <a href="/#principles">Principles</a>
      <a href="/#contact">Contact</a>
    </nav>
  </header>${subnavHtml}
  <main id="main">${iconHtml}
    <h1>${escapeHtml(h1)}</h1>${bannerHtml}
${renderedBody}${crossHtml}
    <p><a href="${productHref}">Back to ${escapeHtml(productName || 'Amanchi Labs')}</a></p>
  </main>
  <footer class="site-footer">
    <nav aria-label="Legal and support">${footerLinks.map(l => `<a href="${l.href}">${escapeHtml(l.label)}</a>`).join('')}</nav>
    <p>&copy; 2026 AmanchiLabs LLC</p>
  </footer>
</body>
</html>
`;
}

async function generate() {
  // 1. Corporate Disclaimer -> public/disclaimer/index.html (approved for production)
  const corpMd = await readFile(join(STAGING, 'Disclaimer.md'), 'utf8');
  const corp = markdownToHtml(corpMd);
  const corpHtml = wrapPage({
    bodyClass: 'legal',
    pageTitle: 'Disclaimer | Amanchi Labs',
    description: 'Corporate Disclaimer for AmanchiLabs LLC and the AmanchiLabs website.',
    canonical: 'https://amanchilabs.com/disclaimer/',
    noindex: false,
    iconSrc: null,
    productName: '',
    productHref: '/',
    draftBanner: false,
    h1: corp.title || 'Disclaimer',
    renderedBody: corp.renderedBody,
    crossLinks: [],
    footerLinks: [
      { href: '/#products', label: 'All products' },
      { href: '/privacy.html', label: 'Website privacy notice' },
      { href: '/disclaimer/', label: 'Disclaimer' },
      { href: 'mailto:support@amanchilabs.com?subject=AmanchiLabs%20Disclaimer', label: 'Contact support' },
    ],
  });
  await mkdir('public/disclaimer', { recursive: true });
  await writeFile('public/disclaimer/index.html', corpHtml, 'utf8');

  // 2. CampingTally (6 published legal pages -> public/apps/campingtally/)
  const ctRoutes = [
    ['PRIVACY-POLICY.md', 'privacy', 'Privacy Policy'],
    ['TERMS-OF-USE.md', 'terms', 'Terms of Use'],
    ['AI-AND-DATA-USE.md', 'ai-data', 'AI and Data Use'],
    ['ACCESSIBILITY.md', 'accessibility', 'Accessibility'],
    ['OUTDOOR-SAFETY-AND-EXPENSE-DISCLAIMER.md', 'disclaimer', 'Outdoor Safety and Expense Disclaimer'],
    ['COMMUNITY-GUIDELINES.md', 'community', 'Community Guidelines'],
  ];
  const ctCross = ctRoutes.map(([, slug, label]) => ({
    href: `/apps/campingtally/${slug}/`,
    label,
  }));
  const ctSubnav = [
    { href: '/apps/campingtally/', label: 'Overview' },
    { href: '/apps/campingtally/privacy/', label: 'Privacy Policy' },
    { href: '/apps/campingtally/terms/', label: 'Terms of Use' },
    { href: '/apps/campingtally/ai-data/', label: 'AI and Data Use' },
    { href: '/apps/campingtally/accessibility/', label: 'Accessibility' },
    { href: '/apps/campingtally/disclaimer/', label: 'Outdoor Safety & Expense Disclaimer' },
    { href: '/apps/campingtally/community/', label: 'Community Guidelines' },
    { href: '/apps/campingtally/#support', label: 'Support' },
  ];
  for (const [file, slug, label] of ctRoutes) {
    const md = await readFile(join(STAGING, 'camping-tally', file), 'utf8');
    const parsed = markdownToHtml(md);
    const outPath = join('public/apps/campingtally', slug, 'index.html');
    await mkdir(dirname(outPath), { recursive: true });
    await writeFile(
      outPath,
      wrapPage({
        bodyClass: 'camping legal',
        pageTitle: `CampingTally ${label} | Amanchi Labs`,
        description: `${label} for CampingTally by AmanchiLabs LLC.`,
        canonical: `https://amanchilabs.com/apps/campingtally/${slug}/`,
        noindex: false,
        iconSrc: '/assets/campingtally/icon.png',
        productName: 'CampingTally',
        productHref: '/apps/campingtally/',
        draftBanner: false,
        h1: parsed.title || label,
        renderedBody: parsed.renderedBody,
        crossLinks: ctCross,
        subnavLinks: ctSubnav,
        activeHref: `/apps/campingtally/${slug}/`,
        footerLinks: [
          { href: '/apps/campingtally/', label: 'CampingTally' },
          { href: 'mailto:support@amanchilabs.com?subject=CampingTally%20support', label: 'CampingTally support' },
          { href: '/#products', label: 'All products' },
          { href: '/privacy.html', label: 'Website privacy notice' },
          { href: '/disclaimer/', label: 'Corporate disclaimer' },
        ],
      }),
      'utf8',
    );
  }

  // 3. LLCBookKeepingTaxReturn (5 published legal pages -> public/apps/llc-tax/)
  const llcRoutes = [
    ['PRIVACY-POLICY.md', 'privacy', 'Privacy Policy'],
    ['TERMS-OF-USE.md', 'terms', 'Terms of Use'],
    ['AI-AND-DATA-USE.md', 'ai-data', 'AI and Data Use'],
    ['ACCESSIBILITY.md', 'accessibility', 'Accessibility'],
    ['TAX-AND-BOOKKEEPING-DISCLAIMER.md', 'disclaimer', 'Tax and Bookkeeping Disclaimer'],
  ];
  const llcCross = llcRoutes.map(([, slug, label]) => ({
    href: `/apps/llc-tax/${slug}/`,
    label,
  }));
  const llcSubnav = [
    { href: '/apps/llc-tax/', label: 'Overview' },
    { href: '/apps/llc-tax/privacy/', label: 'Privacy Policy' },
    { href: '/apps/llc-tax/terms/', label: 'Terms of Use' },
    { href: '/apps/llc-tax/ai-data/', label: 'AI and Data Use' },
    { href: '/apps/llc-tax/accessibility/', label: 'Accessibility' },
    { href: '/apps/llc-tax/disclaimer/', label: 'Tax & Bookkeeping Disclaimer' },
    { href: '/apps/llc-tax/#support', label: 'Support' },
  ];
  for (const [file, slug, label] of llcRoutes) {
    const md = await readFile(join(STAGING, 'llc', file), 'utf8');
    const parsed = markdownToHtml(md);
    const outPath = join('public/apps/llc-tax', slug, 'index.html');
    await mkdir(dirname(outPath), { recursive: true });
    await writeFile(
      outPath,
      wrapPage({
        bodyClass: 'llc legal',
        pageTitle: `LLCBookKeepingTaxReturn ${label} | Amanchi Labs`,
        description: `${label} for LLCBookKeepingTaxReturn by AmanchiLabs LLC.`,
        canonical: `https://amanchilabs.com/apps/llc-tax/${slug}/`,
        noindex: false,
        iconSrc: '/assets/llc-tax/icon.png',
        productName: 'LLCBookKeepingTaxReturn',
        productHref: '/apps/llc-tax/',
        draftBanner: false,
        h1: parsed.title || label,
        renderedBody: parsed.renderedBody,
        crossLinks: llcCross,
        subnavLinks: llcSubnav,
        activeHref: `/apps/llc-tax/${slug}/`,
        footerLinks: [
          { href: '/apps/llc-tax/', label: 'LLCBookKeepingTaxReturn' },
          { href: 'mailto:support@amanchilabs.com?subject=LLCBookKeepingTaxReturn%20support', label: 'LLCBookKeepingTaxReturn support' },
          { href: '/#products', label: 'All products' },
          { href: '/privacy.html', label: 'Website privacy notice' },
          { href: '/disclaimer/', label: 'Corporate disclaimer' },
        ],
      }),
      'utf8',
    );
  }

  console.log('Generated public/disclaimer/index.html and 11 published product legal pages in public/apps/');
}

generate();
