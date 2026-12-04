/* =========================================================
   3D Card Studio — Dynamic Themes & Full Configuration Schema
   ========================================================= */
(function () {
  const THEMES = {
    'royal-jungle': {
      id: 'royal-jungle',
      name: 'Royal Jungle Birthday',
      emoji: '👑',
      bgDeep: '#050b1b',
      bgMid: '#0e224b',
      accent: '#f5c34b',
      accentBright: '#fff4c4',
      accentDeep: '#c9861b',
      secondary: '#2f7ae5',
      balloons: ['#1d63d6', '#f4be3c', '#fcf6e8', '#3684f2', '#e5a422'],
      confetti: ['#ffd24c', '#2b76e8', '#fff4d1', '#ff6e89', '#45d48a'],
      leafColors: ['#1c633d', '#267d4d', '#359660', '#164a2e'],
      cakeStyle: 'safari',
      cakeTier: '#fff8ea',
      cakeDrip: '#f9d16b',
      defaultSoundtrack: 'happy-birthday',
      defaults: {
        greeting: 'Happy 2nd Birthday',
        eyebrow: 'CELEBRATING TWO MAGICAL YEARS',
        subtitle: 'Our Little Prince • Enchanted Jungle Celebration',
        heroNumber: '2',
        cakeEnabled: true,
        crownEnabled: true,
        foliageEnabled: true,
        balloonsEnabled: true
      }
    },
    'princess-rose': {
      id: 'princess-rose',
      name: 'Enchanted Rose & Gold',
      emoji: '🌸',
      bgDeep: '#1a071c',
      bgMid: '#3a113c',
      accent: '#f7b7c8',
      accentBright: '#fff0f5',
      accentDeep: '#c95c82',
      secondary: '#f5c869',
      balloons: ['#f06292', '#f7c96b', '#fff5f8', '#ba68c8', '#ff8fb1'],
      confetti: ['#ff8fb1', '#ffe082', '#fff0f5', '#ce93d8', '#ff5c8d'],
      leafColors: ['#8c2d5e', '#b5467d', '#d972a3', '#661c43'],
      cakeStyle: 'berry',
      cakeTier: '#fff5f8',
      cakeDrip: '#f48fb1',
      defaultSoundtrack: 'happy-birthday',
      defaults: {
        greeting: 'Happy Birthday',
        eyebrow: 'A ROYAL FAIRYTALE CELEBRATION',
        subtitle: 'Sparkle, Magic & Sweetest Dreams',
        heroNumber: '1',
        cakeEnabled: true,
        crownEnabled: true,
        foliageEnabled: true,
        balloonsEnabled: true
      }
    },
    'starry-anniversary': {
      id: 'starry-anniversary',
      name: 'Starlight Anniversary & Wedding',
      emoji: '💍',
      bgDeep: '#090910',
      bgMid: '#1d192b',
      accent: '#f2cb72',
      accentBright: '#fff7de',
      accentDeep: '#b88628',
      secondary: '#e85d75',
      balloons: ['#f2cb72', '#fff8e7', '#e85d75', '#d9a441', '#f7d9c4'],
      confetti: ['#f2cb72', '#fff7de', '#ff758f', '#e0b0ff', '#ffffff'],
      leafColors: ['#2a5c45', '#3d7a5e', '#c9a24b', '#1c4030'],
      cakeStyle: 'elegant',
      cakeTier: '#fffaf0',
      cakeDrip: '#e8be5a',
      defaultSoundtrack: 'dreamy-waltz',
      defaults: {
        greeting: 'Happy Anniversary',
        eyebrow: 'CELEBRATING TIMELESS LOVE',
        subtitle: 'Every Year Together Shines Brighter',
        heroNumber: '♥',
        cakeEnabled: true,
        crownEnabled: false,
        foliageEnabled: true,
        balloonsEnabled: true
      }
    },
    'baby-shower': {
      id: 'baby-shower',
      name: 'Dreamy Starlight Baby',
      emoji: '🧸',
      bgDeep: '#081826',
      bgMid: '#133552',
      accent: '#ffd875',
      accentBright: '#fff8db',
      accentDeep: '#d49a2a',
      secondary: '#69c9ff',
      balloons: ['#74ccff', '#ffd875', '#ffffff', '#8ee6c2', '#ffb7ce'],
      confetti: ['#74ccff', '#ffd875', '#ffffff', '#8ee6c2', '#ffb7ce'],
      leafColors: ['#2c7a6b', '#419e8b', '#69bfa9', '#1e574c'],
      cakeStyle: 'safari',
      cakeTier: '#fffcf5',
      cakeDrip: '#8ad4ff',
      defaultSoundtrack: 'dreamy-waltz',
      defaults: {
        greeting: 'Welcome Little Star',
        eyebrow: 'A SWEET NEW CHAPTER BEGINS',
        subtitle: 'Tiny Hands, Big Dreams & Endless Cuddles',
        heroNumber: '★',
        cakeEnabled: true,
        crownEnabled: true,
        foliageEnabled: false,
        balloonsEnabled: true
      }
    },
    'festive-gala': {
      id: 'festive-gala',
      name: 'Grand Festive Milestone',
      emoji: '🎆',
      bgDeep: '#1a060b',
      bgMid: '#3d0d18',
      accent: '#ffc947',
      accentBright: '#fff4c2',
      accentDeep: '#c97a0e',
      secondary: '#ff6b35',
      balloons: ['#ffc947', '#e63946', '#ff8c42', '#fff3c4', '#d99a1e'],
      confetti: ['#ffc947', '#ff6b35', '#fff4c2', '#ff3b6b', '#4df0a6'],
      leafColors: ['#1f6e3f', '#2f8f53', '#d99a1e', '#174f2d'],
      cakeStyle: 'elegant',
      cakeTier: '#fff7e8',
      cakeDrip: '#f5a623',
      defaultSoundtrack: 'celebration-chimes',
      defaults: {
        greeting: 'Congratulations',
        eyebrow: 'CELEBRATING A BRIGHT MILESTONE',
        subtitle: 'Joy, Prosperity & Golden Memories Ahead',
        heroNumber: '★',
        cakeEnabled: true,
        crownEnabled: true,
        foliageEnabled: true,
        balloonsEnabled: true
      }
    }
  };

  function createDefaultConfig(themeId = 'royal-jungle') {
    const t = THEMES[themeId] || THEMES['royal-jungle'];
    return {
      version: 2,
      slug: '',
      themeId: t.id,
      recipientName: 'Nithik Prabu',
      greeting: t.defaults.greeting,
      eyebrow: t.defaults.eyebrow,
      subtitle: t.defaults.subtitle,
      heroNumber: t.defaults.heroNumber,
      dateBadge: 'DEC 2026 • CELEBRATION',
      insideQuote: '“May your path forever shine with joy, curiosity, courage, and the warmest blessings.”',
      wishTitle: 'Dear Nithik Prabu,',
      wishBody: 'Watching you shine has been the greatest gift of our lives. May your days always sparkle with laughter, fearless adventures, sweet surprises, and boundless blessings!',
      wishSign: '— With Endless Love, Your Whole Family 💛',
      soundtrack: t.defaultSoundtrack,
      movieDuration: 75,
      colors: {
        bgDeep: t.bgDeep,
        bgMid: t.bgMid,
        accent: t.accent,
        accentBright: t.accentBright,
        accentDeep: t.accentDeep,
        secondary: t.secondary
      },
      features: {
        showCover: true,
        showCake: t.defaults.cakeEnabled,
        showBalloons: t.defaults.balloonsEnabled,
        showCrown: t.defaults.crownEnabled,
        showFoliage: t.defaults.foliageEnabled,
        enableLikes: true
      },
      chapters: [
        {
          pill: 'Stage',
          kicker: 'CHAPTER I • GRAND REVEAL',
          title: 'A Starlight Celebration Begins',
          text: 'Welcome to an enchanted 3D celebration crafted with love beneath the golden stars.'
        },
        {
          pill: 'Memories',
          kicker: 'CHAPTER II • SWEETEST MOMENTS',
          title: 'Precious Milestones & Smiles',
          text: 'Every giggle, sparkle, and unforgettable memory treasured forever.'
        },
        {
          pill: 'Family',
          kicker: 'CHAPTER III • HEART OF OUR HOME',
          title: 'Wrapped in Endless Love',
          text: 'Surrounded by the warmest hugs from everyone who cherishes you.'
        },
        {
          pill: 'Highlights',
          kicker: 'CHAPTER IV • SHINING BRIGHT',
          title: 'Joyful Adventures Ahead',
          text: 'Bold, radiant, and ready for an extraordinary new chapter.'
        },
        {
          pill: 'Wish 🎂',
          kicker: 'CHAPTER V • MAKE A WISH',
          title: 'Make a Special Wish!',
          text: 'Tap the cake, press Space, or blow into your mic to blow out the glowing candle!'
        }
      ],
      heroPhoto: null, // { src, w, h, aspect, title, caption }
      photos: [],      // [{ id, chapter: 2|3|4, title, caption, src, w, h, aspect }]
      videos: []       // [{ title, subtitle, src }]
    };
  }

  function createNithikDemoConfig() {
    const cfg = createDefaultConfig('royal-jungle');
    cfg.recipientName = 'Nithik Prabu';
    cfg.greeting = 'Happy 2nd Birthday';
    cfg.eyebrow = 'CELEBRATING TWO MAGICAL YEARS';
    cfg.subtitle = 'Our Little Prince • Enchanted Jungle Celebration';
    cfg.heroNumber = '2';
    cfg.dateBadge = 'EST. DEC 2024 • TURNING 2';
    cfg.wishTitle = 'Dear Nithik Prabu,';
    cfg.wishBody = 'Watching you grow over these two wondrous years has been the greatest gift of our lives. May your days always sparkle with laughter, fearless adventures, sweet surprises, and boundless blessings. Happy 2nd Birthday, our little prince!';
    cfg.wishSign = '— With Endless Love, Your Whole Family 💛';
    cfg.chapters = [
      { pill: 'Stage', kicker: 'CHAPTER I • GRAND REVEAL', title: 'The Little Prince Turns Two', text: 'Welcome to Nithik Prabu’s enchanted royal jungle celebration beneath the golden starlight.' },
      { pill: 'Miracle', kicker: 'CHAPTER II • PRECIOUS BEGINNINGS', title: 'From Tiny Miracle to Brightest Smile', text: 'Two unforgettable years of sleepy newborn cuddles, curious eyes, first rides, and endless giggles.' },
      { pill: 'Family', kicker: 'CHAPTER III • HEART OF OUR HOME', title: 'Wrapped in Endless Family Love', text: 'Surrounded by the warmest hugs from Appa, Amma, Big Sister, and everyone who treasures you.' },
      { pill: 'Rockstar', kicker: 'CHAPTER IV • GROWING SO BRIGHT', title: 'Our Little Prince & Rockstar', text: 'Royal bow-tie charm, cool sunglasses swag, and fearless tiny footsteps exploring the world.' },
      { pill: 'Wish 🎂', kicker: 'CHAPTER V • BIRTHDAY WISH FINALE', title: 'Make a Wish, Nithik Prabu!', text: 'Tap the birthday cake, press Space, or blow into your mic to blow out the glowing "2" candle!' }
    ];

    const mems = window.NITHIK_MEMORIES || [];
    const hero = mems.find((m) => m.id === 'hero');
    if (hero) cfg.heroPhoto = Object.assign({}, hero);
    cfg.photos = mems.filter((m) => m.id !== 'hero').map((m) => Object.assign({}, m));
    return cfg;
  }

  function hexToRgbStr(hex) {
    const clean = String(hex || '#f5c34b').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    const num = parseInt(full, 16) || 0xf5c34b;
    return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
  }

  function applyCssTheme(config) {
    const root = document.documentElement;
    const t = THEMES[config.themeId] || THEMES['royal-jungle'];
    const c = Object.assign({}, t, config.colors || {});
    root.style.setProperty('--bg-deep', c.bgDeep || t.bgDeep);
    root.style.setProperty('--bg-navy', c.bgMid || t.bgMid);
    root.style.setProperty('--gold', c.accent || t.accent);
    root.style.setProperty('--gold-bright', c.accentBright || t.accentBright);
    root.style.setProperty('--gold-deep', c.accentDeep || t.accentDeep);
    root.style.setProperty('--sapphire', c.secondary || t.secondary);
    root.style.setProperty('--accent-rgb', hexToRgbStr(c.accent || t.accent));
    root.style.setProperty('--bg-mid-rgb', hexToRgbStr(c.bgMid || t.bgMid));
  }

  window.CARD_STUDIO_THEMES = {
    THEMES,
    createDefaultConfig,
    createNithikDemoConfig,
    applyCssTheme
  };
})();
