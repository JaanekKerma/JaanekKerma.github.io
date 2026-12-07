import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = 'dist';
const required = [
  'index.html',
  'projects/index.html',
  'contact/index.html',
  'projects/6d/index.html',
  'projects/rumor-ruckus/index.html',
  'projects/fortunes-gate/index.html',
  'projects/site-zero/index.html',
  'projects/takstrid/index.html',
  'projects/grim-farmlore/index.html',
  'projects/tic-tac-toe/index.html',
  'projects/ninja-frog-saga/index.html',
  ...['sv', 'ru'].flatMap(lang => ['index.html', 'projects/index.html', 'contact/index.html'].map(path => lang + '/' + path)),
  'favicon.svg',
];
if (existsSync(join(root, 'projects/wpf-settings/index.html'))) {
  throw new Error('Disallowed project page must not be generated.');
}
for (const file of required) {
  if (!existsSync(join(root, file))) throw new Error(`Missing preview file: ${file}`);
}
const allFiles = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const fullPath = join(dir, name);
    return statSync(fullPath).isDirectory() ? allFiles(fullPath) : [fullPath];
  });
// Explicitly allow only repository URLs independently confirmed to be public.
// User and organization profile URLs (one path segment) remain allowed.
const publicRepositories = new Set([
  'JaanekKerma/jaanekkerma.github.io',
  'Ruscemp/Roguelike-game',
  'Ruscemp/Unreal3DRendering',
].map((name) => name.toLowerCase()));
const allowedExternalHosts = new Set(['jaanekkerma.github.io', 'github.com', 'www.linkedin.com', 'ruscemp.itch.io', 'chhuusko.itch.io', 'formsubmit.co']);
const broken = [];
for (const filename of allFiles(root).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(filename, 'utf8');
  // Astro's preview build must not emit absolute links that escape /preview/.
  for (const match of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]+)"/g)) {
    if (!match[1].startsWith('/preview/')) {
      broken.push(`${relative(root, filename)}: ${match[1]}`);
    }
  }
  for (const match of html.matchAll(/href="(https:\/\/github\.com\/[^"]+)"/g)) {
    const url = new URL(match[1]);
    const parts = url.pathname.split('/').filter(Boolean);
    if (parts.length >= 2) {
      const repoName = parts.slice(0, 2).join('/').toLowerCase();
      if (!publicRepositories.has(repoName)) {
        broken.push(`${relative(root, filename)}: repository visibility not approved: ${repoName}`);
      }
    }
  }
  for (const match of html.matchAll(/\b(?:href|src)="(https:\/\/[^"]+)"/g)) {
    const url = new URL(match[1]);
    if (!allowedExternalHosts.has(url.hostname)) broken.push(`${relative(root, filename)}: unapproved external host: ${url.hostname}`);
  }
  if (!html.includes('noindex')) {
    broken.push(`${relative(root, filename)}: missing noindex directive`);
  }
}
const homepage = readFileSync(join(root,'index.html'),'utf8');
const contact = readFileSync(join(root,'contact/index.html'),'utf8');
const workStart = homepage.indexOf('id="work"');
const workEnd = homepage.indexOf('</section>', workStart);
const featured = workStart >= 0 && workEnd > workStart ? homepage.slice(workStart,workEnd) : '';
if (!featured) broken.push('Featured section missing');
for (const name of ["Rumor Ruckus","Fortune's Gate","Site Zero"]) {
  if (!featured.includes(name)) broken.push('Featured section missing '+name);
}
for (const name of ["Takstrid","Grim Farmlore","Tic Tac Toe","Ninja Frog Adventure Saga"]) {
  if (featured.includes(name)) broken.push('Unexpected homepage feature '+name);
}
if (!homepage.includes('hero-visual-footer" href="/preview/projects/rumor-ruckus/"')) broken.push('Rumor Ruckus flagship link missing');
const sixdHtml = readFileSync(join(root, 'projects/6d/index.html'), 'utf8');
if (!sixdHtml.includes('Work in progress') || !sixdHtml.includes('not yet publicly available') || !homepage.includes('/preview/projects/6d/')) broken.push('6D status or homepage link missing');
const rumorHtml = readFileSync(join(root, 'projects/rumor-ruckus/index.html'), 'utf8');
if (!rumorHtml.includes('https://ruscemp.itch.io/rumor-ruckus') || !rumorHtml.includes('AI-assisted development')) broken.push('Rumor Ruckus play link or AI disclosure missing');
if (!contact.includes('name="message"') || !contact.includes('name="email"') || !contact.includes('formsubmit.co/')) {
  broken.push('Contact form missing delivery endpoint or fields');
}
if (!contact.includes('076 212 69 22')) broken.push('Contact phone number missing');
// Drawer navigation must have two independent collapsed sections on every page.
for (const filename of allFiles(root).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(filename, 'utf8');
  for (const id of ['drawer-home-sections', 'drawer-project-pages']) {
    if (!html.includes('aria-controls="' + id + '"')) {
      broken.push(`${relative(root, filename)}: missing submenu toggle for ${id}`);
    }
    if (!new RegExp('id="' + id + '"[^>]*\\bhidden').test(html)) {
      broken.push(`${relative(root, filename)}: submenu must start collapsed: ${id}`);
    }
  }
}
const siteStyles = allFiles(root).filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('\n');
if (!/\.site-header\s*\{[^}]*position:\s*sticky/s.test(siteStyles)) {
  broken.push('Menu header must remain sticky while scrolling');
}

