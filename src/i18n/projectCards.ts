import type { Project } from '../data/projects';
import type { Locale, Messages } from './locale';
const summaries: Messages = {
  '6d': { sv: 'Ett tredimensionellt leveransroguelite med vy ovanifrån, där du planerar rutter mellan dimensioner, hanterar en ryggsäck med begränsat utrymme och överlever intensiva projektilstrider. Under utveckling.', ru: 'Трёхмерная игра в жанре roguelite с видом сверху: планируйте маршруты между измерениями, распределяйте предметы в рюкзаке и выживайте в боях с множеством снарядов. В разработке.' },
  "rumor-ruckus": { "sv": "En fantasybysimulering där ändringen av ett enda ord i ett rykte kan förändra relationer och beslut i ett helt samhälle.", "ru": "Симуляция фэнтезийной деревни, в которой изменение одного слова в слухе может изменить отношения и решения целого сообщества." },
  "fortunes-gate": {
    "sv": "Ett tredimensionellt strategispel där aritmetiska portar omvandlar annalkande fiender till ditt valda lyckotal.",
    "ru": "Трёхмерная стратегия, в которой арифметические ворота преобразуют приближающихся врагов в выбранное вами счастливое число."
  },
  "site-zero": {
    "sv": "Site Zero är ett tävlingsinriktat förstapersonsskjutspel för 1 mot 1 där snabba rörelser, smarta beslut och precision avgör vinnaren. I en dystopisk framtid duellerar förbättrade operatörer om instabil Electrum-energi på en övergiven byggarbetsplats.",
    "ru": "Site Zero — соревновательный шутер с видом от первого лица на арене 1 на 1, где победу определяют скорость, решения и меткость. В антиутопическом будущем усиленные бойцы сражаются за нестабильную энергию Electrum на заброшенной стройке."
  },
  "takstrid": {
    "sv": "Takstrid är ett ljudbaserat action- och skräckäventyr, främst skapat för blinda spelare. Navigera på ett farligt tak, följ ljudet av vinden och monstret, undvik faror och besegra fienden. Öronen är ditt främsta vapen och skräcken skapas genom ljud.",
    "ru": "Takstrid — звуковое приключение в жанре экшен-хоррор, созданное прежде всего для незрячих игроков. Перемещайтесь по опасной крыше, ориентируйтесь по звуку ветра и монстра, избегайте опасностей и победите врага. Слух — ваше главное оружие, а ужас создаётся звуком."
  },
  "grim-farmlore": {
    "sv": "Grim Farmlore är ett mobilspel i mörk fantasy som kombinerar RPG-mekanik med jordbrukssimulering. Spelarna odlar på en förbannad gård, möter NPC:er och utforskar en berättelsedriven värld fylld av mysterier, strider och val.",
    "ru": "Grim Farmlore — мобильная игра в жанре тёмного фэнтези, сочетающая RPG и симулятор фермы. Игроки развивают проклятую ферму, взаимодействуют с NPC и исследуют сюжетный мир, полный тайн, сражений и значимых решений."
  },
  "tic-tac-toe": {
    "sv": "Ett mobilanpassat tre-i-rad-spel skapat som universitetsuppgift, med rymdtema och lekfullt animerat gränssnitt. Jag designade och utvecklade hela projektet själv, med Unity för spelmekanik och gränssnittslogik samt Photoshop för allt eget bildmaterial.",
    "ru": "Адаптированная для мобильных устройств игра в крестики-нолики, созданная как университетское задание, с космической тематикой и анимированным интерфейсом. Я самостоятельно спроектировал и разработал проект, используя Unity для механик и интерфейса и Photoshop для всех собственных графических материалов."
  },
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
