// ------------------------------------------------------------------
// All site content lives here. Edit this file to change what the
// website says — pages, filters, counts and detail views update
// automatically.
// ------------------------------------------------------------------

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-');
  return `${MONTHS[+m - 1]} ${d}, ${y}`;
};
export const monthLabel = (iso) => {
  const [y, m] = iso.split('-');
  return `${MONTHS_LONG[+m - 1]} ${y}`;
};

export const fmtScore = (s) => (s == null ? '—' : Number.isInteger(s) ? `${s}` : s.toFixed(1));

export const sortItems = (items, mode) => {
  const a = [...items];
  if (mode === 'oldest') return a.sort((x, y) => x.date.localeCompare(y.date));
  if (mode === 'az') return a.sort((x, y) => x.title.localeCompare(y.title));
  if (mode === 'score') return a.sort((x, y) => (y.score ?? -1) - (x.score ?? -1));
  return a.sort((x, y) => y.date.localeCompare(x.date));
};

export const SOCIAL = {
  github: 'https://github.com/rjzxui',
  linkedin: 'https://www.linkedin.com/in/rishaankala',
  email: 'rishaankalaaa@gmail.com',
};

// ---------------------------------------------------------------- Blog
export const blogs = [
  {
    slug: 'thoughts-on-flying-again',
    title: 'Thoughts on Flying, Again',
    date: '2026-12-15',
    cat: 'Personal',
    desc: 'Coming back to flight sims after a break, and why it still hits different.',
    body: [
      "I took a few months away from flight sims. Between school and projects the sim just sat there, and honestly I didn't miss it as much as I expected to.",
      'Then I loaded in one evening, flew a short hop, and it all came back at once: the checklist rhythm, the radio calls, the quiet of a night approach. It still hits different.',
      "I'm not planning to fly every day again. But I want to keep it as the thing I do slowly, on purpose, when everything else is moving fast.",
    ],
  },
  {
    slug: 'my-current-setup-2026',
    title: 'My Current Setup (2026)',
    date: '2026-12-10',
    cat: 'Setup',
    desc: 'A look at my desk, peripherals, and how I’ve set everything up.',
    body: [
      "My desk is a work in progress and probably always will be. Right now it's a monitor, a keyboard I actually enjoy typing on, a mouse that stays out of the way and a light bar that makes late sessions easier on the eyes.",
      'Everything on it earned its spot by being used daily. The full list, with thoughts on each piece, lives on the Gear page.',
    ],
  },
  {
    slug: 'balancing-school-projects-and-everything-else',
    title: 'Balancing School, Projects and Everything Else',
    date: '2026-12-04',
    cat: 'Life',
    desc: 'How I manage (or try to) school, coding, gaming and still stay somewhat sane.',
    body: [
      "School, coding, gaming and everything in between. I don't have a system that works perfectly, and I'm skeptical of anyone who says they do.",
      'What helps is small: picking the one thing that has to move forward each day, keeping projects small enough to finish, and letting the rest be a little messy.',
      "Some weeks it works, some weeks it doesn't, and I try not to treat either as a verdict.",
    ],
  },
  {
    slug: 'why-i-keep-rebuilding-my-website',
    title: 'Why I Keep Rebuilding My Website',
    date: '2026-11-26',
    cat: 'Code',
    desc: 'Every few months I tear it down and start again. Here’s what that taught me.',
    body: [
      'Every few months I want to throw my website away and start over. This time I tried to make that urge useful.',
      'I kept the content in one plain data file and the design in a handful of tokens, so a rebuild stops meaning starting from zero.',
      'Fewer pages, more whitespace, one typeface. Constraints make decisions cheaper.',
    ],
  },
  {
    slug: 'small-things-actually-finished',
    title: 'Small Things, Actually Finished',
    date: '2026-11-14',
    cat: 'Code',
    desc: 'On half-built projects, and the small ones I’m proudest of.',
    body: [
      'I have a lot of half-built projects. The ones I am proudest of are the small ones I actually finished.',
      "A tool that does one job, a page that loads fast, a script that saves ten minutes a day. Finished beats ambitious more often than I'd like to admit.",
    ],
  },
  {
    slug: 'a-desk-is-never-finished',
    title: 'A Desk Is Never Finished',
    date: '2026-10-30',
    cat: 'Setup',
    desc: 'Every upgrade creates the next one. Notes on buying less and using more.',
    body: [
      'Every upgrade creates the next one. A new mouse makes the mousepad feel wrong; a new mousepad makes the desk look off.',
      "I'm trying to buy less and use more. Writing about gear here helps: if I can't say why I like something, I probably don't need it.",
    ],
  },
];

