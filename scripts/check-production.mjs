import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = 'dist';
const required = [
  'index.html', 'projects/index.html', 'contact/index.html',
  'projects/6d/index.html',
  'projects/rumor-ruckus/index.html',
  'projects/fortunes-gate/index.html',
  'projects/site-zero/index.html',
  'projects/takstrid/index.html',
  'projects/grim-farmlore/index.html',
  'projects/tic-tac-toe/index.html',
  'projects/ninja-frog-saga/index.html',
  ...['sv', 'ru'].flatMap(lang => ['index.html', 'projects/index.html', 'contact/index.html'].map(path => lang + '/' + path)),
  'favicon.svg', 'robots.txt',
];
const failures = [];
for (const path of required) {
  if (!existsSync(join(root, path))) failures.push('Missing required production file: ' + path);
}
const listFiles = (dir) => readdirSync(dir).flatMap((name) => {
  const full = join(dir, name);
  return statSync(full).isDirectory() ? listFiles(full) : [full];
});
if (existsSync(join(root, 'projects/wpf-settings/index.html'))) {
  failures.push('Disallowed employer project route was generated');
}

const approvedRepositories = new Set([
  'jaanekkerma/jaanekkerma.github.io',
  'ruscemp/roguelike-game',
  'ruscemp/unreal3drendering'
]);
const sixdPlayUrl = 'https://ruscemp.itch.io/6d';
const sixdJamUrl = 'https://itch.io/jam/wrapped-up-2026/rate/5683589';
const allowedHosts = new Set([
  'jaanekkerma.github.io', 'github.com', 'www.linkedin.com',
  'ruscemp.itch.io', 'chhuusko.itch.io', 'formsubmit.co'
]);
for (const file of listFiles(root).filter((p) => p.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  const path = relative(root, file);
  if (/name="robots"\s+content="noindex|content="noindex,\s*nofollow"/i.test(html)) {
    failures.push(path + ': production must remain indexable');
  }
  if (/wixsite\.com|jaanekkerma\.wixsite|github\.com\/Ruscemp\/UnityGameJam2026|WPF_Settings_App/i.test(html)) {
    failures.push(path + ': retired website or private project reference');
  }
  for (const match of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]+)"/g)) {
    if (match[1].startsWith('/preview/')) failures.push(path + ': preview-only internal link ' + match[1]);
  }
  for (const match of html.matchAll(/\b(?:href|src|action)="(https:\/\/[^"]+)"/g)) {
    const url = new URL(match[1]);
    const isSixdJamLink = file === join(root, 'projects/6d/index.html') && url.href === sixdJamUrl;
    if (!allowedHosts.has(url.hostname) && !isSixdJamLink) failures.push(path + ': unexpected destination ' + url.hostname);
    if (url.hostname === 'github.com') {
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && !approvedRepositories.has(parts.slice(0,2).join('/').toLowerCase())) {
        failures.push(path + ': non-public source repository link ' + parts.slice(0,2).join('/'));
      }
    }
  }
}
if (existsSync(join(root, 'index.html'))) {
  const home = readFileSync(join(root, 'index.html'), 'utf8');
  if (!(home.includes('Selected') && home.includes('projects.'))) failures.push('Production homepage does not contain portfolio content');
  if (!home.includes('hero-visual-footer" href="/projects/rumor-ruckus/"')) failures.push('Rumor Ruckus flagship link missing');
  if (home.includes('DEVELOPMENT PREVIEW')) failures.push('Preview marker present on production homepage');
}

const sixdHtml = readFileSync(join(root, 'projects/6d/index.html'), 'utf8');
if (!sixdHtml.includes('The game is still in development') || /not yet publicly available|there is no public build yet/i.test(sixdHtml)) {
  failures.push('6D must distinguish the public jam build from ongoing development');
}
for (const url of [sixdPlayUrl, sixdJamUrl]) {
  if (!sixdHtml.includes('href="' + url + '"')) failures.push('6D release link missing: ' + url);
}
const rumorHtml = readFileSync(join(root, 'projects/rumor-ruckus/index.html'), 'utf8');
if (!rumorHtml.includes('https://ruscemp.itch.io/rumor-ruckus') || !rumorHtml.includes('AI-assisted development')) failures.push('Rumor Ruckus play link or AI disclosure missing');

const fg = readFileSync(join(root, 'projects/fortunes-gate/index.html'), 'utf8');
for (const name of [
  'banner.webp', 'cover.webp', 'gameplay-void-network.webp', 'gameplay-route-planning.webp',
  'lucky-number-selection.webp', 'advanced-run-settings.webp', 'almanac.webp',
  'controls.webp', 'keybindings.webp', 'display-settings.webp',
]) {
  const rel = 'media/fortunes-gate/' + name;
  if (!existsSync(join(root, rel))) failures.push('Missing Fortune’s Gate image: ' + name);
  if (name !== 'cover.webp' && !fg.includes('/' + rel)) failures.push('Unused Fortune’s Gate gallery image: ' + name);
}

if (failures.length) throw new Error('Production validation failed:\n' + failures.join('\n'));
console.log('Production output verified: 17 pages, safe links, no preview noindex, and locally available assets.');
