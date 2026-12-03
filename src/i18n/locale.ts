import { sitePath } from '../utils/paths';

export const locales = ['en', 'sv', 'ru'] as const;
export type Locale = typeof locales[number];
export const languageNames: Record<Locale, string> = { en: 'English', sv: 'Svenska', ru: 'Русский' };

export function localizedPath(locale: Locale, path = '') {
  return sitePath((locale === 'en' ? '' : locale + '/') + path.replace(/^\/+/, ''));
}

export type Messages = Record<string, { sv: string; ru: string }>;
export function translator(locale: Locale, messages: Messages) {
  return (key: string) => locale === 'en' ? key : messages[key]?.[locale] ?? key;
}

export const sharedMessages: Messages = {
  "DEVELOPMENT PREVIEW": {
    "sv": "UTVECKLINGSFÖRHANDSVISNING",
    "ru": "ПРЕДПРОСМОТР РАЗРАБОТКИ"
  },
  "Design iteration 01 — not the final portfolio": {
    "sv": "Designiteration 01 — inte den slutliga portföljen",
    "ru": "Итерация дизайна 01 — не финальное портфолио"
  },
  "Skip to content": {
    "sv": "Hoppa till innehållet",
    "ru": "Перейти к содержимому"
  },
  "Jaanek Kerma — home": {
    "sv": "Jaanek Kerma — startsida",
    "ru": "Jaanek Kerma — главная"
  },
  "GAME & SOFTWARE DEVELOPMENT": {
    "sv": "SPEL- OCH MJUKVARUUTVECKLING",
    "ru": "РАЗРАБОТКА ИГР И ПО"
  },
  "Sections of this page": {
    "sv": "Sidans avsnitt",
    "ru": "Разделы страницы"
  },
  "Open navigation menu": {
    "sv": "Öppna navigeringsmenyn",
    "ru": "Открыть меню навигации"
  },
  "Close navigation menu": {
    "sv": "Stäng navigeringsmenyn",
    "ru": "Закрыть меню навигации"
  },
  "Menu": {
    "sv": "Meny",
    "ru": "Меню"
  },
  "Explore the portfolio": {
    "sv": "Utforska portföljen",
    "ru": "Открыть портфолио"
  },
  "JAANEK KERMA / NAVIGATION": {
    "sv": "JAANEK KERMA / NAVIGERING",
    "ru": "JAANEK KERMA / НАВИГАЦИЯ"
  },
  "Close": {
    "sv": "Stäng",
    "ru": "Закрыть"
  },
  "Expanded navigation": {
    "sv": "Utökad navigering",
    "ru": "Расширенная навигация"
  },
  "EXPLORE / PORTFOLIO": {
    "sv": "UTFORSKA / PORTFÖLJ",
    "ru": "ОБЗОР / ПОРТФОЛИО"
  },
  "Homepage sections": {
    "sv": "Startsida: avsnitt",
    "ru": "Разделы главной страницы"
  },
  "Expand Homepage sections": {
    "sv": "Visa startsidans avsnitt",
    "ru": "Развернуть разделы главной"
  },
  "Collapse Homepage sections": {
    "sv": "Dölj startsidans avsnitt",
    "ru": "Свернуть разделы главной"
  },
  "Homepage": {
    "sv": "Startsida",
    "ru": "Главная"
  },
  "Introduction": {
    "sv": "Introduktion",
    "ru": "Введение"
  },
  "Featured projects": {
    "sv": "Utvalda projekt",
    "ru": "Избранные проекты"
  },
  "Expertise": {
    "sv": "Kompetens",
    "ru": "Компетенции"
  },
  "About": {
    "sv": "Om mig",
    "ru": "Обо мне"
  },
  "Let's connect": {
    "sv": "Kontakt",
    "ru": "Связаться"
  },
  "Project pages": {
    "sv": "Projektsidor",
    "ru": "Страницы проектов"
  },
  "Expand Project pages": {
    "sv": "Visa projektsidor",
    "ru": "Развернуть список проектов"
  },
  "Collapse Project pages": {
    "sv": "Dölj projektsidor",
    "ru": "Свернуть список проектов"
  },
  "All projects": {
    "sv": "Alla projekt",
    "ru": "Все проекты"
  },
  "Individual projects": {
    "sv": "Enskilda projekt",
    "ru": "Отдельные проекты"
  },
  "Let's talk / Contact": {
    "sv": "Kontakt / Hör av dig",
    "ru": "Связаться / Контакты"
  },
  "GAMES, SYSTEMS & SOFTWARE": {
    "sv": "SPEL, SYSTEM OCH MJUKVARA",
    "ru": "ИГРЫ, СИСТЕМЫ И ПО"
  },
  "Start a conversation": {
    "sv": "Ta kontakt",
    "ru": "Начать разговор"
  },
  "Back to homepage": {
    "sv": "Till startsidan",
    "ru": "На главную"
  },
  "Game development & software engineering": {
    "sv": "Spelutveckling och mjukvaruutveckling",
    "ru": "Разработка игр и программного обеспечения"
  },
  "Professional profiles": {
    "sv": "Professionella profiler",
    "ru": "Профессиональные профили"
  },
  "Contact": {
    "sv": "Kontakt",
    "ru": "Контакты"
  },
  "Built with Astro · Hosted on GitHub Pages": {
    "sv": "Byggd med Astro · Publicerad på GitHub Pages",
    "ru": "Создано на Astro · Размещено на GitHub Pages"
  },
  "Language": {
    "sv": "Språk",
    "ru": "Язык"
  },
  "Project details are currently available in English.": {
    "sv": "Projektsidorna finns för närvarande på engelska.",
    "ru": "Подробные страницы проектов пока доступны на английском."
  },
  "Read about": {
    "sv": "Läs om",
    "ru": "Подробнее:"
  },
  "GAME DEVELOPMENT": {
    "sv": "SPELUTVECKLING",
    "ru": "РАЗРАБОТКА ИГР"
  },
  "SOFTWARE": {
    "sv": "MJUKVARA",
    "ru": "ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ"
  },
  "Technologies used": {
    "sv": "Använda tekniker",
    "ru": "Использованные технологии"
  }
};