// ------------------------------------------------------------- Perfumes
export const perfumes = [
  {
    slug: 'dior-sauvage-edp',
    title: 'Dior Sauvage EDP',
    short: ['Dior Sauvage', 'EDP'],
    date: '2026-12-15',
    cat: 'Fragrance',
    score: 9,
    img: '/img/perfume-sauvage.jpg',
    portrait: true,
    desc: 'Still one of the most versatile fragrances I own. Fresh, clean and just works for almost every occasion. It’s familiar, but for a reason.',
    body: ['The one I reach for when I don’t want to think about it. It never feels out of place.'],
    review: 'dior-sauvage-edp-a-long-term-review',
  },
  {
    slug: 'bleu-de-chanel-edp',
    title: 'Bleu de Chanel EDP',
    short: ['Bleu de Chanel', 'EDP'],
    date: '2026-12-04',
    cat: 'Fragrance',
    score: 8.5,
    img: '/img/perfume-bleu.jpg',
    portrait: true,
    desc: 'A bit more refined and mature. The drydown is smooth and lasts well on me. Great for evenings.',
    body: ['Smoother and more grown-up than most of what I wear. I save it for evenings.'],
  },
  {
    slug: 'valentino-uomo-intense',
    title: 'Valentino Uomo Intense',
    short: ['Valentino Uomo', 'Intense'],
    date: '2026-11-28',
    cat: 'Fragrance',
    score: 9,
    img: '/img/perfume-valentino.jpg',
    portrait: true,
    desc: 'Warm, sweet and classy. The iris and vanilla make it feel really luxurious, especially in cooler weather.',
    body: ['A cold-weather favourite. In heat it gets heavy, so I keep it for winter evenings.'],
    review: 'valentino-uomo-intense-review',
  },
  {
    slug: 'maison-margiela-by-the-fireplace',
    title: 'Maison Margiela Replica By the Fireplace',
    short: ['Maison Margiela', 'By the Fireplace'],
    date: '2026-11-19',
    cat: 'Fragrance',
    score: 8,
    img: '/img/perfume-margiela.jpg',
    portrait: true,
    desc: 'Smoky, cosy and a little odd in the best way. More a winter-evening scent than an everyday one.',
    body: ['Not an everyday fragrance, and not trying to be. It is best on a cold night.'],
  },
  {
    slug: 'acqua-di-gio-profondo',
    title: 'Acqua di Giò Profondo',
    short: ['Acqua di Giò', 'Profondo'],
    date: '2026-11-11',
    cat: 'Fragrance',
    score: 7.5,
    img: '/img/perfume-acqua.jpg',
    portrait: true,
    desc: 'Clean and aquatic, easy to like. Safe, but it does the summer-day job well.',
    body: ['Easy, clean and inoffensive. It does exactly what a warm-weather fragrance should.'],
  },
  {
    slug: 'ysl-y-edp',
    title: 'YSL Y EDP',
    short: ['YSL Y', 'EDP'],
    date: '2026-11-03',
    cat: 'Fragrance',
    score: 8,
    img: '/img/perfume-ysl.jpg',
    portrait: true,
    desc: 'Fresh with a bit of bite. A dependable pick when I don’t want to think about it.',
    body: ['A dependable all-rounder with just enough character to keep it interesting.'],
  },
];

export const perfumeNotes = [
  { title: 'How I wear them', text: 'Two to three sprays, usually neck and chest. More is not better, just louder.' },
  { title: 'Season guide', text: 'Fresh and aquatic for the heat, warm and sweet for the cold. Most of my shelf follows that rule.' },
  { title: 'Buying blind', text: 'I try to get a sample first. Something that smells great on paper can behave very differently on skin.' },
];