const navByPage = new Map([
  ['index.html', ['intro', 'work', 'behind-the-code']],
  ['projects/index.html', ['projects-overview', 'projects-gallery']],
  ['contact/index.html', ['contact-intro', 'contact-panels']],
]);
for (const filename of allFiles(root).filter((file) => file.endsWith('.html'))) {
  const page = relative(root, filename).replaceAll('\\', '/');
  const html = readFileSync(filename, 'utf8');
  const expected = navByPage.get(page.replace(/^(sv|ru)\//, ''))
    ?? (page.startsWith('projects/') ? ['project-top', 'project-overview', 'project-systems'] : []);
  const nav = html.match(/<nav class="main-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
  if (!nav) {
    broken.push(page + ': contextual page navigation is missing');
    continue;
  }
  for (const id of expected) {
    if (!nav.includes('href="#' + id + '"') || !html.includes('id="' + id + '"')) {
      broken.push(page + ': contextual section target missing: ' + id);
    }
  }
  if (nav.includes('href="/preview/projects/"') || nav.includes('href="/preview/contact/"')) {
    broken.push(page + ': old global navigation link remains');
  }
}


// The index must expose both groups, a text search, and combinable tag controls.
const indexHtml = readFileSync(join(root, 'projects/index.html'), 'utf8');
for (const requiredText of [
  'id="project-search"', 'id="projects-gallery"',
  'data-project-search', 'data-tag-filter', 'data-collection-filter',
  'data-results-count', 'data-clear-filters', 'data-project-empty',
  'data-collection-group="game-jam"', 'data-collection-group="university"',
]) {
  if (!indexHtml.includes(requiredText)) broken.push('Project search missing: ' + requiredText);
}
for (const expectedLabel of ['Solo', 'Team', 'Unity', 'Unreal', 'FPS', 'First Person']) {
  if (!indexHtml.includes('>' + expectedLabel + '<')) broken.push('Project filter missing tag: ' + expectedLabel);
}
if ((indexHtml.match(/<div\b[^>]*\bdata-project-item\b/g) ?? []).length !== 8) {
  broken.push('Expected eight searchable project cards');
}


const projectPageNav = indexHtml.match(/<nav class="main-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
const contactPageNav = contact.match(/<nav class="main-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
for (const label of ['Top', 'Search &amp; Filter', 'Gallery']) {
  if (!projectPageNav.includes(label)) broken.push('Projects header label missing: ' + label);
}
if (!contactPageNav.includes('>Top<') || !contactPageNav.includes('>Contact<')) {
  broken.push('Contact header should contain Top and Contact');
}
if (indexHtml.includes('project-discovery-card-tags')) {
  broken.push('External project tag strip must not be rendered');
}
const searchCards = indexHtml.match(/<article class="project-card[^"]*">[\s\S]*?<\/article>/g) ?? [];
if (searchCards.length !== 8 || searchCards.some((card) => !card.includes('class="tag-row"'))) {
  broken.push('All eight projects must render tags inside their own cards');
}
const startFeatured = homepage.indexOf('id="work"');
if (startFeatured < 0 || homepage.slice(0, startFeatured).includes('id="work" class="section-block')) {
  broken.push('Featured Work anchor should be on the section heading');
}


// The code rain must render without JavaScript; motion is only an enhancement.
for (const filename of allFiles(root).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(filename, 'utf8');
  const sideCount = (html.match(/data-code-side="(?:left|right)"/g) ?? []).length;
  if (!html.includes('data-code-rain') || sideCount !== 2 ||
      !html.includes('class="code-rain__static"') ||
      !html.includes('class="code-rain__trail"')) {
    broken.push(relative(root, filename) + ': visible code-rain side columns missing');
  }
}
if (!siteStyles.includes('.code-rain__static') ||
    !siteStyles.includes('.code-rain__trail') ||
    !siteStyles.includes('code-rain-fall') ||
    !/prefers-reduced-motion\s*:\s*reduce/.test(siteStyles) ||
    !/pointer-events\s*:\s*none/.test(siteStyles)) {
  broken.push('CSS-only code rain, animation or accessibility styles are missing');
}


const documentRainCss = siteStyles.replace(/\/\*[\s\S]*?\*\//g, '');
if (!/body\s*\{[^}]*position\s*:\s*relative/.test(documentRainCss) ||
    !/\.code-rain\s*\{[^}]*position\s*:\s*absolute/.test(documentRainCss) ||
    !/@keyframes\s+code-rain-fall\s*\{[\s\S]*?top\s*:\s*calc\(100%\s*\+\s*30px\)/.test(documentRainCss)) {
  broken.push('Code rain should span the document and scroll with content, not remain fixed to the viewport');
}



// Opening the drawer must highlight the left rain over the dimming backdrop,
// without intercepting pointer events or covering the drawer on the right.
const drawerRainCSS = siteStyles.replace(/\/\*[\s\S]*?\*\//g, '');
for (const rule of [
  /\.drawer-is-open\s+\.code-rain\s*\{[^}]*z-index\s*:\s*151/,
  /\.drawer-is-open\s+\.code-rain__side--left\s+\.code-rain__trail\s*\{[^}]*text-shadow\s*:/,
  /\.drawer-is-open\s+\.code-rain__side--right\s*\{[^}]*visibility\s*:\s*hidden/,
  /\.drawer-is-open\s+\.code-rain\s*\{[^}]*pointer-events\s*:\s*none/,
]) {
  if (!rule.test(drawerRainCSS)) broken.push('Missing drawer-active left code rain styling');
}


// Wider code rain must keep both edge fades gradual and maintain matching column density.
if (!/\.code-rain__side\s*\{[^}]*width\s*:\s*16vw/.test(siteStyles) ||
    !/\.code-rain__side\s*\{[^}]*--code-columns\s*:\s*20/.test(siteStyles) ||
    (siteStyles.match(/(?:mask-image|mask-image):\s*linear-gradient/g) ?? []).length < 2 ||
    !siteStyles.includes('88%')) {
  broken.push('Wider edge code rain or gradual fading is missing');
}



// Fortune's Gate must use authentic optimized project media, not only an illustration.
const fortuneHtml = readFileSync(join(root, 'projects/fortunes-gate/index.html'), 'utf8');
for (const name of [
  'banner.webp', 'cover.webp', 'gameplay-void-network.webp', 'gameplay-route-planning.webp',
  'lucky-number-selection.webp', 'advanced-run-settings.webp', 'almanac.webp',
  'controls.webp', 'keybindings.webp', 'display-settings.webp',
]) {
  const relativeAsset = 'media/fortunes-gate/' + name;
  if (!existsSync(join(root, relativeAsset))) {
    broken.push('Missing Fortune’s Gate optimized media: ' + name);
  }
  if (name !== 'cover.webp' && !fortuneHtml.includes('/preview/' + relativeAsset)) {
    broken.push('Fortune’s Gate detail media not rendered: ' + name);
  }
}
if (!homepage.includes('/preview/media/fortunes-gate/cover.webp') ||
    !indexHtml.includes('/preview/media/fortunes-gate/cover.webp')) {
  broken.push('Fortune’s Gate cover must appear in homepage and project cards');
}
if (!fortuneHtml.includes('case-gallery--fortune')) {
  broken.push('Fortune’s Gate gallery layout is missing');
}

if (broken.length) {
  throw new Error('Invalid preview output:\n' + broken.join('\n'));
}
console.log('Preview verified: 16 pages, forbidden project absent, favicon, scoped links, and noindex metadata.');
