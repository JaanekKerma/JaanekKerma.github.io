import type { Project } from '../data/projects';
import type { Locale, Messages } from './locale';
const summaries: Messages = {
  "6d": { sv: "Ett 3D-roguelite med vy ovanifrån där du levererar paket mellan dimensioner, packar en ryggsäck med begränsat utrymme och överlever intensiva projektilstrider. Under utveckling.", ru: "Трёхмерная игра в жанре roguelite с видом сверху: доставляйте посылки между измерениями, распределяйте предметы в рюкзаке с ограниченным местом и выживайте в боях с множеством снарядов. В разработке." },
  "rumor-ruckus": { "sv": "En fantasybysimulering där ändringen av ett enda ord i ett rykte kan förändra relationer och beslut i ett helt samhälle.", "ru": "Симуляция фэнтезийной деревни, в которой изменение одного слова в слухе может изменить отношения и решения целого сообщества." },
  "fortunes-gate": {
    "sv": "Ett tredimensionellt strategispel där aritmetiska portar omvandlar annalkande fiender till ditt valda lyckotal.",
    "ru": "Трёхмерная стратегия, в которой арифметические ворота преобразуют приближающихся врагов в выбранное вами счастливое число."
  },
  "site-zero": { sv: "Ett förstapersonsskjutspel för 1 mot 1 där spelarna samlar batterier under varje runda för att låsa upp och uppgradera vapen. Jag var en av fem programmerare i ett universitetsteam på nio personer.", ru: "Шутер от первого лица для двух игроков: в каждом раунде игроки собирают батареи, чтобы открывать и улучшать оружие. Я был одним из пяти программистов в университетской команде из девяти человек." },
  "takstrid": { sv: "Ett action- och skräckspel som främst är utformat för blinda spelare. Navigera på ett tak och lokalisera ett monster med hjälp av enbart ljud.", ru: "Экшен-хоррор, разработанный прежде всего для незрячих игроков. Ориентируйтесь на крыше и находите монстра только по звуку." },
  "grim-farmlore": { sv: "Ett jordbruksrollspel i mörk fantasy för Android. Jag programmerade dialoger, menyer, interaktioner och system för att skapa fiender och objekt i ett universitetsteam på tre personer.", ru: "Фермерская RPG в жанре тёмного фэнтези для Android. В университетской команде из трёх человек я программировал диалоги, меню, взаимодействия и систему появления врагов и объектов." },
  "tic-tac-toe": { sv: "Ett mobilanpassat tre-i-rad-spel med rymdtema och animerade menyer. Jag utvecklade det i Unity och skapade grafiken i Photoshop.", ru: "Мобильная версия крестиков-ноликов с космической тематикой и анимированными меню. Я разработал её на Unity и создал графику в Photoshop." },
  "ninja-frog-saga": {
    "sv": "Ett tidigt individuellt plattformsspel i Unity med en smidig ninjagroda, fällor och rörelse med änterhake.",
    "ru": "Ранний сольный платформер на Unity о ловкой лягушке-ниндзя, с ловушками и перемещением при помощи крюка-кошки."
  }
};
export const timeframeMessages: Messages = {
  'Wrapped Up 2026 · In development': { sv: 'Wrapped Up 2026 · Under utveckling', ru: 'Wrapped Up 2026 · В разработке' },
  "Tiny Loop Jam 2026": { "sv": "Tiny Loop Jam 2026", "ru": "Tiny Loop Jam 2026" },
  "Official Unity Game Jam 2026": {
    "sv": "Officiella Unity Game Jam 2026",
    "ru": "Официальный Unity Game Jam 2026"
  },
  "9-week university project": {
    "sv": "Universitetsprojekt · 9 veckor",
    "ru": "Университетский проект · 9 недель"
  },
  "10-week university project": {
    "sv": "Universitetsprojekt · 10 veckor",
    "ru": "Университетский проект · 10 недель"
  },
  "5-week university project": {
    "sv": "Universitetsprojekt · 5 veckor",
    "ru": "Университетский проект · 5 недель"
  },
  "2-week university project": {
    "sv": "Universitetsprojekt · 2 veckor",
    "ru": "Университетский проект · 2 недели"
  },
  "Early university coursework · 2024": {
    "sv": "Tidig universitetsuppgift · 2024",
    "ru": "Ранняя учебная работа · 2024"
  }
};
export function localizedProjectSummary(project: Project, locale: Locale) { return locale === 'en' ? project.summary : summaries[project.slug]?.[locale] ?? project.summary; }

const coverAltMessages: Messages = {
  "fortunes-gate": {
    "sv": "Omslagsbild för Fortune's Gate: matematiska portar och den splittrade Nexus",
    "ru": "Обложка Fortune's Gate: математические ворота и расколотый Nexus"
  },
  "site-zero": {
    "sv": "Omslagsbild för Site Zero",
    "ru": "Обложка Site Zero"
  },
  "takstrid": {
    "sv": "Omslagsbild för Takstrid",
    "ru": "Обложка Takstrid"
  },
  "grim-farmlore": {
    "sv": "Omslagsbild för Grim Farmlore",
    "ru": "Обложка Grim Farmlore"
  },
  "tic-tac-toe": {
    "sv": "Omslagsbild för Tic Tac Toe",
    "ru": "Обложка Tic Tac Toe"
  }
};
export function localizedProjectAlt(project: Project, locale: Locale) { return (locale === 'en' ? undefined : coverAltMessages[project.slug]?.[locale]) ?? project.coverAlt ?? project.title; }