// -------------------------------------------------------------- Reviews
export const reviews = [
  {
    slug: 'dior-sauvage-edp-a-long-term-review',
    title: 'Dior Sauvage EDP — A Long Term Review',
    date: '2026-12-12',
    cat: 'Fragrance',
    score: 9,
    img: '/img/perfume-sauvage.jpg',
    portrait: true,
    desc: 'After months of use, here’s my honest take on Sauvage EDP.',
    body: [
      "I've worn Sauvage EDP for months now, which is long enough to stop reacting to the first impression and start noticing how it actually behaves.",
      'It is fresh, clean and easy to wear, and it works for school, evenings and almost everything in between. It is familiar, but for a reason: it is very good at being the safe, reliable choice.',
      'The only real downside is how common it is. If you want to stand out, look elsewhere. If you want something dependable, it is hard to fault.',
    ],
    verdict: 'Reliable, versatile and a little predictable.',
  },
  {
    slug: 'atk-a9-ultra-review',
    title: 'ATK A9 Ultra — Review',
    date: '2026-12-08',
    cat: 'Peripheral',
    score: 8.5,
    desc: 'A detailed look at the ATK A9 Ultra, including build, performance and skates.',
    body: [
      'The ATK A9 Ultra is a lightweight gaming mouse, and the first thing you notice is how little it weighs in the hand.',
      'This review covers build quality, sensor and click performance, and the stock skates, which deserve a section of their own.',
      'Scores here are mine and subjective. I use the mouse daily, so the long-term notes matter more than first impressions.',
    ],
    verdict: 'A light, fast mouse that earns its place.',
  },
  {
    slug: 'best-everyday-perfumes-for-students',
    title: 'Best Everyday Perfumes (For Students)',
    date: '2026-12-01',
    cat: 'Fragrance',
    score: null,
    desc: 'A few fragrances that work well for daily use without being too expensive.',
    body: [
      'Not every good fragrance has to be expensive. These are a few that work well for daily use, whether that is class, a library session or a quiet weekend.',
      'I look for three things: easy to wear, reasonable longevity, and a price that does not hurt a student budget.',
    ],
  },
  {
    slug: 'valentino-uomo-intense-review',
    title: 'Valentino Uomo Intense — Review',
    date: '2026-11-28',
    cat: 'Fragrance',
    score: 9,
    img: '/img/perfume-valentino.jpg',
    portrait: true,
    desc: 'Warm, sweet and classy. One for cooler weather.',
    body: [
      'Warm, sweet and classy. The iris and vanilla make it feel luxurious, especially in cooler weather.',
      'I reach for it in the evenings and on cold days. In the heat it can feel heavy.',
    ],
    verdict: 'A winter evening in a bottle.',
  },
  {
    slug: 'hyperx-cloud-stinger-review',
    title: 'HyperX Cloud Stinger — Review',
    date: '2026-11-22',
    cat: 'Audio',
    score: 7.5,
    img: '/img/gear-headset.jpg',
    desc: 'My go-to headset for gaming and everyday use. Comfortable, lightweight and gets the job done.',
    body: [
      "My go-to headset for gaming and everyday use. It is comfortable, lightweight and gets the job done.",
      "It isn't flashy. For the price, that is exactly the point.",
    ],
    verdict: 'Comfortable, simple and good value.',
  },
  {
    slug: 'cosmic-byte-killonova-review',
    title: 'Cosmic Byte Killonova — Review',
    date: '2026-11-10',
    cat: 'Peripheral',
    score: 8,
    img: '/img/gear-mouse.jpg',
    desc: 'A budget mouse that surprised me. Good ergonomics, a decent sensor and a no-nonsense experience.',
    body: [
      'A budget mouse that surprised me. Good ergonomics, a decent sensor and a no-nonsense experience.',
      'It does not try to be a premium product, and it does not need to.',
    ],
    verdict: 'Punches above its price.',
  },
];

