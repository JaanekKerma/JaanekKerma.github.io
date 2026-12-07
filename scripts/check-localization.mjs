import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.env.ASTRO_PREVIEW === 'true' ? '/preview/' : '/';
const locales = ['en', 'sv', 'ru'];
const routes = ['', 'projects/', 'contact/'];
const localePath = (lang, route = '') => (lang === 'en' ? '' : lang + '/') + route;
const read = (path) => readFileSync(join('dist', path, 'index.html'), 'utf8');
const markers = {
  en: ['Building systems.', 'Search projects', 'Send a message.'],
  sv: ['Bygger system.', 'Sök projekt', 'Skicka ett meddelande.'],
  ru: ['Создаю системы.', 'Поиск проектов', 'Отправить сообщение.'],
};
for (const lang of locales) {
  for (const [index, route] of routes.entries()) {
    const path = localePath(lang, route);
    const html = read(path);
    const label = path || '/';
    assert.ok(new RegExp('<html[^>]*lang="' + lang + '"').test(html), label + ': incorrect document language');
    assert.ok(html.includes(markers[lang][index]), label + ': missing translated content');
    assert.ok(/<details\b[^>]*\bdata-language-switch\b/.test(html), label + ': language selector missing');
    for (const alternative of locales) {
      const expected = base + localePath(alternative, route);
      assert.ok(html.includes('hreflang="' + alternative + '"'), label + ': missing alternate language');
      assert.ok(html.includes('href="' + expected + '"'), label + ': missing switch URL ' + expected);
      assert.ok(html.includes('https://jaanekkerma.github.io' + expected), label + ': missing alternate URL');
    }
    for (const target of routes) {
      assert.ok(html.includes('href="' + base + localePath(lang, target) + '"'), label + ': missing localized navigation');
    }
    if (route === '') {
      const experience = { en: 'over three years of professional programming experience', sv: 'över tre års yrkeserfarenhet', ru: 'опытом профессиональной работы более трёх лет' };
      assert.ok(html.includes(experience[lang]), label + ': missing revised professional introduction');
    }
    if (route === 'projects/') {
      assert.equal((html.match(/<div\b[^>]*\bdata-project-item\b/g) ?? []).length, 8, label + ': gallery card count');
      assert.ok(html.includes('href="' + base + 'projects/6d/"'), label + ': missing 6D detail link');
      for (const flag of ['data-project-search','data-collection-filter','data-tag-filter','data-results-count','data-clear-filters']) assert.ok(html.includes(flag), label + ': ' + flag);
    }
    if (route === 'contact/') {
      for (const field of ['name="name"','name="email"','name="subject"','name="message"','data-submitted','data-pending','data-success','data-error','formsubmit.co/']) assert.ok(html.includes(field), label + ': missing ' + field);
      assert.ok(html.includes(base + localePath(lang, route) + '?submitted=1'), label + ': fallback form return route');
    }
  }
}
for (const slug of ['6d','rumor-ruckus','fortunes-gate','site-zero','takstrid','grim-farmlore','tic-tac-toe','ninja-frog-saga']) {
  const html = read('projects/' + slug);
  assert.ok(/<html[^>]*lang="en"/.test(html), slug + ': detail language changed');
  assert.ok(!/<details\b[^>]*\bdata-language-switch\b/.test(html), slug + ': detail selector should not imply translated content');
  for (const lang of ['sv','ru']) assert.ok(!existsSync(join('dist',lang,'projects',slug,'index.html')), slug + ': unexpected localized detail');
}
console.log('Localization verified: 9 general routes, 8 English project details, language links, gallery and contact form.');
