/* =========================================================
   3D Celebration Card & 4K Video Studio — V2 Pro
   8 Bespoke Function Scene Packs + Full Tamil (தமிழ்) /
   English / Bilingual Dictionary + Invitation/RSVP Schema!
   ========================================================= */
(function () {
  const I18N = {
    en: {
      topBanner: 'A Royal 3D Keepsake Card',
      openMovie: 'Open 3D Card & Play Movie',
      explore3d: 'Explore 3D',
      likeBless: 'Like & Bless',
      loved: 'Loved!',
      wishes: 'Wishes',
      videos: 'Videos',
      views: 'views',
      rsvpBtn: 'RSVP & Venue',
      rsvpAction: 'Confirm Attendance (RSVP)',
      mapsBtn: 'View Venue on Google Maps',
      countdownDays: 'Days', countdownHrs: 'Hrs', countdownMin: 'Min', countdownSec: 'Sec',
      music: 'Music', fireworks: 'Fireworks', record: 'Record',
      sendLike: '❤️ Send Like', moreFw: '🎇 Fireworks', resetRitual: '🔄 Replay Ritual',
      leaveWish: '✍️ Leave a Blessing', sendWishBtn: 'Send Wish & ❤️ Like',
      rituals: {
        cake: 'Blow Out Candle & Make a Wish!',
        mandap: 'Shower Blessings & Rose Petals!',
        rings: 'Release Glowing Sky Lanterns!',
        cradle: 'Shower Golden Star Blessings!',
        home: 'Light the Brass Kuthuvilakku Lamp!',
        diyas: 'Light All Diyas & Sky Fireworks!',
        tree: 'Light Up the Tree & Fireworks!',
        ribbon: 'Cut the Grand Opening Ribbon!'
      }
    },
    ta: {
      topBanner: 'சிறப்பு 3D நினைவு & அழைப்பிதழ் அட்டை',
      openMovie: '3D கார்டு திற & வீடியோ பார்',
      explore3d: '3D உலகம் பார்',
      likeBless: 'விருப்பம் & வாழ்த்து',
      loved: 'வாழ்த்தப்பட்டது!',
      wishes: 'வாழ்த்துகள்',
      videos: 'வீடியோ',
      views: 'பார்வைகள்',
      rsvpBtn: 'இடம் & RSVP',
      rsvpAction: 'வருகிறேன் (RSVP பதிவு)',
      mapsBtn: 'விழா இடம் (Google Maps)',
      countdownDays: 'நாட்கள்', countdownHrs: 'மணி', countdownMin: 'நிமி', countdownSec: 'நொடி',
      music: 'இசை', fireworks: 'வாணவேடிக்கை', record: 'பதிவு',
      sendLike: '❤️ வாழ்த்துகிறேன்', moreFw: '🎇 வாணவேடிக்கை', resetRitual: '🔄 மீண்டும் செய்',
      leaveWish: '✍️ உங்கள் வாழ்த்து எழுதுங்கள்', sendWishBtn: 'வாழ்த்து & ❤️ அனுப்பு',
      rituals: {
        cake: 'மெழுகுவர்த்தி ஊதி வாழ்த்துங்கள்!',
        mandap: 'அட்சதை & மலர் தூவி வாழ்த்துங்கள்!',
        rings: 'வான விளக்குகளை பறக்க விடுங்கள்!',
        cradle: 'பொன் நட்சத்திர ஆசீர்வாதம் பொழியுங்கள்!',
        home: 'குத்துவிளக்கு ஏற்றி வாழ்த்துங்கள்!',
        diyas: 'தீபங்கள் ஏற்றி கொண்டாடுங்கள்!',
        tree: 'ஒளிமரத்தை ஏற்றி கொண்டாடுங்கள்!',
        ribbon: 'ரிப்பன் வெட்டித் திறந்து வையுங்கள்!'
      }
    }
  };

  function getLabels(lang) {
    if (lang === 'ta') return I18N.ta;
    if (lang === 'bilingual') {
      return {
        topBanner: '3D Celebration Keepsake • சிறப்பு 3D அழைப்பிதழ்',
        openMovie: 'Open 3D Card • 3D கார்டு திறக்க',
        explore3d: 'Explore 3D • 3D பார்',
        likeBless: 'Like • வாழ்த்து',
        loved: 'Loved • வாழ்த்தப்பட்டது!',
        wishes: 'Wishes • வாழ்த்துகள்',
        videos: 'Videos',
        views: 'views',
        rsvpBtn: 'Venue & RSVP • இடம்',
        rsvpAction: 'Confirm RSVP • வருகிறேன்',
        mapsBtn: 'Google Maps • விழா இடம்',
        countdownDays: 'Days', countdownHrs: 'Hrs', countdownMin: 'Min', countdownSec: 'Sec',
        music: 'Music', fireworks: 'Fireworks', record: 'Record',
        sendLike: '❤️ Like • வாழ்த்து', moreFw: '🎇 Fireworks', resetRitual: '🔄 Replay',
        leaveWish: '✍️ Leave a Wish • வாழ்த்து எழுதுங்கள்', sendWishBtn: 'Send Wish & ❤️ Like',
        rituals: {
          cake: 'Blow Candle • மெழுகுவர்த்தி ஊது!',
          mandap: 'Shower Petals • மலர் தூவி வாழ்த்து!',
          rings: 'Release Lanterns • வான விளக்கு ஏற்று!',
          cradle: 'Bless Baby • ஆசீர்வாதம் பொழி!',
          home: 'Light Kuthuvilakku • குத்துவிளக்கு ஏற்று!',
          diyas: 'Light Diyas • தீபம் ஏற்றி கொண்டாடு!',
          tree: 'Light Up Tree • ஒளிமரம் ஏற்று!',
          ribbon: 'Cut Ribbon • ரிப்பன் வெட்டித் திற!'
        }
      };
    }
    return I18N.en;
  }

  const THEMES = {
    'birthday': {
      id: 'birthday',
      nameEn: 'Royal Birthday',
      nameTa: 'பிறந்தநாள் விழா',
      emoji: '🎂',
      bgDeep: '#050b1b', bgMid: '#0e224b',
      accent: '#f5c34b', accentBright: '#fff4c4', accentDeep: '#c9861b', secondary: '#2f7ae5',
      balloons: ['#1d63d6', '#f4be3c', '#fcf6e8', '#3684f2', '#e5a422'],
      confetti: ['#ffd24c', '#2b76e8', '#fff4d1', '#ff6e89', '#45d48a'],
      leafColors: ['#1c633d', '#267d4d', '#359660', '#164a2e'],
      cakeStyle: 'safari', cakeTier: '#fff8ea', cakeDrip: '#f9d16b',
      blueprint: { stageStyle: 'fairy-arch', centerpiece: 'cake', particles: 'balloons', showCrown: true, showFoliage: true, invitationMode: false },
      defaultSoundtrack: 'happy-birthday',
      copy: {
        en: {
          recipient: 'Nithik Prabu', greeting: 'Happy 2nd Birthday', heroNumber: '2',
          eyebrow: 'CELEBRATING TWO MAGICAL YEARS', subtitle: 'Our Little Prince • Enchanted Jungle Celebration',
          dateBadge: 'DEC 2026 • TURNING 2',
          insideQuote: '“May your path forever shine with joy, curiosity, courage, and the warmest blessings.”',
          wishTitle: 'Dear Nithik Prabu,',
          wishBody: 'Watching you grow over these wondrous years has been the greatest gift of our lives. May your days always sparkle with laughter, fearless adventures, and boundless blessings!',
          wishSign: '— With Endless Love, Your Whole Family 💛'
        },
        ta: {
          recipient: 'நித்திக் பிரபு', greeting: 'இனிய 2வது பிறந்தநாள் நல்வாழ்த்துக்கள்', heroNumber: '2',
          eyebrow: 'மகிழ்ச்சியான இரண்டாம் ஆண்டு விழா', subtitle: 'எங்கள் செல்ல இளவரசன் • பிறந்தநாள் கொண்டாட்டம்',
          dateBadge: 'டிசம்பர் 2026 • 2வது பிறந்தநாள்',
          insideQuote: '“என்றென்றும் மகிழ்ச்சி, ஆரோக்கியம், அறிவு மற்றும் இறை ஆசீர்வாதத்துடன் நீடூழி வாழ்க!”',
          wishTitle: 'அன்புள்ள நித்திக் பிரபுவுக்கு,',
          wishBody: 'உனது புன்னகையும் மழலைப் பேச்சும் எங்கள் இல்லத்தை எப்போதும் ஒளிரச் செய்கின்றன. நீ எல்லா நலமும் வளமும் பெற்று நீடூழி வாழ இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்!',
          wishSign: '— என்றும் அன்புடன், உங்கள் குடும்பத்தினர் 💛'
        }
      }
    },

    'wedding': {
      id: 'wedding',
      nameEn: 'Wedding & Reception',
      nameTa: 'திருமணம் & வரவேற்பு',
      emoji: '💍',
      bgDeep: '#1b060d', bgMid: '#430f20',
      accent: '#f5c85c', accentBright: '#fff4cf', accentDeep: '#b87d14', secondary: '#e85d75',
      balloons: ['#f5c85c', '#fff4e4', '#e85d75', '#d99a26', '#ffd1dc'],
      confetti: ['#f5c85c', '#ff6b8b', '#fff5d6', '#ffa94d', '#ffffff'],
      leafColors: ['#1e6b3e', '#2f8a52', '#d49e2a', '#174f2d'],
      cakeStyle: 'elegant', cakeTier: '#fffaf0', cakeDrip: '#e8be5a',
      blueprint: { stageStyle: 'floral-mandap', centerpiece: 'mandap', particles: 'petals', showCrown: false, showFoliage: true, invitationMode: true },
      defaultSoundtrack: 'wedding-bells',
      copy: {
        en: {
          recipient: 'Karthik & Divya', greeting: 'Wedding Invitation', heroNumber: '♥',
          eyebrow: 'TOGETHER WITH THEIR FAMILIES', subtitle: 'Two Souls, One Beautiful Forever',
          dateBadge: 'SAVE THE DATE • DEC 2026',
          insideQuote: '“With the blessings of elders and the Almighty, we joyfully invite you to bless our new beginning.”',
          wishTitle: 'Dear Family & Friends,',
          wishBody: 'Your gracious presence and heartfelt blessings will make our wedding celebration truly unforgettable. Join us as we celebrate love, laughter, and forever!',
          wishSign: '— Warmly Invited by Both Families 💛'
        },
        ta: {
          recipient: 'கார்த்திக் ♥ திவ்யா', greeting: 'திருமண அழைப்பிதழ்', heroNumber: '♥',
          eyebrow: 'பெரியோர்கள் ஆசியுடன் இனிதே நடைபெறும்', subtitle: 'இரு மனங்கள் இணையும் இனிய திருமண வைபவம்',
          dateBadge: 'சுப முகூர்த்தம் • டிசம்பர் 2026',
          insideQuote: '“அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை பண்பும் பயனும் அது.”',
          wishTitle: 'அன்புள்ள உறவினர்கள் & நண்பர்களுக்கு,',
          wishBody: 'எங்கள் இல்லத் திருமண விழாவிற்கு தங்கள் குடும்பத்துடன் வருகை தந்து மணமக்களை வாழ்த்தி ஆசீர்வதிக்குமாறு அன்புடன் அழைக்கின்றோம்!',
          wishSign: '— அன்புடன் அழைக்கும் இருவீட்டார் 💛'
        }
      }
    },

    'anniversary': {
      id: 'anniversary',
      nameEn: 'Engagement & Anniversary',
      nameTa: 'நிச்சயதார்த்தம் & திருமண நாள்',
      emoji: '💎',
      bgDeep: '#12081c', bgMid: '#2e1342',
      accent: '#f7c96b', accentBright: '#fff4d6', accentDeep: '#c28522', secondary: '#ff7aa2',
      balloons: ['#f7c96b', '#ff85a9', '#fff5f8', '#c882e8', '#ffd88a'],
      confetti: ['#f7c96b', '#ff7aa2', '#fff5f8', '#e0aaff', '#ffffff'],
      leafColors: ['#7d2957', '#a83c75', '#d972a3', '#591a3d'],
      cakeStyle: 'berry', cakeTier: '#fff5f8', cakeDrip: '#f48fb1',
      blueprint: { stageStyle: 'fairy-arch', centerpiece: 'rings', particles: 'lanterns', showCrown: false, showFoliage: true, invitationMode: false },
      defaultSoundtrack: 'dreamy-waltz',
      copy: {
        en: {
          recipient: 'Prabu & Priya', greeting: 'Happy 25th Anniversary', heroNumber: '25',
          eyebrow: 'SILVER JUBILEE OF LOVE', subtitle: '25 Years of Grace, Trust & Golden Memories',
          dateBadge: '25 GOLDEN YEARS TOGETHER',
          insideQuote: '“Here is to every memory we have treasured and every bright tomorrow hand in hand.”',
          wishTitle: 'Celebrating 25 Years,',
          wishBody: 'Twenty-five radiant years of love, partnership, and family joy. Wishing you endless health, peace, and many more cherished milestones together!',
          wishSign: '— With All Our Love 💎💛'
        },
        ta: {
          recipient: 'பிரபு ♥ பிரியா', greeting: 'இனிய 25வது திருமண நாள் நல்வாழ்த்துக்கள்', heroNumber: '25',
          eyebrow: 'வெள்ளிவிழா அன்பின் கொண்டாட்டம்', subtitle: '25 ஆண்டு கால அன்பு, நம்பிக்கை & இனிய நினைவுகள்',
          dateBadge: '25 ஆண்டுகள் இனிதே நிறைவு',
          insideQuote: '“இணைபிரியா அன்புடன் என்றென்றும் இனிமையாக வாழ்க!”',
          wishTitle: 'அன்புள்ள தம்பதியருக்கு,',
          wishBody: 'இருபத்தைந்து ஆண்டுகள் அன்பும் புரிதலும் நிறைந்த இல்லற வாழ்வை நிறைவு செய்யும் உங்களுக்கு மனமார்ந்த திருமண நாள் நல்வாழ்த்துக்கள்!',
          wishSign: '— நெஞ்சார்ந்த அன்புடன், குடும்பத்தினர் 💎💛'
        }
      }
    },

    'baby': {
      id: 'baby',
      nameEn: 'Baby Shower / Naming / Baptism',
      nameTa: 'வளைகாப்பு / பெயர் சூட்டு / திருமுழுக்கு',
      emoji: '🧸',
      bgDeep: '#071726', bgMid: '#123554',
      accent: '#ffd875', accentBright: '#fff9de', accentDeep: '#d49a2a', secondary: '#69c9ff',
      balloons: ['#74ccff', '#ffd875', '#ffffff', '#8ee6c2', '#ffb7ce'],
      confetti: ['#74ccff', '#ffd875', '#ffffff', '#8ee6c2', '#ffb7ce'],
      leafColors: ['#2c7a6b', '#419e8b', '#69bfa9', '#1e574c'],
      cakeStyle: 'safari', cakeTier: '#fffcf5', cakeDrip: '#8ad4ff',
      blueprint: { stageStyle: 'cathedral-gold', centerpiece: 'cradle', particles: 'balloons', showCrown: true, showFoliage: false, invitationMode: true },
      defaultSoundtrack: 'dreamy-waltz',
      copy: {
        en: {
          recipient: 'Little Angel', greeting: 'Baby Naming & Blessing', heroNumber: '★',
          eyebrow: 'A SWEET NEW STAR ARRIVES', subtitle: 'Tiny Hands, Endless Wonder & Heavenly Grace',
          dateBadge: 'BLESSING CEREMONY • 2026',
          insideQuote: '“Every child is a fresh miracle sent with love and light from above.”',
          wishTitle: 'Welcome Little Star,',
          wishBody: 'We warmly invite you to shower our precious bundle of joy with love, prayers, and warm wishes as we celebrate this sacred milestone.',
          wishSign: '— With Gratitude & Joy 🧸✨'
        },
        ta: {
          recipient: 'எங்கள் செல்லக்குட்டி', greeting: 'வளைகாப்பு & பெயர் சூட்டு விழா', heroNumber: '★',
          eyebrow: 'இல்லத்தில் மலர்ந்த இனிய நட்சத்திரம்', subtitle: 'மழலைச் சிரிப்பு & இறை ஆசீர்வாத விழா',
          dateBadge: 'நல்விழா அழைப்பிதழ் • 2026',
          insideQuote: '“குழலினிது யாழினிது என்பதம் மக்கள் மழலைச்சொல் கேளாதவர்.”',
          wishTitle: 'அன்புள்ள உறவுகளே,',
          wishBody: 'எங்கள் இல்லத்தின் புதிய செல்லத்திற்கு உங்கள் அன்பும் ஆசீர்வாதமும் வழங்க விழாவிற்கு வருகை தருமாறு அன்புடன் அழைக்கிறோம்!',
          wishSign: '— அன்புடன், பெற்றோர் & குடும்பத்தினர் 🧸✨'
        }
      }
    },

    'housewarming': {
      id: 'housewarming',
      nameEn: 'Housewarming',
      nameTa: 'புதுமனை புகுவிழா',
      emoji: '🏡',
      bgDeep: '#120a04', bgMid: '#361f0a',
      accent: '#ffca4f', accentBright: '#fff4cf', accentDeep: '#c78214', secondary: '#34a86c',
      balloons: ['#ffca4f', '#fff3d1', '#34a86c', '#ff944d', '#e5a422'],
      confetti: ['#ffca4f', '#ff944d', '#34a86c', '#fff4cf', '#ff6b6b'],
      leafColors: ['#1e6e3e', '#2f8f53', '#49a86d', '#144d2a'],
      cakeStyle: 'elegant', cakeTier: '#fff8ea', cakeDrip: '#f5b93b',
      blueprint: { stageStyle: 'floral-mandap', centerpiece: 'home', particles: 'petals', showCrown: false, showFoliage: true, invitationMode: true },
      defaultSoundtrack: 'wedding-bells',
      copy: {
        en: {
          recipient: 'Our Dream Home', greeting: 'Housewarming Invitation', heroNumber: '★',
          eyebrow: 'GRIHA PRAVESH CEREMONY', subtitle: 'New Walls, Warm Hearts & Endless Prosperity',
          dateBadge: 'AUSPICIOUS MORNING • 2026',
          insideQuote: '“May this home forever overflow with peace, laughter, abundance, and warm hospitality.”',
          wishTitle: 'Welcome to Our New Home,',
          wishBody: 'With immense joy and gratitude, we invite you and your family to grace our Housewarming Ceremony and bless our new beginning!',
          wishSign: '— Warmly Inviting You, Our Family 🏡🪔'
        },
        ta: {
          recipient: 'எங்கள் கனவு இல்லம்', greeting: 'புதுமனை புகுவிழா அழைப்பிதழ்', heroNumber: '★',
          eyebrow: 'மங்களகரமான இல்லத் திறப்பு விழா', subtitle: 'அமைதி, வளம் & மகிழ்ச்சி நிறைந்த புதிய இல்லம்',
          dateBadge: 'சுப நேரம் • 2026',
          insideQuote: '“இல்லம் செழிக்க, இன்பம் பெருக, என்றும் மங்களம் தழைத்தோங்கட்டும்!”',
          wishTitle: 'அன்புள்ள உறவினர்கள் & நண்பர்களே,',
          wishBody: 'எங்கள் புதிய இல்லத்தின் புதுமனை புகுவிழாவிற்கு தங்கள் குடும்பத்துடன் வருகை தந்து சிறப்பிக்குமாறு அன்புடன் அழைக்கின்றோம்!',
          wishSign: '— அன்புடன் அழைக்கும் குடும்பத்தினர் 🏡🪔'
        }
      }
    },

    'festival': {
      id: 'festival',
      nameEn: 'Diwali / Pongal / Festivals',
      nameTa: 'தீபாவளி / பொங்கல் / பண்டிகை',
      emoji: '🪔',
      bgDeep: '#1a0608', bgMid: '#420f17',
      accent: '#ffc83d', accentBright: '#fff4c2', accentDeep: '#c9760c', secondary: '#ff6b35',
      balloons: ['#ffc83d', '#ff6b35', '#e63946', '#fff3c4', '#ff9f1c'],
      confetti: ['#ffc83d', '#ff6b35', '#fff4c2', '#ff3b6b', '#4df0a6'],
      leafColors: ['#1f6e3f', '#2f8f53', '#d99a1e', '#174f2d'],
      cakeStyle: 'elegant', cakeTier: '#fff7e8', cakeDrip: '#f5a623',
      blueprint: { stageStyle: 'floral-mandap', centerpiece: 'diyas', particles: 'lanterns', showCrown: false, showFoliage: true, invitationMode: false },
      defaultSoundtrack: 'celebration-chimes',
      copy: {
        en: {
          recipient: 'Dear Family & Friends', greeting: 'Happy Deepavali', heroNumber: '★',
          eyebrow: 'FESTIVAL OF LIGHTS & PROSPERITY', subtitle: 'Sparkling Diyas, Sweet Joy & Bright New Hopes',
          dateBadge: 'FESTIVE GREETINGS • 2026',
          insideQuote: '“May the glow of a thousand golden diyas brighten your home with peace and abundance.”',
          wishTitle: 'Warm Festive Wishes,',
          wishBody: 'Wishing you and your loved ones a radiant, prosperous, and joyful festival filled with health, happiness, and sparkling celebrations!',
          wishSign: '— Warm Wishes from Our Family 🪔✨'
        },
        ta: {
          recipient: 'அன்பு உறவுகளுக்கு', greeting: 'இனிய தீபாவளி & பொங்கல் நல்வாழ்த்துக்கள்', heroNumber: '★',
          eyebrow: 'ஒளிமயமான திருநாள் நல்வாழ்த்துக்கள்', subtitle: 'இன்பம், வளம் & ஒளி பொங்கும் இனிய பண்டிகை',
          dateBadge: 'திருநாள் வாழ்த்து • 2026',
          insideQuote: '“இருள் நீங்கி ஒளி பிறக்க, இல்லந்தோறும் மகிழ்ச்சியும் வளமும் பொங்கட்டும்!”',
          wishTitle: 'அன்புள்ள அனைவருக்கும்,',
          wishBody: 'உங்களுக்கும் உங்கள் குடும்பத்தினருக்கும் மகிழ்ச்சி, ஆரோக்கியம் மற்றும் ஐஸ்வர்யம் நிறைந்த இனிய பண்டிகை நல்வாழ்த்துக்கள்!',
          wishSign: '— இனிய வாழ்த்துகளுடன், எங்கள் குடும்பம் 🪔✨'
        }
      }
    },

    'christmas': {
      id: 'christmas',
      nameEn: 'Christmas & New Year',
      nameTa: 'கிறிஸ்துமஸ் & புத்தாண்டு',
      emoji: '🎄',
      bgDeep: '#04121b', bgMid: '#0b2c3d',
      accent: '#ffd45c', accentBright: '#fff8d6', accentDeep: '#c78c18', secondary: '#e63946',
      balloons: ['#e63946', '#ffd45c', '#ffffff', '#2a9d5c', '#74c0fc'],
      confetti: ['#ffd45c', '#e63946', '#ffffff', '#38d39f', '#74c0fc'],
      leafColors: ['#165b33', '#237a47', '#2f9659', '#0e4224'],
      cakeStyle: 'berry', cakeTier: '#fffaf5', cakeDrip: '#e63946',
      blueprint: { stageStyle: 'fairy-arch', centerpiece: 'tree', particles: 'snow', showCrown: false, showFoliage: false, invitationMode: false },
      defaultSoundtrack: 'celebration-chimes',
      copy: {
        en: {
          recipient: 'Everyone We Love', greeting: 'Merry Christmas & Happy 2027', heroNumber: '27',
          eyebrow: 'SEASON OF PEACE, JOY & MIRACLES', subtitle: 'Starlit Snowfall, Warm Hearts & Bright New Year',
          dateBadge: 'DEC 2026 • WELCOME 2027',
          insideQuote: '“May the wonder of Christmas and the promise of a brand-new year bless your home forever.”',
          wishTitle: 'Season’s Greetings,',
          wishBody: 'Sending you warm Christmas cheer and brightest wishes for a healthy, peaceful, and extraordinary New Year filled with joy!',
          wishSign: '— With Love & Warmest Cheer 🎄✨'
        },
        ta: {
          recipient: 'அன்பு நண்பர்கள் & உறவுகளுக்கு', greeting: 'இனிய கிறிஸ்துமஸ் & புத்தாண்டு வாழ்த்துக்கள்', heroNumber: '27',
          eyebrow: 'அமைதியும் மகிழ்ச்சியும் நிறைந்த திருநாள்', subtitle: 'புதிய நம்பிக்கைகளுடன் பிறக்கும் இனிய புத்தாண்டு',
          dateBadge: 'கிறிஸ்துமஸ் & புத்தாண்டு 2027',
          insideQuote: '“அன்பும் சமாதானமும் உங்கள் இல்லத்தில் என்றும் நிறைந்திருக்கட்டும்!”',
          wishTitle: 'அன்புள்ள அனைவருக்கும்,',
          wishBody: 'இனிய கிறிஸ்துமஸ் திருநாள் மற்றும் வளமான புத்தாண்டு நல்வாழ்த்துக்கள்! புதிய ஆண்டு உங்களுக்கு எல்லா வெற்றிகளையும் மகிழ்ச்சியையும் தரட்டும்!',
          wishSign: '— அன்புடன், எங்கள் குடும்பத்தினர் 🎄✨'
        }
      }
    },

    'launch': {
      id: 'launch',
      nameEn: 'Graduation & Grand Opening',
      nameTa: 'பட்டமளிப்பு & திறப்பு விழா',
      emoji: '🎓',
      bgDeep: '#070c1c', bgMid: '#152247',
      accent: '#f5c34b', accentBright: '#fff4c4', accentDeep: '#bd7c11', secondary: '#e63946',
      balloons: ['#f5c34b', '#e63946', '#ffffff', '#2f7ae5', '#ff9f1c'],
      confetti: ['#f5c34b', '#e63946', '#fff4c4', '#459bff', '#45d48a'],
      leafColors: ['#1b5e3a', '#2b7d50', '#c99326', '#14452b'],
      cakeStyle: 'elegant', cakeTier: '#fffaf0', cakeDrip: '#f5c34b',
      blueprint: { stageStyle: 'cathedral-gold', centerpiece: 'ribbon', particles: 'balloons', showCrown: true, showFoliage: false, invitationMode: true },
      defaultSoundtrack: 'celebration-chimes',
      copy: {
        en: {
          recipient: 'Grand Opening', greeting: 'You Are Cordially Invited', heroNumber: '★',
          eyebrow: 'CELEBRATING A PROUD MILESTONE', subtitle: 'New Horizons, Bold Dreams & Shining Success',
          dateBadge: 'INAUGURATION • 2026',
          insideQuote: '“Every great journey begins with courage, passion, and the support of wonderful people.”',
          wishTitle: 'Join Our Celebration,',
          wishBody: 'We are thrilled to invite you to celebrate this proud milestone with us. Tap the golden ribbon to inaugurate our brand-new chapter!',
          wishSign: '— Warm Regards & Gratitude 🎓✂️'
        },
        ta: {
          recipient: 'புதிய திறப்பு விழா', greeting: 'அன்புடன் அழைக்கிறோம்', heroNumber: '★',
          eyebrow: 'புதிய சாதனை & வெற்றிப் பயணம்', subtitle: 'திறப்பு விழா & மகிழ்ச்சியான மைல்கல்',
          dateBadge: 'திறப்பு விழா • 2026',
          insideQuote: '“முயற்சி திருவினையாக்கும் — உங்கள் ஆதரவுடன் புதிய சிகரத்தை நோக்கி!”',
          wishTitle: 'அன்புள்ள நண்பர்கள் & வாடிக்கையாளர்களே,',
          wishBody: 'எங்கள் புதிய நிறுவனத்தின் திறப்பு விழாவிற்கு நேரில் வருகை தந்து வாழ்த்திச் சிறப்பிக்குமாறு அன்புடன் அழைக்கின்றோம்!',
          wishSign: '— நன்றியுடன் அழைக்கும் நிர்வாகம் 🎓✂️'
        }
      }
    }
  };

  function getChaptersFor(themeId, lang, recipientName) {
    const isTa = lang === 'ta';
    const r = recipientName || (isTa ? 'சிறப்பு விருந்தினர்' : 'Our Star');
    if (isTa) {
      return [
        { pill: 'மேடை', kicker: 'அத்தியாயம் 1 • வரவேற்பு', title: `${r} — சிறப்பு 3D கொண்டாட்டம்`, text: 'பொன்னொளி & நட்சத்திரங்களுக்கு மத்தியில் அன்புடன் உருவாக்கப்பட்ட 3D விழா மேடை.' },
        { pill: 'நினைவுகள்', kicker: 'அத்தியாயம் 2 • பொன்னான தருணங்கள்', title: 'மறக்க முடியாத இனிய நினைவுகள்', text: 'ஒவ்வொரு புன்னகையும் அன்பின் அழகிய பதிவாக என்றும் நிலைத்திருக்கும்.' },
        { pill: 'குடும்பம்', kicker: 'அத்தியாயம் 3 • அன்பின் இல்லம்', title: 'குடும்ப அன்பும் ஆசீர்வாதமும்', text: 'அன்பு நிறைந்த உறவுகளின் வாழ்த்துகளும் இனிய தருணங்களும்.' },
        { pill: 'சிறப்புகள்', kicker: 'அத்தியாயம் 4 • ஒளிரும் தருணங்கள்', title: 'மகிழ்ச்சியும் பெருமையும்', text: 'புதிய சாதனைகளும் இனிய பயணங்களும் தொடர்ந்து ஒளிரட்டும்.' },
        { pill: 'வாழ்த்து ✨', kicker: 'அத்தியாயம் 5 • சிறப்பு தருணம்', title: 'மனமார்ந்த நல்வாழ்த்துக்கள்!', text: 'கீழே உள்ள பட்டனை அழுத்தி 3D சிறப்பு கொண்டாட்டத்தை தொடங்குங்கள்!' }
      ];
    }
    return [
      { pill: 'Stage', kicker: 'CHAPTER I • GRAND REVEAL', title: `${r} — Royal 3D Celebration`, text: 'Welcome to an enchanted 3D celebration crafted with love beneath the golden starlight.' },
      { pill: 'Memories', kicker: 'CHAPTER II • CHERISHED MOMENTS', title: 'Precious Milestones & Smiles', text: 'Every joyful smile and golden memory preserved forever.' },
      { pill: 'Family', kicker: 'CHAPTER III • HEART OF OUR HOME', title: 'Wrapped in Endless Love', text: 'Surrounded by the warmest blessings from everyone who treasures you.' },
      { pill: 'Highlights', kicker: 'CHAPTER IV • SHINING BRIGHT', title: 'Bright Adventures Ahead', text: 'Radiant moments and a wonderful new chapter unfolding.' },
      { pill: 'Celebrate ✨', kicker: 'CHAPTER V • INTERACTIVE FINALE', title: `Celebrate ${r}!`, text: 'Tap the interactive 3D centerpiece below to trigger the grand celebration!' }
    ];
  }

  function createDefaultConfig(themeId = 'birthday', lang = 'en') {
    const t = THEMES[themeId] || THEMES['birthday'];
    const copyLang = lang === 'ta' ? 'ta' : 'en';
    const cpy = t.copy[copyLang] || t.copy.en;
    const bp = t.blueprint;

    return {
      version: 3,
      slug: '',
      language: lang, // 'en' | 'ta' | 'bilingual'
      themeId: t.id,
      recipientName: cpy.recipient,
      greeting: cpy.greeting,
      eyebrow: cpy.eyebrow,
      subtitle: cpy.subtitle,
      heroNumber: cpy.heroNumber,
      dateBadge: cpy.dateBadge,
      insideQuote: cpy.insideQuote,
      wishTitle: cpy.wishTitle,
      wishBody: cpy.wishBody,
      wishSign: cpy.wishSign,
      soundtrack: t.defaultSoundtrack,
      customAudio: null, // { name, src }
      movieDuration: 75,
      colors: {
        bgDeep: t.bgDeep, bgMid: t.bgMid, accent: t.accent,
        accentBright: t.accentBright, accentDeep: t.accentDeep, secondary: t.secondary
      },
      scene3d: {
        stageStyle: bp.stageStyle,     // 'fairy-arch' | 'floral-mandap' | 'cathedral-gold'
        centerpiece: bp.centerpiece,   // 'cake' | 'mandap' | 'rings' | 'cradle' | 'home' | 'diyas' | 'tree' | 'ribbon'
        particles: bp.particles        // 'balloons' | 'petals' | 'lanterns' | 'snow' | 'stars'
      },
      features: {
        showCover: true,
        showCake: bp.centerpiece === 'cake',
        showBalloons: bp.particles === 'balloons',
        showCrown: bp.showCrown,
        showFoliage: bp.showFoliage,
        enableLikes: true
      },
      invitation: {
        enabled: !!bp.invitationMode,
        eventDate: '2026-12-20T18:30',
        venueName: copyLang === 'ta' ? 'ஸ்ரீ மஹால் திருமண மண்டபம்' : 'Royal Grand Pavilion Hall',
        venueAddress: copyLang === 'ta' ? 'அண்ணா சாலை, சென்னை - 600002' : '120 Golden Avenue, Chennai',
        mapsUrl: 'https://maps.google.com/?q=Chennai',
        scheduleText: copyLang === 'ta' ? 'வரவேற்பு: மாலை 6:30 மணி • முகூர்த்தம்: காலை 9:00 மணி' : 'Reception: 6:30 PM • Main Ceremony: 9:00 AM',
        enableRsvp: true
      },
      chapters: getChaptersFor(t.id, lang, cpy.recipient),
      heroPhoto: null,
      photos: [],
      videos: []
    };
  }

  function createNithikDemoConfig(lang = 'en') {
    const cfg = createDefaultConfig('birthday', lang);
    if (lang !== 'ta') {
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
    }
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
    const t = THEMES[config.themeId] || THEMES['birthday'];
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
    I18N,
    getLabels,
    getChaptersFor,
    createDefaultConfig,
    createNithikDemoConfig,
    applyCssTheme
  };
})();