// ----------------------------------------------------------------- Gear
export const gear = [
  {
    slug: 'my-current-setup-2026',
    title: 'My Current Setup (2026)',
    date: '2026-12-10',
    cat: 'Setup',
    img: '/img/gear-setup.jpg',
    desc: 'My current desk setup, gear, and how everything fits together. Still a work in progress, but I’m pretty happy with it for now.',
    body: [
      'A monitor, a keyboard I like typing on, a mouse that stays out of the way and some warm light. It is not finished, and it probably never will be.',
      'Each item below has its own entry with notes on how it holds up in daily use.',
    ],
  },
  {
    slug: 'kreo-chimera-long-term-thoughts',
    title: 'Kreo Chimera — Long Term Thoughts',
    date: '2026-12-08',
    cat: 'Keyboard',
    img: '/img/gear-keyboard.jpg',
    desc: 'After a few weeks of daily use, here are my thoughts on the Kreo Chimera. Build, typing feel, software and whether it’s worth it.',
    body: [
      "I've used the Chimera daily for a few weeks. This is a running log, not a final verdict.",
      "Build, typing feel, software and value are the things I care about. I'll keep updating this entry as my opinion settles.",
    ],
  },
  {
    slug: 'cosmic-byte-killonova',
    title: 'Cosmic Byte Killonova',
    date: '2026-12-05',
    cat: 'Mouse',
    img: '/img/gear-mouse.jpg',
    desc: 'A budget mouse that surprised me. Good ergonomics, decent sensor and a no-nonsense experience.',
    body: ['A budget mouse that surprised me. Read the full review for the details.'],
    review: 'cosmic-byte-killonova-review',
  },
  {
    slug: 'hyperx-cloud-stinger',
    title: 'HyperX Cloud Stinger',
    date: '2026-12-02',
    cat: 'Audio',
    img: '/img/gear-headset.jpg',
    desc: 'My go-to headphones for gaming and everyday use. Comfortable, lightweight and gets the job done.',
    body: ['My go-to headset. Comfortable, lightweight and easy to live with.'],
    review: 'hyperx-cloud-stinger-review',
  },
  {
    slug: 'atk-a9-ultra',
    title: 'ATK A9 Ultra',
    date: '2026-11-30',
    cat: 'Mouse',
    desc: 'A lightweight gaming mouse I use daily. Notes on build, sensor and skates.',
    body: ['A lightweight gaming mouse I use daily. The full thoughts are in the review.'],
    review: 'atk-a9-ultra-review',
  },
  {
    slug: 'membrane-keyboard-old',
    title: 'Old Membrane Keyboard',
    date: '2026-11-25',
    cat: 'Keyboard',
    desc: 'The keyboard I started with. Not fancy, but it taught me what I want from a better one.',
  },
  {
    slug: 'wired-earphones',
    title: 'Wired Earphones',
    date: '2026-11-20',
    cat: 'Audio',
    desc: 'Simple, cheap and always in my bag. No battery to charge, no pairing to fight with.',
  },
  {
    slug: 'primary-monitor',
    title: 'Primary Monitor',
    date: '2026-11-18',
    cat: 'Others',
    desc: 'The screen I stare at the most. Where the code, the games and the flight sim all happen.',
  },
  {
    slug: 'desk-mat',
    title: 'Desk Mat',
    date: '2026-11-15',
    cat: 'Others',
    desc: 'A large mat that ties the keyboard and mouse area together and protects the desk.',
  },
  {
    slug: 'monitor-light-bar',
    title: 'Monitor Light Bar',
    date: '2026-11-12',
    cat: 'Others',
    desc: 'Warm light over the desk without glare on the screen. Makes late sessions easier on the eyes.',
  },
  {
    slug: 'usb-hub',
    title: 'USB Hub',
    date: '2026-11-08',
    cat: 'Others',
    desc: 'Not exciting, but it keeps the cables tidy and everything plugged in.',
  },
  {
    slug: 'laptop-stand',
    title: 'Laptop Stand',
    date: '2026-11-04',
    cat: 'Others',
    desc: 'Lifts the laptop to eye level for the days I am working away from the main desk.',
  },
];

export const GEAR_CATS = ['Keyboard', 'Mouse', 'Audio', 'Setup', 'Others'];
export const REVIEW_CATS = ['Fragrance', 'Peripheral', 'Audio'];

export const SECTIONS = {
  blogs: { label: 'Blog', list: blogs, path: '/blogs' },
  reviews: { label: 'Reviews', list: reviews, path: '/reviews' },
  gear: { label: 'Gear', list: gear, path: '/gear' },
  perfumes: { label: 'Perfumes', list: perfumes, path: '/perfumes' },
};

export const scoreBucket = (s) => (s >= 10 ? '10' : s >= 9 ? '9' : s >= 8 ? '8' : s >= 7 ? '7' : 'le6');
