export type ProjectVisual = 'rumor' | 'fortune' | 'arena' | 'takstrid' | 'farmlore' | 'tictactoe' | 'frog' | 'sixd';
export type ProjectCategory = 'game' | 'software';

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  visual: ProjectVisual;
  eyebrow: string;
  timeframe: string;
  role: string;
  stack: string[];
  summary: string;
  lead: string;
  context: string;
  challenge: string;
  systems: { title: string; description: string }[];
  notes: string[];
  links: { label: string; href: string; primary?: boolean }[];
  featured?: boolean;
  detailed?: boolean;
  coverImage?: string;
  coverAlt?: string;
  heroImage?: string;
  heroAlt?: string;
  teamSize?: number;
  projectBackground?: {
    subtitle?: string;
    idea?: string;
    concept?: string;
    myRole?: string;
  };
  gallery?: { title: string; description: string; url: string; alt: string; }[];
}

export const projects: Project[] = [
  {
    "slug": "6d",
    "title": "6D",
    "category": "game",
    "visual": "sixd",
    "eyebrow": "3D action roguelite · Game jam · In development",
    "timeframe": "Wrapped Up 2026 · In development",
    "role": "Creator & director · AI-assisted development",
    "stack": [
      "Unity",
      "C#",
      "Game Systems",
      "Procedural Generation"
    ],
    "summary": "A top-down 3D roguelite about delivering packages between dimensions, packing a limited backpack and surviving bullet-hell combat. In development.",
    "lead": "Daring Department of Dubious Deliveries to Dangerous Dimensions. Six directions, infinite destinations and questionable guarantees.",
    "context": "I started 6D during Wrapped Up 2026, a game jam themed around the magic of Christmas. The jam build is playable in your browser or as a Windows download. Fight through the Flooded Orchard, complete a paid delivery, and decide whether to keep useful gear for your next fight or give it away as a gift. Gifts earn Christmas Spirit, a currency you can spend at headquarters.",
    "challenge": "I wanted the parcels you deliver to matter in combat too. The technical challenge is keeping track of the same item, its contract and any recovery records as the player moves between rooms, starts new expeditions or loads a save.",
    "systems": [
      {
        "title": "Routes, contracts and exploration",
        "description": "At headquarters, players choose contracts and plan routes. The prototype connects seeded rooms, customer destinations and extraction points."
      },
      {
        "title": "Spatial inventory and combat",
        "description": "Players can open packages they are supposed to deliver and use their contents in combat. Doing so can help them survive, but the package still belongs to the customer. The backpack, equipment and contract systems track the same item."
      },
      {
        "title": "Persistent consequences and recovery",
        "description": "Skipping a delivery can cause problems on future expeditions. Emergency extraction can leave cargo behind, and players can recover the original item by defeating an elite enemy in a later run. Save files retain its identity and ownership."
      },
      {
        "title": "Headquarters and campaign state",
        "description": "The prototype has a walkable headquarters where players manage contracts, start expeditions, check recovery records and save progress. It also includes seasonal decorations. Progression and content are still in development."
      },
      {
        "title": "Engineering and quality assurance",
        "description": "I set the gameplay direction, define requirements, review implementation and playtest builds. I coordinate AI-assisted development on separate Git branches and use Unity EditMode and PlayMode tests to check how the systems work together. An earlier integrated prototype passed both test suites and a diagnostic run of the Windows development build."
      }
    ],
    "notes": [
      "The jam build is public. The game is still in development, and its mechanics may change.",
      "I direct the project and make the design and acceptance decisions; generative AI assists implementation, design, testing and documentation.",
      "The diagram is a conceptual illustration of the gameplay loop, not an in-game screenshot.",
      "The source code is private."
    ],
    "links": [
      {
        "label": "Play the jam build on itch.io",
        "href": "https://ruscemp.itch.io/6d",
        "primary": true
      },
      {
        "label": "Wrapped Up 2026 entry",
        "href": "https://itch.io/jam/wrapped-up-2026/rate/5683589"
      }
    ],
    "featured": false,
    "detailed": true
  },
  {
    "slug": "rumor-ruckus",
    "title": "Rumor Ruckus",
    "category": "game",
    "visual": "rumor",
    "eyebrow": "Simulation · Strategy · Game jam · 2026",
    "timeframe": "Tiny Loop Jam 2026",
    "role": "Solo creator & director · AI-assisted development",
    "teamSize": 1,
    "stack": [
      "Unity",
      "C#",
      "Simulation",
      "WebGL"
    ],
    "summary": "A fantasy village simulation in which changing one word in a rumor can transform the relationships and decisions of an entire community.",
    "lead": "Change one word in a rumor and see how the village reacts.",
    "context": "Created for Tiny Loop Jam 2026 under the theme Small Action, Big Change. As an unseen chaos spirit, the player investigates villagers, changes individual words in rumors and advances time to observe the resulting consequences. The browser-playable prototype was published on November 27, 2026.",
    "challenge": "I wanted players to influence villagers by changing what they believe, without controlling them directly. The challenge was making it possible to follow the consequences of a rumor across villages of different sizes, including what each resident knows.",
    "systems": [
      {
        "title": "Rumor rewriting and knowledge",
        "description": "Changing a word in a rumor changes what the villagers who know it remember. What actually happened remains unchanged. Players can investigate villagers to discover secrets, and what they know determines which information they can inspect."
      },
      {
        "title": "Emergent village simulation",
        "description": "Each villager has a personality, occupation, relationships, needs and goals. In settlements of 10–50 residents, their decisions affect other villagers and the local economy."
      },
      {
        "title": "Simulation architecture and reproducibility",
        "description": "The simulation runs in C#, separately from Unity's visual presentation. Using the same seed recreates the initial village, and changing the playback speed does not affect the weekly simulation."
      },
      {
        "title": "Resource management and feedback",
        "description": "The spirit gains energy when its interventions have an effect. Actions become more expensive and villagers may discover the spirit. A weekly report shows public events and changes in energy."
      },
      {
        "title": "Interface, persistence and localization",
        "description": "Players can explore the village, inspect residents and buildings, and edit rumors. The game has a tutorial and an illustrated Almanac with 27 articles. Saves are stored in the browser, and the interface supports English, Swedish and Russian."
      },
      {
        "title": "Testing and release quality",
        "description": "I coordinated development and integration through Git, with automated Unity EditMode and PlayMode tests and WebGL build checks. The release checks included a browser playthrough and testing save and continue."
      }
    ],
    "notes": [
      "Published as a playable game jam prototype.",
      "I established the concept, gameplay requirements, creative direction, development priorities and final acceptance decisions. Generative AI assisted programming, design, artwork, writing, localization, audio, testing and documentation.",
      "The system illustration represents the gameplay concept; it is not an in-game screenshot.",
      "Play the actual browser build and view the published screenshots on itch.io."
    ],
    "links": [
      {
        "label": "Play on itch.io",
        "href": "https://ruscemp.itch.io/rumor-ruckus",
        "primary": true
      }
    ],
    "featured": true,
    "detailed": true
  },
  {
    slug: 'fortunes-gate',
    coverImage: 'media/fortunes-gate/cover.webp',
    coverAlt: "Fortune's Gate cover artwork: mathematical gates and the fractured Nexus",
    heroImage: 'media/fortunes-gate/banner.webp',
    heroAlt: "Fortune's Gate promotional banner showing the Nexus within a fractured cosmic sky",
    gallery: [
      {
        title: 'Gameplay — the Void Network',
        description: 'A live 3D run at Lucky Number 7. Numerical enemies approach along luminous energy routes while the player plans arithmetic gates around the Nexus.',
        url: 'media/fortunes-gate/gameplay-void-network.webp',
        alt: 'Gameplay screenshot of Fortune’s Gate showing Lucky 7, approaching numerical enemies, and glowing routes within the Void',
      },
      {
        title: 'Gameplay — branching routes',
        description: 'As waves progress, routes split and reconnect. Placing gates involves anticipating how different enemy values will pass through the network.',
        url: 'media/fortunes-gate/gameplay-route-planning.webp',
        alt: 'Three-dimensional gameplay with branching energy paths, arithmetic gates, and enemy values',
      },
      {
        title: 'Choose your Lucky Number',
        description: 'Thirteen difficulty choices shape each run. The selection screen also displays difficulty, restoration progress, best clear times, and run traits.',
        url: 'media/fortunes-gate/lucky-number-selection.webp',
        alt: 'Lucky Number selection screen with the selected number, progress statistics, and thirteen difficulty choices',
      },
      {
        title: 'Advanced run settings',
        description: 'Configure 3D or 2D route modes, Continuous or Tactical wave flow, and reproducible or randomly generated map seeds.',
        url: 'media/fortunes-gate/advanced-run-settings.webp',
        alt: 'Advanced run settings panel with 3D Void Network mode, wave flow options, and map seed controls',
      },
      {
        title: 'The Almanac',
        description: 'An in-game collection of field guides explains objectives, arithmetic gates, routes, progression, and other mechanics.',
        url: 'media/fortunes-gate/almanac.webp',
        alt: 'Fortune’s Gate Almanac showing its guide navigation and an illustrated explanation of the game objective',
      },
      {
        title: 'Controls and sensitivity',
        description: 'Input settings include independent mouse, gamepad, and movement sensitivity, deadzone adjustment, and vertical aim inversion.',
        url: 'media/fortunes-gate/controls.webp',
        alt: 'Controls tab in the settings menu with sensitivity sliders and gamepad deadzone options',
      },
      {
        title: 'Customizable keybindings',
        description: 'The control bindings interface offers separate keyboard, mouse, and gamepad categories with remappable gameplay actions.',
        url: 'media/fortunes-gate/keybindings.webp',
        alt: 'Keybinding editor listing flight movement keys and keyboard remapping options',
      },
      {
        title: 'Display configuration',
        description: 'Graphics quality, UI scaling, VSync, and browser-aware display options provide settings for different devices.',
        url: 'media/fortunes-gate/display-settings.webp',
        alt: 'Display settings with UI scale slider, graphics quality selection, and apply button',
      },
    ],
    title: "Fortune's Gate",
    category: 'game',
    visual: 'fortune',
    eyebrow: '3D strategy · Game jam · 2026',
    timeframe: 'Official Unity Game Jam 2026',
    role: 'Solo developer, AI-assisted workflow',
    stack: ['Unity', 'C#', 'Blender', 'WebGL'],
    summary:
      'A three-dimensional strategy game where arithmetic gates turn approaching enemies into your chosen lucky number.',
    lead:
      "A tower-defense game where you change the numerical values of incoming enemies to match a target.",
    context:
      "Created as a solo entry for the Official Unity Game Jam 2026. The game is playable in the browser and available for Windows. Its core idea is simple: choose a Lucky Number, then build arithmetic gates that make incoming values match it before they reach the Nexus.",
    challenge:
      "I wanted players to be able to follow branching enemy routes in 3D and work out where to place arithmetic gates with limited resources.",
    systems: [
      {
        title: 'Arithmetic as the combat system',
        description:
          'Four placeable gate operators (+1, −1, ×2, ÷2) can be chained. Matching a target value locks that enemy against further arithmetic changes.',
      },
      {
        title: 'Three-dimensional route planning',
        description:
          'Enemies travel along branching and merging paths through a navigable 3D space. Players position gates after studying the paths ahead.',
      },
      {
        title: 'Forecasting and progression',
        description:
          "Players can preview incoming waves, manage resources and choose from thirteen Lucky Numbers that affect difficulty.",
      },
    ],
    notes: [
      'Includes continuous and tactical gameplay flows.',
      'Supports keyboard and mouse, keyboard-only, and gamepad controls.',
      'English and Russian interfaces, with a built-in Almanac.',
      "I made the creative decisions and directed development with generative AI assistance.",
    ],
    links: [
      { label: 'Play on itch.io', href: 'https://ruscemp.itch.io/fortunes-gate', primary: true },
    ],
    featured: true,
    detailed: true,
  },
  {
    slug: 'site-zero',
    coverImage: "media/site-zero/cover.png",
    coverAlt: "Site Zero project cover artwork",
    teamSize: 9,
    projectBackground: {
      "subtitle": "FPS - University - 9 weeks",
      "idea": "Players start each round with a basic pistol. Defeating AI-controlled drones and reaching the central lootbox earns Batteries, which can be spent on weapons and upgrades during the round.",
      "concept": "The arena is a partially built industrial site with vertical spaces, tight corridors and open areas.",
      "myRole": "I was one of five programmers in the nine-person team."
    },
    gallery: [
      {
        "title": "Gameplay",
        "description": "Weapons and upgrades reset between rounds. Players can hunt drones in safer areas or fight for larger rewards in the centre.",
        "url": "media/site-zero/gameplay.gif",
        "alt": "Gameplay"
      },
      {
        "title": "Site Zero Area",
        "description": "The industrial arena contains vertical spaces, tight corridors and open areas.",
        "url": "media/site-zero/arena.avif",
        "alt": "Site Zero Area"
      }
    ],

    title: 'Site Zero',
    category: 'game',
    visual: 'arena',
    eyebrow: 'Unreal · FPS · University project',
    timeframe: '9-week university project',
    role: 'Programmer · Nine-person team',
    stack: ['Unreal Engine', 'First-person gameplay', 'Multiplayer concept'],
    summary: "A 1v1 first-person shooter where players earn Batteries during each round to unlock and upgrade weapons. I worked as one of five programmers in a nine-person university team.",
    lead:
      "Two players compete for resources and fight in an industrial arena.",
    context:
      "We developed Site Zero in Unreal Engine as a nine-week university project. Two enhanced operatives fight over unstable Electrum energy in an abandoned construction site.",
    challenge:
      "Our team had to combine competitive combat with drone encounters and weapon progression that resets between rounds.",
    systems: [
      { title: 'Competitive arena design', description: "Each round starts with basic pistols. Players fight drones and compete for Batteries to buy or upgrade weapons." },
      { title: 'Movement and decisions', description: "Players can hunt drones on the outskirts or compete for larger rewards in the centre of the arena." },
    ],
    notes: ['The published game page credits me among five programmers in the nine-person team.', 'The downloadable Windows builds support two local players with different input configurations.'],
    links: [{ label: 'Download Site Zero', href: 'https://chhuusko.itch.io/site-zero', primary: true }],
    featured: true,
  },
  {
    slug: 'takstrid',
    coverImage: "media/takstrid/cover.gif",
    coverAlt: "Takstrid project cover artwork",
    teamSize: 2,
    projectBackground: {
      "subtitle": "Action/Horror - University -   10 weeks",
      "idea": "The player finds themselves on a rooftop during a storm. A voiceover explains that a monster is chasing them. With each round, more of the fence disappears, until nothing prevents the player from falling off the roof. The monster moves erratically and can only be located by sound.",
      "concept": "Players can move and shoot. Wind, the monster's breathing, footsteps and roars, and ambient sounds from a highway, forest and waterfall help them orient themselves. The game has no graphics.",
      "myRole": "I came up with the original concept and developed the game together with Elin. We shared responsibility for its implementation."
    },
    gallery: [],

    title: 'Takstrid',
    category: 'game',
    visual: 'takstrid',
    eyebrow: 'Audio-first · Action / horror · University project',
    timeframe: '10-week university project',
    role: 'Co-developer · Original concept · Two-person team',
    stack: ['Unreal Engine', 'C++', 'Spatial audio', 'Accessibility'],
    summary: "An action-horror game designed primarily for blind players. Navigate a rooftop and locate a monster using only sound.",
    lead:
      "Find the monster and avoid falling off the roof using sound alone.",
    context:
      "Elin and I developed Takstrid in Unreal Engine with C++ during a ten-week university project. We designed it primarily for blind players, using sound to communicate movement, threats and the environment.",
    challenge:
      "We needed players to locate an enemy and judge the edge of a rooftop without seeing either.",
    systems: [
      {
        title: 'Audio as navigation',
        description:
          'Directional ambient landmarks such as a road, forest and waterfall, together with changes in wind, help communicate orientation and environmental boundaries.',
      },
      {
        title: 'Enemy presence and danger',
        description:
          "The monster's breathing, footsteps and roars, along with a heartbeat, give players clues about its direction and proximity.",
      },
      {
        title: 'Action without a visual HUD',
        description:
          "Players move and shoot using audio feedback to judge their surroundings and actions.",
      },
    ],
    notes: [
      'I originated the concept and shared development responsibilities with one other developer.',
    ],
    links: [],
    featured: false,
  },
  {
    slug: 'grim-farmlore',
    coverImage: "media/grim-farmlore/cover.png",
    coverAlt: "Grim Farmlore project cover artwork",
    teamSize: 3,
    projectBackground: {
      "subtitle": "RPG - University - 5 weeks",
      "idea": "We wanted to combine a farming simulator with a dark fantasy RPG in which players gradually uncover the story of a cursed farm.",
      "concept": "Players cultivate a farm, explore surrounding areas, fight enemies and choose how to respond in conversations.",
      "myRole": "I was responsible for the main menu, dialogue system and interactable objects. I also wrote the story used in dialogues, integrated visual and audio effects and managed the scene structure."
    },
    gallery: [
      {
        "title": "Main Menu Implementation",
        "description": "I designed and programmed the main menu, including its layout, buttons, transitions, sound effects and localization.",
        "url": "media/grim-farmlore/main-menu.gif",
        "alt": "Main Menu Implementation"
      },
      {
        "title": "Settings Panel Development",
        "description": "I programmed the settings panel with audio sliders, graphics quality and language selection. Custom Unity scripts save these preferences and apply them in later sessions.",
        "url": "media/grim-farmlore/settings.png",
        "alt": "Settings Panel Development"
      },
      {
        "title": "Dialogue System with Ink Integration",
        "description": "I integrated Ink with Unity to create branching conversations. Player choices affect dialogue and can update the game state.",
        "url": "media/grim-farmlore/dialogue.png",
        "alt": "Dialogue System with Ink Integration"
      },
      {
        "title": "Randomized Spawning System",
        "description": "I programmed a system that randomly spawns enemies and objects within configurable areas, with settings for spawn frequency, movement and combat statistics.",
        "url": "media/grim-farmlore/spawning.png",
        "alt": "Randomized Spawning System"
      }
    ],

    title: 'Grim Farmlore',
    category: 'game',
    visual: 'farmlore',
    eyebrow: 'Dark fantasy · Farming RPG · University project',
    timeframe: '5-week university project',
    role: 'Gameplay, UI & dialogue programming · Three-person team',
    stack: ['Unity', 'C#', 'Ink', 'Android'],
    summary: "A dark fantasy farming RPG for Android. I programmed dialogue, menus, interactions and spawning systems in a three-person university team.",
    lead:
      "Manage a cursed farm, talk to villagers and explore a dark forest.",
    context:
      "We developed Grim Farmlore for Android in Unity during a five-week university project. Players manage a cursed farm, talk to characters and encounter enemies in a pixel-art world.",
    challenge:
      "My work included connecting interactions, dialogue choices and scene changes so the player could move between areas and talk to characters.",
    systems: [
      {
        title: 'Dialogue and narrative integration',
        description:
          'I integrated the Ink dialogue system with Unity and worked on dialogue/story content and interactions with NPCs.',
      },
      {
        title: 'Interactive game world',
        description:
          'I implemented and refined interactions involving doors, beds, character conversations, and visibility effects such as roof fading.',
      },
      {
        title: 'Scene and gameplay flow',
        description:
          'My contributions included scene layout and management, randomized enemy spawning, main-menu behavior and effects, audio integration, and bug fixing.',
      },
    ],
    notes: [
      'Created for Android using Unity and C#.',
      'The gallery includes original interface and implementation captures.',
    ],
    links: [],
    featured: false,
  },
  {
    slug: 'tic-tac-toe',
    coverImage: "media/tic-tac-toe/cover.gif",
    coverAlt: "Tic Tac Toe project cover artwork",
    teamSize: 1,
    projectBackground: {
      "subtitle": "Puzzle - University - 2 Weeks",
      "idea": "I chose a Space Party theme and used animation and sound to give the game a distinct look without changing the rules of Tic-Tac-Toe.",
      "concept": "The game uses a space-themed interface with animated transitions between menus and game states.",
      "myRole": "I designed and developed the entire game myself, using Unity and Photoshop."
    },
    gallery: [
      {
        "title": "UI Animation & Game Logic Integration in Unity",
        "description": "I used Unity's Animator and Timeline to connect interface animations to game states such as choosing a side, ending a match and restarting. Custom game state logic controls which panels appear.",
        "url": "media/tic-tac-toe/ui-animation.jpg",
        "alt": "UI Animation & Game Logic Integration in Unity"
      },
      {
        "title": "Main Menu Screen – UI Setup & Player Selection",
        "description": "I designed the side selection screen and scripted how the player's choice initializes the game state. Unity's Animator controls the transitions.",
        "url": "media/tic-tac-toe/main-menu.png",
        "alt": "Main Menu Screen – UI Setup & Player Selection"
      }
    ],

    title: 'Tic Tac Toe',
    category: 'game',
    visual: 'tictactoe',
    eyebrow: 'Unity · Mobile UI · University project',
    timeframe: '2-week university project',
    role: 'Solo developer · Concept to completion',
    stack: ['Unity', 'C#', 'Photoshop'],
    summary: "A mobile-friendly Tic-Tac-Toe game with a space theme and animated menus. I developed it in Unity and made the artwork in Photoshop.",
    lead:
      "A two-week solo project about game logic and animated mobile interfaces.",
    context:
      "I made this game during a two-week university assignment, using Unity for gameplay and the interface and Photoshop for the artwork.",
    challenge:
      "I wanted to make a familiar board game work on mobile, with animations that respond to each change in game state.",
    systems: [
      { title: 'Gameplay implementation', description: "I programmed the game rules and interface logic in Unity." },
      { title: 'Visual system', description: "I created the space-themed artwork in Photoshop and animated the interface in Unity." },
    ],
    notes: [],
    links: [],
    featured: false,
  },

  {
    slug: 'ninja-frog-saga',
    title: 'Ninja Frog Adventure Saga',
    category: 'game',
    visual: 'frog',
    eyebrow: '2D platformer · Solo university project',
    timeframe: 'Early university coursework · 2024',
    role: 'Solo developer',
    stack: ['Unity', '2D', 'HTML5'],
    summary: 'An early solo Unity platformer starring an agile ninja frog, with traps and grappling-hook movement.',
    lead: "A 2D platformer with traps and a grappling hook.",
    context: "I made this Unity platformer early in my studies at Stockholm University. The incomplete prototype is playable in the browser.",
    challenge: "I wanted to explore movement and how a grappling hook could help players navigate obstacles.",
    systems: [
      { title: 'Platform navigation', description: 'Guide the frog over platforms and around hazards and traps.' },
      { title: 'Agile traversal', description: "The grappling hook gives the frog another way to move through the level." },
    ],
    notes: [
      'The illustration shown here is representative artwork, not an in-game screenshot.',
    ],
    links: [{ label: 'Play in browser', href: 'https://ruscemp.itch.io/ninja-frog-saga', primary: true }],
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
