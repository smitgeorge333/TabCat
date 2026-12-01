// TabCat — Original 24x20 retro pixel-art cat sprites & palettes
// Unified adorable chibi head across all poses + smooth 4-frame walk cycle.
// Exposed on globalThis.TabCatSprites for both content script and popup.

(function () {
  const GRID_W = 24;
  const GRID_H = 20;

  const PALETTES = {
    ginger: {
      name: 'Рыжий',
      hint: 'Универсальный',
      swatch: '#f5a623',
      O: '#471e0d', // warm dark-brown outline
      B: '#f7b12a', // golden-ginger main fur
      S: '#db7c1e', // tabby stripes & warm shade
      C: '#fff3d6', // cream muzzle, chest & paws
      E: '#261108', // crisp dark eyes
      P: '#ff96ad', // pink nose & blush
      G: '#6cd4ff', // focus glasses lens
      F: '#58b4e8'  // yummy fish
    },
    black: {
      name: 'Чёрный',
      hint: 'Для светлой темы',
      swatch: '#2a2c38',
      O: '#101117', // deep outline
      B: '#2d3040', // charcoal fur
      S: '#43485e', // subtle tabby sheen
      C: '#585e78', // paws & muzzle accent
      E: '#ffd166', // bright golden eyes
      P: '#f28ca8', // pink nose & blush
      G: '#7ce0ff', // focus glasses lens
      F: '#58b4e8'  // yummy fish
    },
    white: {
      name: 'Белый',
      hint: 'Для тёмной темы',
      swatch: '#ffffff',
      O: '#4d5368', // soft slate outline (visible on both light & dark)
      B: '#ffffff', // pure white fur
      S: '#dce2f0', // soft silver-blue stripes
      C: '#f2f5fc', // cream-white chest & paws
      E: '#3a86ff', // bright sky-blue eyes
      P: '#ffa6be', // pink nose & blush
      G: '#62d4ff', // focus glasses lens
      F: '#58b4e8'  // yummy fish
    },
    siamese: {
      name: 'Сиамский',
      hint: 'Редкий скин',
      swatch: '#f3e5d0',
      O: '#3a261c', // chocolate outline
      B: '#f4e6d2', // warm cream body
      S: '#6b4735', // seal-point dark brown marks
      C: '#7a523e', // seal-point paws & mask
      E: '#45a8ff', // sapphire-blue eyes
      P: '#d98a94', // dusty pink nose
      G: '#6cd4ff',
      F: '#58b4e8'
    },
    calico: {
      name: 'Трёхцветный',
      hint: 'Редкий скин',
      swatch: '#f7a541',
      O: '#362218',
      B: '#fff9f0', // snowy white base
      S: '#f28b30', // bright ginger patches
      C: '#423936', // dark espresso patches
      E: '#2e8540', // emerald green eyes
      P: '#ff96ad',
      G: '#6cd4ff',
      F: '#58b4e8'
    },
    cyber: {
      name: 'Кибер-кот',
      hint: 'Редкий скин',
      swatch: '#26324d',
      O: '#0c1220',
      B: '#2b3a59', // metallic slate-blue
      S: '#00e5ff', // neon cyan circuit stripes
      C: '#435882', // armor chest & paws
      E: '#ff2e97', // neon magenta visor eyes
      P: '#00e5ff', // glowing cyan nose
      G: '#00e5ff',
      F: '#58b4e8'
    },
    golden: {
      name: 'Золотой',
      hint: 'За 100 вкладок',
      swatch: '#ffd700',
      O: '#5c3b00', // rich bronze-gold outline
      B: '#ffd84d', // shimmering gold fur
      S: '#e6a800', // deep gold stripes
      C: '#fff6cc', // bright sparkle cream
      E: '#2e1a00', // crisp dark eyes
      P: '#ff8fab', // rosy nose
      G: '#6cd4ff',
      F: '#58b4e8'
    },
    ghost: {
      name: 'Призрак',
      hint: 'Редкий скин',
      swatch: '#b8f2ff',
      O: '#4ea8de', // glowing cyan-blue outline
      B: '#e0fbff', // ethereal pale mist fur
      S: '#a6e3f5', // spectral wisps
      C: '#ffffff', // glowing core
      E: '#1e3a5f', // cute spooky dark eyes
      P: '#80ed99', // spectral mint blush
      G: '#6cd4ff',
      F: '#58b4e8'
    },
    astro: {
      name: 'Космонавт',
      hint: 'Редкий скин',
      swatch: '#e2e8f0',
      O: '#1e293b', // dark space-suit outline
      B: '#f1f5f9', // white space suit
      S: '#f97316', // NASA orange mission stripes
      C: '#38bdf8', // blue visor / chest panel
      E: '#0f172a', // dark eyes inside visor
      P: '#fb7185', // cute nose
      G: '#6cd4ff',
      F: '#58b4e8'
    },
    sphynx: {
      name: 'Сфинкс',
      hint: 'Редкий скин',
      swatch: '#f6c8b6',
      O: '#6b3e36', // warm rose-brown outline
      B: '#f7cfc0', // soft hairless peach-pink skin
      S: '#e2a696', // delicate skin folds & big-ear shading
      C: '#ffe8de', // pale cream muzzle & belly
      E: '#22c55e', // bright jade-green eyes
      P: '#f472b6', // rosy nose & inner ears
      G: '#6cd4ff',
      F: '#58b4e8'
    },
    panda: {
      name: 'Панда-кот',
      hint: 'Редкий скин',
      swatch: '#1f2937',
      O: '#111827', // crisp ink outline
      B: '#ffffff', // snowy white body & face
      S: '#1f2937', // charcoal panda patches & ears
      C: '#374151', // dark panda paws & eye-patch accents
      E: '#111827', // dark button eyes
      P: '#fb7185', // cute pink nose
      G: '#6cd4ff',
      F: '#58b4e8'
    },
    lava: {
      name: 'Лава',
      hint: 'Редкий скин',
      swatch: '#ff5500',
      O: '#1c1210', // obsidian volcanic outline
      B: '#2d2424', // dark basalt fur
      S: '#ff5a1f', // glowing molten ember stripes
      C: '#ffb703', // bright magma chest & paws
      E: '#ffe66d', // blazing molten-gold eyes
      P: '#ff6b35', // ember nose
      G: '#ff9e00',
      F: '#58b4e8'
    },
    holo: {
      name: 'Голограмма',
      hint: 'Редкий скин',
      swatch: '#00f5d4',
      O: '#0891b2', // electric cyan outline
      B: '#a5f3fc', // translucent cyber-cyan core
      S: '#e879f9', // holographic magenta glitch stripes
      C: '#ecfeff', // bright hologram highlights
      E: '#f43f5e', // neon laser eyes
      P: '#c084fc', // violet pulse nose
      G: '#22d3ee',
      F: '#58b4e8'
    }
  };

  const EYE_COLORS = [
    { id: 'default', swatch: 'linear-gradient(135deg, #471e0d 0%, #f5a623 100%)', hex: null },
    { id: 'amber', swatch: '#f59e0b', hex: '#f59e0b' },
    { id: 'emerald', swatch: '#10b981', hex: '#10b981' },
    { id: 'sapphire', swatch: '#3b82f6', hex: '#3b82f6' },
    { id: 'heterochromia', swatch: 'linear-gradient(90deg, #fbbf24 50%, #38bdf8 50%)', left: '#fbbf24', right: '#38bdf8' },
    { id: 'neon', swatch: '#ff2e97', hex: '#ff2e97' }
  ];

  const RARE_SKINS = [
    { id: 'siamese', price: 7, icon: '🐈', swatch: '#f3e5d0' },
    { id: 'calico', price: 8, icon: '🐱', swatch: '#f7a541' },
    { id: 'sphynx', price: 9, icon: '🩷', swatch: '#f6c8b6' },
    { id: 'panda', price: 10, icon: '🐼', swatch: '#1f2937' },
    { id: 'cyber', price: 10, icon: '🤖', swatch: '#26324d' },
    { id: 'ghost', price: 11, icon: '👻', swatch: '#b8f2ff' },
    { id: 'lava', price: 11, icon: '🔥', swatch: '#ff5500' },
    { id: 'astro', price: 12, icon: '👨‍🚀', swatch: '#e2e8f0' },
    { id: 'holo', price: 12, icon: '💠', swatch: '#00f5d4' },
    { id: 'golden', price: 0, achievementOnly: true, icon: '🌟', swatch: '#ffd700' }
  ];

  const ACCESSORIES = [
    { id: 'none', price: 0, icon: '🐾' },
    { id: 'cyber_glasses', price: 5, icon: '🕶️' },
    { id: 'minimal_glasses', price: 5, icon: '👓' },
    { id: 'retro_glasses', price: 6, icon: '😎' },
    { id: 'scarf', price: 4, icon: '🧣' },
    { id: 'bowtie', price: 4, icon: '🎀' },
    { id: 'collar_bell', price: 4, icon: '🔔' },
    { id: 'collar_heart', price: 4, icon: '💖' },
    { id: 'collar_fish', price: 5, icon: '🐟' },
    { id: 'collar_tag', price: 5, icon: '🏷️' },
    { id: 'wings', price: 10, icon: '🪽' },
    { id: 'headphones', price: 8, icon: '🎧', secretAudible: true },
    { id: 'star_glasses', price: 0, giftOnly: true, icon: '⭐' },
    { id: 'vibe_glasses', price: 0, giftOnly: true, icon: '🌈' },
    { id: 'coder_glasses', price: 0, giftOnly: true, icon: '👓' }
  ];

  const EMOTES = [
    { id: 'dance', price: 5, icon: '🕺' },
    { id: 'roll', price: 4, icon: '🌀' },
    { id: 'loaf', price: 4, icon: '🍞' },
    { id: 'blep', price: 5, icon: '😛' },
    { id: 'backflip', price: 6, icon: '🤸' }
  ];

  const TREATS = [
    { id: 'kibble', price: 1, icon: '🥣' },
    { id: 'salmon', price: 3, icon: '🍣' },
    { id: 'catnip', price: 2, icon: '🌿' }
  ];

  const TOYS = [
    { id: 'laser', price: 5, icon: '🔴' },
    { id: 'mouse', price: 6, icon: '🐭' },
    { id: 'box', price: 7, icon: '📦' },
    { id: 'trampoline', price: 7, icon: '🎪' },
    { id: 'bed', price: 6, icon: '🛏️' },
    { id: 'scratchpost', price: 7, icon: '🪵' },
    { id: 'bowl', price: 6, icon: '🥣' },
    { id: 'aquarium', price: 9, icon: '🐠' },
    { id: 'skateboard', price: 8, icon: '🛹' },
    { id: 'laptop', price: 8, icon: '💻' }
  ];

  const BACKGROUNDS = [
    { id: 'default', price: 0, icon: '🏠' },
    { id: 'room', price: 4, icon: '🪟' },
    { id: 'garden', price: 5, icon: '🌿' },
    { id: 'cyberpunk', price: 6, icon: '🌃' },
    { id: 'space', price: 8, icon: '🚀' }
  ];

  const ACC_COLORS = {
    o: '#161822', // dark rim
    c: '#00f0ff', // cyber cyan glint
    r: '#e63946', // scarf / bowtie red
    w: '#fff5eb', // scarf stripe / angel wing white
    b: '#cfe8ff', // wing shadow
    g: '#ffd166', // gold frame / dot
    m: 'rgba(38, 42, 54, 0.72)',    // minimalist semi-transparent thin frame
    l: 'rgba(186, 232, 255, 0.30)', // minimalist translucent glass lens
    s: 'rgba(255, 255, 255, 0.55)', // subtle glass glint
    v: 'rgba(139, 92, 246, 0.78)',  // retro tinted violet lens
    h: '#4b5563', // headphone band
    p: '#38bdf8', // headphone cyan earpad
    k: '#ff4d8d'  // festive star lens pink
  };

  const ACC_SHAPES = {
    cyber_glasses: {
      anchor: 'head',
      dx: -4, dy: 4,
      rows: [
        'ooooooooo',
        'occooocco',
        'ooooooooo'
      ]
    },
    minimal_glasses: {
      anchor: 'head',
      dx: -4, dy: 4,
      rows: [
        '.mm...mm.',
        'mslmmmlsm',
        '.mm...mm.'
      ]
    },
    retro_glasses: {
      anchor: 'head',
      dx: -4, dy: 4,
      rows: [
        'ggggggggg',
        'gvvgggvvg',
        '.gg...gg.'
      ]
    },
    star_glasses: {
      anchor: 'head',
      dx: -4, dy: 4,
      rows: [
        '.g.....g.',
        'gkgggggkg',
        '.g.....g.'
      ]
    },
    vibe_glasses: {
      anchor: 'head',
      dx: -4, dy: 4,
      rows: [
        'ooooooooo',
        'okcoookco',
        'ooooooooo'
      ]
    },
    coder_glasses: {
      anchor: 'head',
      dx: -4, dy: 4,
      rows: [
        'ooo...ooo',
        'olsoooslo',
        'ooo...ooo'
      ]
    },
    headphones: {
      anchor: 'head',
      dx: -6, dy: -2,
      rows: [
        '..ooooooooo..',
        '.ohhhhhhhhho.',
        'oh.........ho',
        'oh.........ho',
        'oo.........oo',
        'op.........po',
        'op.........po',
        '.o.........o.'
      ]
    },
    scarf: {
      anchor: 'neck',
      dx: -4, dy: 0,
      rows: [
        'orwrrrwro',
        '.orrrrrro',
        '.....orw.'
      ]
    },
    bowtie: {
      anchor: 'neck',
      dx: -3, dy: 0,
      rows: [
        'ro...or',
        'rrrggrr',
        'ro...or'
      ]
    },
    collar_bell: {
      anchor: 'neck',
      dx: -4, dy: 0,
      rows: [
        'orrrrrrro',
        '...ogo...',
        '...ggg...'
      ]
    },
    collar_heart: {
      anchor: 'neck',
      dx: -4, dy: 0,
      rows: [
        'okkkkkkko',
        '..okoko..',
        '...oko...'
      ]
    },
    collar_fish: {
      anchor: 'neck',
      dx: -4, dy: 0,
      rows: [
        'opppppppo',
        '..ogggo..',
        '...ooo...'
      ]
    },
    collar_tag: {
      anchor: 'neck',
      dx: -4, dy: 0,
      rows: [
        'ohhhhhhho',
        '..owwwo..',
        '...ooo...'
      ]
    },
    wings: {
      anchor: 'back',
      dx: -6, dy: -2,
      rows: [
        'ww........ww',
        'wbw......wbw',
        '.wwb....bww.',
        '..wb....bw..'
      ]
    }
  };

  const NECK_ANCHORS = {
    sit:   [[11, 11], [11, 11]],
    happy: [[11, 9],  [11, 11]],
    pet:   [[11, 11], [11, 12]],
    focus: [[11, 11], [11, 11]],
    eat:   [[11, 11], [11, 12]],
    held:  [[12, 10], [12, 10]],
    idle:  [[14, 10], [14, 10]],
    walk:  [[14, 10], [14, 9], [14, 10], [14, 9]],
    run:   [[15, 11], [15, 10], [15, 11], [15, 10]],
    yawn:  [[14, 15], [14, 15]],
    sleep: [[14, 16], [14, 17]],
    box:   [[12, 10], [12, 10]],
    music: [[11, 11], [11, 12]],
    groom: [[11, 11], [11, 11], [11, 12], [11, 11]],
    stretch: [[15, 13], [16, 14], [15, 15]],
    scratching: [[13, 9], [13, 10]],
    drink: [[14, 13], [14, 14]],
    watch: [[11, 11], [11, 11]],
    skate: [[14, 10], [14, 10]],
    typing: [[11, 11], [11, 12]],
    sniff: [[15, 13], [15, 13]],
    dig: [[14, 12], [14, 13]],
    dance: [[11, 10], [11, 11], [11, 10], [11, 11]],
    roll: [[14, 15], [14, 15]],
    loaf: [[14, 14], [14, 14]],
    blep: [[11, 11], [11, 11]],
    backflip: [[12, 10], [12, 10]]
  };

  // Hat catalog & colors
  const HATS = [
    { id: 'none', name: 'Без шапки', price: 0, icon: '🐾' },
    { id: 'beanie', name: 'Шапочка', price: 3, icon: '🧶' },
    { id: 'bow', name: 'Бантик', price: 4, icon: '🎀' },
    { id: 'cap', name: 'Кепка', price: 4, icon: '🧢' },
    { id: 'chef', name: 'Повар', price: 5, icon: '👨‍🍳' },
    { id: 'beret', name: 'Берет', price: 5, icon: '🎨' },
    { id: 'wizard', name: 'Маг', price: 6, icon: '🧙' },
    { id: 'cowboy', name: 'Ковбой', price: 6, icon: '🤠' },
    { id: 'frog_hat', name: 'Лягушка', price: 6, icon: '🐸' },
    { id: 'viking', name: 'Викинг', price: 7, icon: '⛑️' },
    { id: 'cat_headphones', name: 'Ушки-наушн.', price: 7, icon: '🎧' },
    { id: 'santa', name: 'Новогодний', price: 7, icon: '🎅' },
    { id: 'crown', name: 'Корона', price: 8, icon: '👑' },
    { id: 'halo', name: 'Нимб', price: 0, achievementOnly: true, icon: '😇' },
    { id: 'party_hat', name: 'Колпак', price: 0, giftOnly: true, icon: '🎉' },
    { id: 'vibe_cap', name: 'Вайб-кепка', price: 0, giftOnly: true, icon: '🌌' },
    { id: 'coder_beanie', name: 'Шапка кодера', price: 0, giftOnly: true, icon: '💻' }
  ];

  // Sweater catalog
  const SWEATERS = [
    { id: 'none', name: 'Без кофты', price: 0, icon: '🐾' },
    { id: 'cozy_red', name: 'Свитер', price: 4, icon: '🧶' },
    { id: 'mint_hoodie', name: 'Худи', price: 5, icon: '🧥' },
    { id: 'sky_stripe', name: 'Полоска', price: 6, icon: '👕' },
    { id: 'hacker', name: 'Хакер', price: 6, icon: '💻' },
    { id: 'overalls', name: 'Комбинезон', price: 6, icon: '👖' },
    { id: 'sakura', name: 'Сакура', price: 7, icon: '🌸' },
    { id: 'tuxedo', name: 'Смокинг', price: 7, icon: '🤵' },
    { id: 'detective', name: 'Детектив', price: 7, icon: '🔍' },
    { id: 'kimono', name: 'Кимоно', price: 8, icon: '👘' },
    { id: 'royal_cape', name: 'Мантия', price: 9, icon: '✨' },
    { id: 'cyber_jacket', name: 'Кибер-куртка', price: 9, icon: '🦾' },
    { id: 'party_sweater', name: 'Праздник', price: 0, giftOnly: true, icon: '🎊' },
    { id: 'vibe_hoodie', name: 'Вайб-худи', price: 0, giftOnly: true, icon: '🌌' },
    { id: 'coder_hoodie', name: 'Худи кодера', price: 0, giftOnly: true, icon: '💻' }
  ];

  const SWEATER_COLORS = {
    cozy_red:   { m: '#e6495c', d: '#b82d40', a: '#fff3e6' },
    mint_hoodie:{ m: '#38c793', d: '#22996e', a: '#e8fff5' },
    sky_stripe: { m: '#4da6ff', d: '#2673cc', a: '#ffffff' },
    hacker:     { m: '#1f242d', d: '#00e676', a: '#2e3645' },
    overalls:   { m: '#3b6ea5', d: '#274c77', a: '#f4d35e' },
    sakura:     { m: '#ffb3cc', d: '#ff6b9e', a: '#fff5f8' },
    tuxedo:     { m: '#222430', d: '#ffffff', a: '#e63946' },
    detective:  { m: '#c29b61', d: '#8c693b', a: '#4a3728' },
    kimono:     { m: '#d62839', d: '#ffccd5', a: '#ffd166' },
    royal_cape: { m: '#734dff', d: '#4f2cc7', a: '#ffd13b' },
    cyber_jacket:{ m: '#1b1f3b', d: '#00f5d4', a: '#ff2e97' },
    party_sweater: { m: '#ff4d8d', d: '#ffd13b', a: '#38bdf8' },
    vibe_hoodie: { m: '#4c1d95', d: '#22d3ee', a: '#f472b6' },
    coder_hoodie: { m: '#111827', d: '#22c55e', a: '#475569' }
  };

  // Sweater overlays tailored to upright poses vs side-view poses
  // Upright (8x5), anchored at (torsoX, torsoY)
  const SWEATER_UPRIGHT = [
    '.ammmma.',
    'mmdmmdmm',
    'mmmmmmmm',
    'mmdmmdmm',
    '.aaaaaa.'
  ];

  // Side-view walking/idle/sleep (10x4), anchored at (torsoX, torsoY)
  const SWEATER_SIDE = [
    '.ammmmmma.',
    'mmdmmdmmdm',
    'mmmmmmmmmm',
    '.aaaaaaaa.'
  ];

  const TORSO_ANCHORS = {
    sit:   { shape: SWEATER_UPRIGHT, pos: [[7, 13], [7, 13]] },
    happy: { shape: SWEATER_UPRIGHT, pos: [[7, 11], [7, 13]] },
    pet:   { shape: SWEATER_UPRIGHT, pos: [[7, 13], [7, 14]] },
    focus: { shape: SWEATER_UPRIGHT, pos: [[7, 13], [7, 13]] },
    eat:   { shape: SWEATER_UPRIGHT, pos: [[7, 13], [7, 14]] },
    held:  { shape: SWEATER_UPRIGHT, pos: [[8, 11], [8, 11]] },
    music: { shape: SWEATER_UPRIGHT, pos: [[7, 13], [7, 14]] },
    idle:  { shape: SWEATER_SIDE,    pos: [[5, 11], [5, 11]] },
    walk:  { shape: SWEATER_SIDE,    pos: [[5, 11], [5, 10], [5, 11], [5, 10]] },
    run:   { shape: SWEATER_SIDE,    pos: [[5, 12], [5, 11], [5, 12], [5, 11]] },
    yawn:  { shape: SWEATER_SIDE,    pos: [[3, 13], [3, 13]] },
    sleep: { shape: SWEATER_SIDE,    pos: [[3, 13], [3, 14]] },
    groom: { shape: SWEATER_UPRIGHT, pos: [[7, 13], [7, 13], [7, 13], [7, 13]] },
    stretch: { shape: SWEATER_SIDE,  pos: [[5, 12], [5, 13], [4, 13]] },
    scratching: { shape: SWEATER_UPRIGHT, pos: [[7, 11], [7, 12]] },
    drink: { shape: SWEATER_SIDE,    pos: [[5, 12], [5, 12]] },
    watch: { shape: SWEATER_UPRIGHT, pos: [[7, 13], [7, 13]] },
    skate: { shape: SWEATER_SIDE,    pos: [[5, 11], [5, 11]] },
    typing: { shape: SWEATER_UPRIGHT, pos: [[7, 13], [7, 13]] },
    sniff: { shape: SWEATER_SIDE,    pos: [[5, 12], [5, 12]] },
    dig: { shape: SWEATER_SIDE,      pos: [[5, 12], [5, 13]] },
    dance: { shape: SWEATER_UPRIGHT, pos: [[7, 12], [7, 13], [7, 12], [7, 13]] },
    roll: { shape: SWEATER_SIDE,     pos: [[5, 13], [5, 13]] },
    loaf: { shape: SWEATER_SIDE,     pos: [[4, 13], [4, 13]] },
    blep: { shape: SWEATER_UPRIGHT,  pos: [[7, 13], [7, 13]] },
    backflip: { shape: SWEATER_UPRIGHT, pos: [[8, 10], [8, 10]] }
  };

  const HAT_COLORS = {
    o: '#3b1c12', // hat outline
    r: '#e6495c', // red beanie / ruby / beret / santa
    w: '#fff7f0', // white pom-pom / chef / horns / santa trim
    k: '#ff70a6', // pink bow / cat-ear headphone glow
    d: '#d6457d', // dark pink shade
    y: '#ffd13b', // gold crown / star / halo
    a: '#e09f1f', // gold shade
    v: '#6d4aff', // wizard purple
    u: '#4e2fc7', // wizard dark purple
    b: '#3b82f6', // cap blue
    n: '#1d4ed8', // cap dark blue
    s: '#94a3b8', // viking steel
    g: '#4ade80', // frog green
    e: '#16a34a', // frog dark green
    t: '#a47148', // cowboy leather tan
    c: '#6f4518', // cowboy dark leather
    h: '#334155'  // headphone dark band
  };

  // Compact hat pixel matrices anchored relative to head center-top (headX, headY)
  // Each hat is 10 chars wide x 5 rows tall; drawn at (headX - 5, headY - 4)
  const HAT_SHAPES = {
    beanie: [
      '....ww....',
      '..oorroo..',
      '.orrrrrro.',
      '.owwwwwwo.',
      '..oooooo..'
    ],
    bow: [
      '..........',
      '.oo....oo.',
      'okkoooooko',
      'okdkoookdo',
      '.oo....oo.'
    ],
    cap: [
      '..........',
      '..oooooo..',
      '.obbbbbbo.',
      '.obbbbbbnn',
      '.ooooooooo'
    ],
    chef: [
      '..oo..oo..',
      '.owwoowwo.',
      '.owwwwwwo.',
      '..owwwwo..',
      '..oooooo..'
    ],
    viking: [
      'w........w',
      'wo.oooo.ow',
      '.osssssso.',
      '.osysysso.',
      '..oooooo..'
    ],
    crown: [
      '..........',
      '.o..oo..o.',
      '.oyoyyoyo.',
      '.oyryyryo.',
      '.oooooooo.'
    ],
    wizard: [
      '....oo....',
      '...ovvo...',
      '..ovyyvo..',
      '.ouvvvvuo.',
      'oooooooooo'
    ],
    halo: [
      '..yyyyyy..',
      '.y......y.',
      '..yyyyyy..',
      '..........',
      '..........'
    ],
    party_hat: [
      '....yy....',
      '...ovvo...',
      '..okyyko..',
      '.obvkkvbo.',
      '.oooooooo.'
    ],
    beret: [
      '....oo....',
      '.ooorrrro.',
      'orrrrrrrro',
      '.orrrrrro.',
      '..oooooo..'
    ],
    cat_headphones: [
      '.oo....oo.',
      'okhoooohko',
      'ohhhhhhhho',
      'ok......ko',
      'oo......oo'
    ],
    cowboy: [
      '..........',
      '..oottoo..',
      '.otccccoo.',
      'oottttttoo',
      'oooooooooo'
    ],
    frog_hat: [
      '.oo....oo.',
      'ogwoooowgo',
      '.oggggggo.',
      '.oeeeeeeo.',
      '..oooooo..'
    ],
    santa: [
      '......oo..',
      '....oorrw.',
      '..oorrrro.',
      '.owwwwwwo.',
      '.oooooooo.'
    ],
    vibe_cap: [
      '..........',
      '..oooooo..',
      '.ovvkkvvo.',
      '.ovvbbvvbb',
      '.ooooooooo'
    ],
    coder_beanie: [
      '....oo....',
      '..oohhoo..',
      '.ohhgghho.',
      '.ohhhhhho.',
      '..oooooo..'
    ]
  };

  // Approximate head top-center (x, y) in 24x20 grid for each pose & frame (facing RIGHT)
  const HEAD_ANCHORS = {
    idle:  [[15, 4], [15, 4]],
    walk:  [[15, 4], [15, 3], [15, 4], [15, 3]],
    run:   [[16, 5], [16, 4], [16, 5], [16, 4]],
    sit:   [[11, 5], [11, 5]],
    happy: [[11, 4], [11, 5]],
    pet:   [[11, 5], [11, 6]],
    focus: [[11, 5], [11, 5]],
    eat:   [[11, 5], [11, 6]],
    held:  [[12, 4], [12, 4]],
    yawn:  [[15, 10], [15, 10]],
    sleep: [[15, 11], [15, 12]],
    box:   [[12, 4], [12, 5]],
    music: [[11, 5], [11, 6]],
    groom: [[11, 5], [11, 5], [11, 6], [11, 5]],
    stretch: [[16, 8], [16, 9], [15, 10]],
    scratching: [[12, 3], [12, 4]],
    drink: [[16, 7], [16, 8]],
    watch: [[11, 5], [11, 5]],
    skate: [[15, 4], [15, 4]],
    typing: [[11, 5], [11, 6]],
    sniff: [[16, 7], [16, 8]],
    dig: [[15, 7], [15, 8]],
    dance: [[11, 4], [11, 5], [11, 4], [11, 5]],
    roll: [[15, 10], [15, 10]],
    loaf: [[15, 9], [15, 9]],
    blep: [[11, 5], [11, 5]],
    backflip: [[12, 5], [12, 5]]
  };

  // All frames are 24 chars wide x 20 rows tall, facing RIGHT by default.
  const FRAMES = {
    // Standing side-view idle: same cute chibi head held cleanly above body
    idle: [
      [
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '..OO......OBBSBSBSBBBO..',
        '.OBSO.....OBBBBBBBBBBO..',
        '.OSBO.....OBBCCBBBCCBO..',
        '..OBO.....OBCECCBCECCO..',
        '..OSBO....OBBCCCPCCBO...',
        '...OBO..OOOBBBCCCCBO....',
        '...OBBOOBBSBSBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '....OBBBBBBBBBBBCCBO....',
        '.....OBBBBBBBBBBBBO.....',
        '.....OBBO.OOOO.OBBO.....',
        '.....OBBO......OBBO.....',
        '.....OCCO......OCCO.....',
        '......OO........OO......'
      ],
      [
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '...OO.....OBBSBSBSBBBO..',
        '..OBSO....OBBBBBBBBBBO..',
        '..OSBO....OBBCCBBBCCBO..',
        '...OBO....OBCOCCBCOCOO..',
        '...OSBO...OBBCCCPCCBO...',
        '...OBO..OOOBBBCCCCBO....',
        '...OBBOOBBSBSBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '....OBBBBBBBBBBBCCBO....',
        '.....OBBBBBBBBBBBBO.....',
        '.....OBBO.OOOO.OBBO.....',
        '.....OBBO......OBBO.....',
        '.....OCCO......OCCO.....',
        '......OO........OO......'
      ]
    ],

    // Lively 4-frame quadruped walk cycle (all 4 paws alternating with shaded far-side legs + gentle bob & tail wave)
    walk: [
      // Frame 0: Stride A — near-front forward, far-front back; near-back trailing, far-back forward
      [
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '..OO......OBBSBSBSBBBO..',
        '.OBSO.....OBBBBBBBBBBO..',
        '.OSBO.....OBBCCBBBCCBO..',
        '..OBO.....OBCECCBCECCO..',
        '..OSBO....OBBCCCPCCBO...',
        '...OBO..OOOBBBCCCCBO....',
        '...OBBOOBBSBSBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '....OBBBBBBBBBBBCCBO....',
        '.....OBBBBBBBBBBBBO.....',
        '....OBBOSO.OO.OSOBBO....',
        '...OBBO.OSO..OSO.OBBO...',
        '...OCCO..OO..OO..OCCO...',
        '....OO............OO....'
      ],
      // Frame 1: Passing A — soft 1px natural lift, paws crossing smoothly beneath torso, tail centered
      [
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '...OO.....OBBSBSBSBBBO..',
        '..OBSO....OBBBBBBBBBBO..',
        '..OSBO....OBBCCBBBCCBO..',
        '...OBO....OBCECCBCECCO..',
        '...OSBO...OBBCCCPCCBO...',
        '...OBO..OOOBBBCCCCBO....',
        '...OBBOOBBSBSBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '....OBBBBBBBBBBBCCBO....',
        '.....OBBBBBBBBBBBBO.....',
        '.....OBBO.OOOO.OBBO.....',
        '.....OBBOSO..OSOBBO.....',
        '.....OCCOO....OOCCO.....',
        '......OO........OO......',
        '........................'
      ],
      // Frame 2: Stride B — opposite scissor: near-front back, far-front forward; near-back forward, far-back back
      [
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '....OO....OBBSBSBSBBBO..',
        '...OBSO...OBBBBBBBBBBO..',
        '...OSBO...OBBCCBBBCCBO..',
        '...OBO....OBCECCBCECCO..',
        '...OSBO...OBBCCCPCCBO...',
        '...OBO..OOOBBBCCCCBO....',
        '...OBBOOBBSBSBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '....OBBBBBBBBBBBCCBO....',
        '.....OBBBBBBBBBBBBO.....',
        '....OSOBBO.OO.OBBOSO....',
        '...OSO.OBBO..OBBO.OSO...',
        '...OO..OCCO..OCCO..OO...',
        '........OO....OO........'
      ],
      // Frame 3: Passing B — soft 1px lift, legs swinging back to neutral, tail swaying back
      [
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '...OO.....OBBSBSBSBBBO..',
        '..OBSO....OBBBBBBBBBBO..',
        '..OSBO....OBBCCBBBCCBO..',
        '...OBO....OBCECCBCECCO..',
        '...OSBO...OBBCCCPCCBO...',
        '...OBO..OOOBBBCCCCBO....',
        '...OBBOOBBSBSBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '....OBBBBBBBBBBBCCBO....',
        '.....OBBBBBBBBBBBBO.....',
        '.....OBBO.OOOO.OBBO.....',
        '.....OBBO......OBBO.....',
        '.....OCCO......OCCO.....',
        '......OO........OO......',
        '........................'
      ]
    ],

    // Dynamic 4-frame feline run / bounding gallop (sleek forward lean + streaming tail)
    run: [
      // Frame 0: Full stretch bound (front reaching far, hind pushing back)
      [
        '........................',
        '........................',
        '........................',
        '..............O....O....',
        '.............OBO..OBO...',
        '............OBBOOOOBBO..',
        '...........OBBSBSBSBBBO.',
        '...........OBBBBBBBBBBO.',
        '...........OBBCCBBBCCBO.',
        '.OOOO......OBCECCBCECCO.',
        'OBSSBO.....OBBCCCPCCBO..',
        '.OOOOBBOOOOBBBCCCCBO....',
        '....OBBSBSBBBBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '....OBBBBBBBBBBBCCBO....',
        '...OBBO..OOOOOO..OBBO...',
        '..OBBO............OBBO..',
        '..OCCO............OCCO..',
        '...OO..............OO...'
      ],
      // Frame 1: Airborne lift (paws sweeping inward, body 1px up)
      [
        '........................',
        '........................',
        '..............O....O....',
        '.............OBO..OBO...',
        '............OBBOOOOBBO..',
        '...........OBBSBSBSBBBO.',
        '...........OBBBBBBBBBBO.',
        '...........OBBCCBBBCCBO.',
        '.OOOO......OBCECCBCECCO.',
        'OBSSBO.....OBBCCCPCCBO..',
        '.OOOOBBOOOOBBBCCCCBO....',
        '....OBBSBSBBBBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '....OBBBBBBBBBBBCCBO....',
        '.....OBBO.OOOO.OBBO.....',
        '....OBBO........OBBO....',
        '....OCCO........OCCO....',
        '.....OO..........OO.....',
        '........................'
      ],
      // Frame 2: Gathered coil (paws tucked tight under belly)
      [
        '........................',
        '........................',
        '........................',
        '..............O....O....',
        '.............OBO..OBO...',
        '............OBBOOOOBBO..',
        '...........OBBSBSBSBBBO.',
        '...........OBBBBBBBBBBO.',
        '..OOO......OBBCCBBBCCBO.',
        '.OBSBO.....OBCECCBCECCO.',
        '..OOOBBO...OBBCCCPCCBO..',
        '....OBBBOOOBBBCCCCBO....',
        '....OBBSBSBBBBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '.....OBBBBBBBBBBBBO.....',
        '.......OBBO..OBBO.......',
        '.......OCCO..OCCO.......',
        '........OO....OO........',
        '........................'
      ],
      // Frame 3: Launch stride (hind paws pushing off, front paws reaching out)
      [
        '........................',
        '........................',
        '..............O....O....',
        '.............OBO..OBO...',
        '............OBBOOOOBBO..',
        '...........OBBSBSBSBBBO.',
        '...........OBBBBBBBBBBO.',
        '...........OBBCCBBBCCBO.',
        '...........OBCECCBCECCO.',
        '.OOOO......OBBCCCPCCBO..',
        'OBSSBO..OOOBBBCCCCBO....',
        '.OOOOBBOOBBSBSBBBBBO....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '....OBBBBBBBBBBBCCBO....',
        '....OBBO..OOOO..OBBO....',
        '...OBBO..........OBBO...',
        '...OCCO..........OCCO...',
        '....OO............OO....',
        '........................'
      ]
    ],

    // Compact upright sitting pose (the fan-favorite!)
    sit: [
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCECCBCECCO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCCCBO.....OO..',
        '.......OOBBBBOO....OBSO.',
        '......OBBSBBSBBO...OSBO.',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ]
    ],

    // Happy joyful hop (unified cute sit-hop with ^ ^ eyes & rosy cheeks!)
    happy: [
      [
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBPCCCPCCPBO.......',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBO...OBO..',
        '.....OOBBCCCCBBOO.OBSO..',
        '....OCCOBCCCCBOCCOOBO...',
        '.....OO.OBBBBO.OO.OO....',
        '........OCCOCCO.........',
        '.........OO.OO..........',
        '........................',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBPCCCPCCPBO...OO..',
        '......OBBCCCCBO....OBSO.',
        '.......OOBBBBOO....OSBO.',
        '......OBBSBBSBBO...OBO..',
        '......OBBBBBBBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBBCCCCBBOOBBO....',
        '......OBOCCOBCCOOCCO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ]
    ],

    // Petting / purring cozy sit with rosy cheeks
    pet: [
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBPCCCPCCPBO.......',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBPCCCPCCPBO...OO..',
        '......OBBCCCCBO....OBSO.',
        '......OBBSBBSBBO...OSBO.',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ]
    ],

    // Getting drowsy / yawning on a distracting site
    yawn: [
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '....OOOOOOOBBSBSBSBBBO..',
        '...OBBSBSBBBBBBBBBBBBO..',
        '..OBBBBBBBBBBBCCBBBCCBO.',
        '..OBBSBSBBBBBBCOCCBCOCOO',
        '..OBBBBBBBBBBBCCCPCCCO..',
        '..OBBOOOOBBBBBCCPPCCO...',
        '..OBBSBSOBBBBBCCCCCO....',
        '...OOOOOOOOOOOCCOOCCO...',
        '..............OOOOOO....'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '....OOOOOOOBBSBSBSBBBO..',
        '...OBBSBSBBBBBBBBBBBBO..',
        '..OBBBBBBBBBBBCCBBBCCBO.',
        '..OBBSBSBBBBBBCOCCBCOCOO',
        '..OBBBBBBBBBBBCCCPCCCO..',
        '..OBBOOOOBBBBBCCCCCCO...',
        '..OBBSBSOBBBBBCCCCCO....',
        '...OOOOOOOOOOOCCOOCCO...',
        '..............OOOOOO....'
      ]
    ],

    // Curled-up sleeping cat loaf
    sleep: [
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '....OOOOOO.OBBOOOOBBO...',
        '...OBBSBSBOBBSBSBSBBBO..',
        '..OBBBBBBBBBBBBBBBBBBO..',
        '..OBBSBSBBBBBBCCBBBCCBO.',
        '..OBBBBBBBBBBBCOCCBCOCOO',
        '..OBBOOOOBBBBBCCCPCCCO..',
        '..OBBSBSOBBBBBCCCCCCOO..',
        '...OOOOOOOOOOOCCOOCCO...',
        '..............OOOOOO....'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.............O....O.....',
        '....OOOOOO..OBO..OBO....',
        '...OBBSBSBOOBBOOOOBBO...',
        '..OBBBBBBBOBBSBSBSBBBO..',
        '..OBBSBSBBBBBBBBBBBBBO..',
        '..OBBBBBBBBBBBCOCCBCOCOO',
        '..OBBOOOOBBBBBCCCPCCCO..',
        '..OBBSBSOBBBBBCCCCCCOO..',
        '...OOOOOOOOOOOCCOOCCO...',
        '..............OOOOOO....'
      ]
    ],

    // Pomodoro focus pose: same cute sitting cat with neat thin glasses!
    focus: [
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBGGOBBGGBO.......',
        '.....OBGEGOBGEGBO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBGGOBBGGBO.......',
        '.....OBGEGOBGEGBO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCCCBO.....OO..',
        '.......OOBBBBOO....OBSO.',
        '......OBBSBBSBBO...OSBO.',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ]
    ],

    // Eating a yummy fish (om-nom-nom!)
    eat: [
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBPCCCPCCPBO.......',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '..OO..OBBCCCCBBO.OBBO...',
        '.OFOO.OBOCCOBCCOOBBO....',
        '.OFFFOOCCOOCCOOCCOO.....',
        '..OOO..OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBPCCPPCCPBO...OO..',
        '......OBBCCCCBO....OBSO.',
        '.......OOBBBBOO....OSBO.',
        '......OBBSBBSBBO...OBO..',
        '......OBBBBBBBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '..OO..OBOCCOBCCOOBBO....',
        '..OFO.OCCOOCCOOCCOO.....',
        '...O...OOOOOOOOOOO......'
      ]
    ],

    // Gently held by the scruff! Elongated dangling body + swinging little paws
    held: [
      [
        '...........OO...........',
        '..........OBBO..........',
        '.........O....O.........',
        '........OBO..OBO........',
        '.......OBBOOOOBBO.......',
        '......OBBSBSBSBBBO......',
        '......OBBBBBBBBBBO......',
        '......OBBCCBBBCCBO......',
        '......OBCECCBCECCO......',
        '......OBBCCCPCCBO.......',
        '.......OOBCCCCBOO.......',
        '.......OBBSBBSBBO.......',
        '......OBOBBBBBOBO.......',
        '......OCOBBCCBOCO.......',
        '.......OOBBCCBOO........',
        '........OBBBBBBO........',
        '.......OBBO..OBBO.......',
        '.......OCCO..OCCO.......',
        '........OO....OO........',
        '........................'
      ],
      [
        '...........OO...........',
        '..........OBBO..........',
        '.........O....O.........',
        '........OBO..OBO........',
        '.......OBBOOOOBBO.......',
        '......OBBSBSBSBBBO......',
        '......OBBBBBBBBBBO......',
        '......OBBCCBBBCCBO......',
        '......OBCECCBCECCO......',
        '......OBBCCCPCCBO.......',
        '.......OOBCCCCBOO.......',
        '.......OBBSBBSBBO.......',
        '.......OBBBBBBBBO.......',
        '......OCOBBCCBOCO.......',
        '.......OOBBCCBOO........',
        '........OBBBBBBO........',
        '........OBBOOBBO........',
        '........OCCOOCCO........',
        '.........OO..OO.........',
        '........................'
      ]
    ],

    // Peeking out of a cozy cardboard box!
    box: [
      [
        '........................',
        '........................',
        '.........O....O.........',
        '........OBO..OBO........',
        '.......OBBOOOOBBO.......',
        '......OBBSBSBSBBBO......',
        '......OBBBBBBBBBBO......',
        '......OBBCCBBBCCBO......',
        '......OBCECCBCECCO......',
        '.....OOBBCCCPCCBOO......',
        '....OkkOBBCCCCBOkkO.....',
        '...OkkkkOOBBBBOOkkkO....',
        '..OkkkkkkkkkkkkkkkkkO...',
        '..OOOOOOOOOOOOOOOOOOO...',
        '...OkkkkkkkkkkkkkkkO....',
        '...OkkKkkkkkkkkkKkkO....',
        '...OkkkkkkkkkkkkkkkO....',
        '...OkkkkkkkkkkkkkkkO....',
        '....OOOOOOOOOOOOOOO.....',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........................',
        '.........O....O.........',
        '........OBO..OBO........',
        '.......OBBOOOOBBO.......',
        '......OBBSBSBSBBBO......',
        '......OBBBBBBBBBBO......',
        '......OBBCCBBBCCBO......',
        '.....OOBCOCCBCOCOO......',
        '....OkkOBBCCCPCCBOkO....',
        '...OkkkkOOBBBBOOkkkO....',
        '..OkkkkkkkkkkkkkkkkkO...',
        '..OOOOOOOOOOOOOOOOOOO...',
        '...OkkkkkkkkkkkkkkkO....',
        '...OkkKkkkkkkkkkKkkO....',
        '...OkkkkkkkkkkkkkkkO....',
        '...OkkkkkkkkkkkkkkkO....',
        '....OOOOOOOOOOOOOOO.....',
        '........................'
      ]
    ],

    // Music vibing pose: cat wearing pixel headphones, bobbing head to the beat!
    music: [
      [
        '........................',
        '.......OOOOOOOOO........',
        '......OGGGGGGGGGO.......',
        '.....OG.O....O..GO......',
        '.....OGOBO..OBO.GO......',
        '....OGOBBOOOOBBOGO......',
        '....OGOBBSBSBSBBGO......',
        '....OGOBBBBBBBBBGO......',
        '....OGOBBCCBBBCCGO......',
        '....OOOBCOCCBCOCOO......',
        '.....OBPCCCPCCPBO.......',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '.......OOOOOOOOO........',
        '......OGGGGGGGGGO.......',
        '.....OG.O....O..GO......',
        '.....OGOBO..OBO.GO......',
        '....OGOBBOOOOBBOGO......',
        '....OGOBBSBSBSBBGO......',
        '....OGOBBBBBBBBBGO......',
        '....OGOBBCCBBBCCGO......',
        '....OOOBCOCCBCOCOO......',
        '.....OBPCCCPCCPBO...OO..',
        '......OBBCCCCBO....OBSO.',
        '.......OOBBBBOO....OSBO.',
        '......OBBSBBSBBO...OBO..',
        '......OBBBBBBBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ]
    ],

    // Grooming / paw-washing idle animation (4 frames: raise paw, lick, wipe cheek, settle)
    groom: [
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '....OOOBBBBBBBBO...OBO..',
        '...OCCOBBCCCCBBO..OBSO..',
        '....OOOBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '....OOOBBCCPPCCBO.......',
        '...OCCOBBCCCCBO....OO...',
        '....OO.OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '....OOOBBBBBBBBBBO......',
        '...OCCOBBCCBBBCCBO......',
        '....OOOBCOCCBCOCOO......',
        '.....OBPCCCPCCPBO...OO..',
        '......OBBCCCCBO....OBSO.',
        '.......OOBBBBOO....OSBO.',
        '......OBBSBBSBBO...OBO..',
        '......OBBBBBBBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '....OOOBBBBBBBBO...OBO..',
        '...OCCOBBCCCCBBO..OBSO..',
        '....OOOBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ]
    ],

    // Big cozy stretch before sleeping or resting (3 frames: arch & extend -> deep stretch -> tuck)
    stretch: [
      [
        '........................',
        '........................',
        '..OO....................',
        '.OBSO...................',
        '.OSBO...................',
        '..OBO...................',
        '...OBO..........O....O..',
        '...OBBO........OBO..OBO.',
        '....OBBO......OBBOOOOBBO',
        '....OBBSOOOO.OBBSBSBSBBO',
        '....OBBBBBBBOBBBBBBBBBBO',
        '.....OBBSBSBBBBCCBBBCCBO',
        '.....OBBBBBBBBBCOCCBCOCO',
        '.....OBBBOOBBBBCCCPCCBO.',
        '.....OBBO..OOBBBCCCCBO..',
        '.....OBBO....OBBBBBBO...',
        '....OBBO......OOBBBO....',
        '....OCCO........OBBOO...',
        '.....OO..........OCCOO..',
        '..................OOO...'
      ],
      [
        '........................',
        '...OO...................',
        '..OBSO..................',
        '..OSBO..................',
        '...OBO..................',
        '...OBO..................',
        '....OBO.................',
        '....OBBO........O....O..',
        '.....OBBO......OBO..OBO.',
        '....OBBSOOOO..OBBOOOOBBO',
        '....OBBBBBBB.OBBSBSBSBBO',
        '.....OBBSBSBOBBBBBBBBBBO',
        '.....OBBBBBBBBBCCBBBCCBO',
        '.....OBBBOOBBBBCOCCBCOCO',
        '.....OBBO..OOBBCCCPCCBO.',
        '....OBBO.....OBBBCCCBO..',
        '...OBBO.......OOBBBBO...',
        '...OCCO.........OBBBOO..',
        '....OO...........OOCCOO.',
        '....................OOO.'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '....OOOOOOOBBSBSBSBBBO..',
        '...OBBSBSBBBBBBBBBBBBO..',
        '..OBBBBBBBBBBBCCBBBCCBO.',
        '..OBBSBSBBBBBBCOCCBCOCOO',
        '..OBBBBBBBBBBBCCCPCCCO..',
        '..OBBOOOOBBBBBCCCCCCO...',
        '..OBBSBSOBBBBBCCCCCO....',
        '...OOOOOOOOOOOCCOOCCO...',
        '..............OOOOOO....'
      ]
    ],

    // Standing on hind legs scratching the scratching post! (2 frames: alternating front paws raking up/down)
    scratching: [
      [
        '........................',
        '.........O....O.........',
        '........OBO..OBO........',
        '.......OBBOOOOBBO.......',
        '......OBBSBSBSBBBO......',
        '......OBBBBBBBBBBO......',
        '......OBBCCBBBCCBO......',
        '......OBCECCBCECCO......',
        '......OBBCCCPCCBO.......',
        '.......OBBCCCCBO.OO.....',
        '......OBBSBBSBBOOCCO....',
        '......OBBBBBBBBO.OO.....',
        '......OBBCCCCBBOOO......',
        '.....OBBBCCCCBBOCO......',
        '....OBSO.OBBBBO.OO......',
        '...OSBO..OBBBBO.........',
        '...OBO...OBBOOBO........',
        '....OO...OCCOOCCO.......',
        '..........OO..OO........',
        '........................'
      ],
      [
        '........................',
        '........................',
        '.........O....O.........',
        '........OBO..OBO........',
        '.......OBBOOOOBBO.......',
        '......OBBSBSBSBBBO......',
        '......OBBBBBBBBBBO......',
        '......OBBCCBBBCCBO......',
        '......OBCOCCBCOCOO......',
        '......OBPCCCPCCPBO......',
        '.......OBBCCCCBOOO......',
        '......OBBSBBSBBOCO......',
        '......OBBBBBBBBOOO......',
        '......OBBCCCCBBOCCO.....',
        '.....OBSOOBBBBO.OO......',
        '....OSBO.OBBBBO.........',
        '....OBO..OBBOOBO........',
        '.....OO..OCCOOCCO.......',
        '..........OO..OO........',
        '........................'
      ]
    ],

    // Drinking / munching happily from the floor bowl! (2 frames: lean down & lap up)
    drink: [
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '..OO..........O....O....',
        '.OBSO........OBO..OBO...',
        '.OSBO.......OBBOOOOBBO..',
        '..OBO......OBBSBSBSBBBO.',
        '..OSBO....OBBBBBBBBBBBBO',
        '...OBO..OOBBSBSBBBCCBBBO',
        '...OBBOOBBBBBBBBBCOCCBOO',
        '....OBBSBSBBBBBBBCCCPBO.',
        '....OBBBBBBBBBBBBPCCCO..',
        '.....OBBBBBBBBBBBCCCCO..',
        '.....OBBO.OOOO..OBBO....',
        '.....OBBO.......OBBO....',
        '.....OCCO.......OCCO....',
        '......OO.........OO.....',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '...OO...................',
        '..OBSO........O....O....',
        '..OSBO.......OBO..OBO...',
        '...OBO......OBBOOOOBBO..',
        '...OSBO....OBBSBSBSBBBO.',
        '...OBO..OOBBBBBBBBBBBBBO',
        '...OBBOOBBSBSBBBBBCCBBBO',
        '....OBBBBBBBBBBBBCOCCBOO',
        '....OBBSBSBBBBBBBPCCCPBO',
        '.....OBBBBBBBBBBBBPPCCO.',
        '.....OBBO.OOOO..OBBO....',
        '.....OBBO.......OBBO....',
        '.....OCCO.......OCCO....',
        '......OO.........OO.....',
        '........................'
      ]
    ],

    // Mesmerized watching the aquarium fish swim left & right! (2 frames: eyes tracking left / right)
    watch: [
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBECCBBECCBO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCCEBBCBECO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCCCBO.....OO..',
        '.......OOBBBBOO....OBSO.',
        '......OBBSBBSBBO...OSBO.',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ]
    ],

    // Cool crouched balance pose riding the skateboard! (2 frames: wind-swept tail & confident stance)
    skate: [
      [
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '..........OBBSBSBSBBBO..',
        '..........OBBBBBBBBBBO..',
        '.OOOO.....OBBCCBBBCCBO..',
        'OBSSBO....OBCECCBCECCO..',
        '.OOOOBBO..OBBCCCPCCBO...',
        '....OBBBOOOBBBCCCCBO....',
        '....OBBSBSBBBBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '.....OBBBBBBBBBBBBO.....',
        '....OBBO..OOOO..OBBO....',
        '....OCCO........OCCO....',
        '.....OO..........OO.....',
        '........................',
        '........................'
      ],
      [
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '...........OBBOOOOBBO...',
        '..........OBBSBSBSBBBO..',
        '..OOO.....OBBBBBBBBBBO..',
        '.OBSBO....OBBCCBBBCCBO..',
        '..OOOBBO..OBCECCBCECCO..',
        '....OBBBO.OBBCCCPCCBO...',
        '....OBBBOOOBBBCCCCBO....',
        '....OBBSBSBBBBBBBBO.....',
        '....OBBBBBBBBBBBBBBO....',
        '....OBBSBSBBBBBBCCBO....',
        '.....OBBBBBBBBBBBBO.....',
        '....OBBO..OOOO..OBBO....',
        '....OCCO........OCCO....',
        '.....OO..........OO.....',
        '........................',
        '........................'
      ]
    ],

    // Typing on the mini laptop! (2 frames: alternating paws tapping keys with focused cute face)
    typing: [
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCECCBCECCO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '.....OOBBBBBBBBO...OBO..',
        '....OCCOBCCCCBBO..OBSO..',
        '.....OOOBBCCCCBBO.OBBO..',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCECCBCECCO.......',
        '.....OBBCCCPCCBO....OO..',
        '......OBBCCCCBO....OBSO.',
        '.......OOBBBBOO....OSBO.',
        '......OBBSBBSBBO...OBO..',
        '......OBBBBBBBBOO.OBSO..',
        '......OBBCCCCBOCCOOBO...',
        '......OBOCCOBCOOOOBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ]
    ],

    // Sniffing the ground intently for buried treasure! (2 frames)
    sniff: [
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '..OO..........O....O....',
        '.OBSO........OBO..OBO...',
        '.OSBO.......OBBOOOOBBO..',
        '..OBO......OBBSBSBSBBBO.',
        '..OSBO....OBBBBBBBBBBBBO',
        '...OBO..OOBBSBSBBBCCBBBO',
        '...OBBOOBBBBBBBBBCECCBOO',
        '....OBBSBSBBBBBBBCCCPBO.',
        '....OBBBBBBBBBBBBCCCCO..',
        '.....OBBBBBBBBBBBCCCCO..',
        '.....OBBO.OOOO..OBBO....',
        '.....OBBO.......OBBO....',
        '.....OCCO.......OCCO....',
        '......OO.........OO.....',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '...OO...................',
        '..OBSO.........O....O...',
        '..OSBO........OBO..OBO..',
        '...OBO.......OBBOOOOBBO.',
        '...OSBO.....OBBSBSBSBBBO',
        '...OBO..OO.OBBBBBBBBBBBO',
        '...OBBOOBBSBBBBBBCCBBBBO',
        '....OBBBBBBBBBBBBCECCBOO',
        '....OBBSBSBBBBBBBPPCCBO.',
        '.....OBBBBBBBBBBBCCCCO..',
        '.....OBBO.OOOO..OBBO....',
        '.....OBBO.......OBBO....',
        '.....OCCO.......OCCO....',
        '......OO.........OO.....',
        '........................'
      ]
    ],

    // Digging up buried treasure with alternating front paws! (2 frames)
    dig: [
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '..OO....................',
        '.OBSO........O....O.....',
        '.OSBO.......OBO..OBO....',
        '..OBO......OBBOOOOBBO...',
        '..OSBO....OBBSBSBSBBBO..',
        '...OBO..OOBBBBBBBBBBBBO.',
        '...OBBOOBBSBSBBBBCCBBBO.',
        '....OBBBBBBBBBBBBCOCCBOO',
        '....OBBSBSBBBBBBBCCCPBO.',
        '....OBBBBBBBBBBBBCCCCO..',
        '.....OBBBBBBBBBBBOOOO...',
        '....OBBO..OOOO..OBBO....',
        '...OBBO..........OCCO...',
        '...OCCO...........OO....',
        '....OO..................',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '...OO...................',
        '..OBSO.......O....O.....',
        '..OSBO......OBO..OBO....',
        '...OBO.....OBBOOOOBBO...',
        '...OSBO...OBBSBSBSBBBO..',
        '...OBO..OOBBBBBBBBBBBBO.',
        '...OBBOOBBSBSBBBBCCBBBO.',
        '....OBBBBBBBBBBBBCOCCBOO',
        '....OBBSBSBBBBBBBCCCPBO.',
        '....OBBBBBBBBBBBBCCCCO..',
        '.....OBBBBBBBBBBBBO.....',
        '....OBBO..OOOO.OBBO.....',
        '...OBBO........OCCO.....',
        '...OCCO.........OO......',
        '....OO..................',
        '........................'
      ]
    ],

    // Paid Emote 1: Disco Dance (4 frames: alternating groovy paws up!)
    dance: [
      [
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBPCCCPCCPBO..OO...',
        '......OBBCCCCBO...OCCO..',
        '....OO.OOBBBBOO....OBO..',
        '...OCCOOBBSBBSBBO.OBSO..',
        '....OO.OBBBBBBBBO..OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......',
        '........................',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBPCCCPCCPBO.......',
        '......OBBCCCCBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '.....OOBBSBBSBBOO.OSBO..',
        '....OCCOBBBBBBBOCCOOBO..',
        '.....OOOBBCCCCBOOOOBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......',
        '........................'
      ],
      [
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '...OOOBPCCCPCCPBO.......',
        '..OCCOOBBCCCCBO....OO...',
        '...OBO.OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBOO..OBO..',
        '......OBBCCCCBOCCOOBSO..',
        '......OBBCCCCBOOOOBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......',
        '........................',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCOCCBCOCOO.......',
        '.....OBPCCCPCCPBO.......',
        '......OBBCCCCBO.....OO..',
        '.......OOBBBBOO....OBSO.',
        '.....OOBBSBBSBBOO..OSBO.',
        '....OCCOBBBBBBBOCCOOBO..',
        '.....OOOBBCCCCBOOOOBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......',
        '........................'
      ]
    ],

    // Paid Emote 2: Belly Roll (2 frames: flopped on back showing cute cream belly & wiggling paws!)
    roll: [
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.....OO......OO.........',
        '....OCCO....OCCO........',
        '....OBBO....OBBO........',
        '....OOBBBBBBBBOO.O....O.',
        '...OBBCCCCCCCCBBOOBO.OBO',
        '..OBBSBCCCCCCBBSBOBBOOBO',
        '..OBBBBCCCCCCBBBBBSBSBBO',
        '..OBBSBCCCCCCBBBBBBBBBBO',
        '...OBBBBBBBBBBBBBCCBBCCO',
        '....OBBSBSBBBBBBBCOCCBOO',
        '.....OOOOOOOOOOOOCCCPBO.',
        '.................OOOOO..',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '......OO......OO........',
        '.....OCCO....OCCO.......',
        '.....OBBO....OBBO.......',
        '....OOBBBBBBBBOO........',
        '...OBBCCCCCCCCBB.O....O.',
        '..OBBSBCCCCCCBBBOOBO.OBO',
        '..OBBBBCCCCCCBBBBOBBOOBO',
        '..OBBSBCCCCCCBBBBBSBSBBO',
        '...OBBBBBBBBBBBBBBBBBBBO',
        '....OBBSBSBBBBBBBCCBBCCO',
        '.....OOOOOOOOOOOOCCCPBO.',
        '.................OOOOO..',
        '........................',
        '........................'
      ]
    ],

    // Paid Emote 3: Cat Loaf (2 frames: ultra-cozy tucked-in bread loaf blinking!)
    loaf: [
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '....OOOOOO.OBBOOOOBBO...',
        '...OBBSBSBOBBSBSBSBBBO..',
        '..OBBBBBBBBBBBBBBBBBBO..',
        '..OBBSBSBBBBBBCCBBBCCBO.',
        '..OBBBBBBBBBBBCECCBCECCO',
        '..OBBSBSBBBBBBCCCPCCCO..',
        '..OBBBBBBBBBBBCCCCCCOO..',
        '...OBBBBBBBBBBBCCCCOO...',
        '....OOOOOOOOOOOOOOOO....',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '........................',
        '.............O....O.....',
        '............OBO..OBO....',
        '....OOOOOO.OBBOOOOBBO...',
        '...OBBSBSBOBBSBSBSBBBO..',
        '..OBBBBBBBBBBBBBBBBBBO..',
        '..OBBSBSBBBBBBCCBBBCCBO.',
        '..OBBBBBBBBBBBCOCCBCOCOO',
        '..OBBSBSBBBBBBCCCPCCCO..',
        '..OBBBBBBBBBBBCCCCCCOO..',
        '...OBBBBBBBBBBBCCCCOO...',
        '....OOOOOOOOOOOOOOOO....',
        '........................'
      ]
    ],

    // Paid Emote 4: Cute Blep (2 frames: sitting cat sticking out tiny pink pixel tongue!)
    blep: [
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCECCBCECCO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCPPBO....OO...',
        '.......OOBBBBOO...OBSO..',
        '......OBBSBBSBBO..OSBO..',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ],
      [
        '........................',
        '........................',
        '........................',
        '........O....O..........',
        '.......OBO..OBO.........',
        '......OBBOOOOBBO........',
        '.....OBBSBSBSBBBO.......',
        '.....OBBBBBBBBBBO.......',
        '.....OBBCCBBBCCBO.......',
        '.....OBCECCBCECCO.......',
        '.....OBBCCCPCCBO........',
        '......OBBCCPPBO.....OO..',
        '.......OOBBPPBO....OBSO.',
        '......OBBSBBSBBO...OSBO.',
        '......OBBBBBBBBO...OBO..',
        '......OBBCCCCBBO..OBSO..',
        '......OBBCCCCBBO.OBBO...',
        '......OBOCCOBCCOOBBO....',
        '......OCCOOCCOOCCOO.....',
        '.......OOOOOOOOOOO......'
      ]
    ],

    // Paid Emote 5: Acrobatic Backflip (2 frames: mid-air joyful tucked somersault!)
    backflip: [
      [
        '........................',
        '........................',
        '.........O....O.........',
        '........OBO..OBO........',
        '.......OBBOOOOBBO.......',
        '......OBBSBSBSBBBO......',
        '......OBBBBBBBBBBO......',
        '......OBBCCBBBCCBO......',
        '......OBCOCCBCOCOO......',
        '......OBPCCCPCCPBO......',
        '.....OOBBBCCCCBBBOO.....',
        '....OCCOBBSBBSBBOCCO....',
        '.....OO.OBBBBBBO.OO.....',
        '.......OBBCCCCBBO.......',
        '........OCCOOCCO........',
        '.........OO..OO.........',
        '........................',
        '........................',
        '........................',
        '........................'
      ],
      [
        '........................',
        '........................',
        '........................',
        '.........O....O.........',
        '........OBO..OBO........',
        '.......OBBOOOOBBO.......',
        '......OBBSBSBSBBBO......',
        '......OBBBBBBBBBBO......',
        '......OBBCCBBBCCBO......',
        '......OBCECCBCECCO......',
        '......OBPCCCPCCPBO......',
        '......OOBBCCCCBBOO......',
        '.....OCCOBBBBBBOCCO.....',
        '......OOOBBBBBBOOO......',
        '.......OBBO..OBBO.......',
        '.......OCCO..OCCO.......',
        '........OO....OO........',
        '........................',
        '........................',
        '........................'
      ]
    ]
  };

  const BOX_COLORS = {
    k: '#c98842', // cardboard light
    K: '#9e6225'  // cardboard tape / shade
  };

  function renderFrame(canvas, stateName, frameIdx, colorKey, facingLeft, hatId, sweaterId, accessoryId, animMeta) {
    const ctx = canvas.getContext('2d');
    const palette = PALETTES[colorKey] || PALETTES.ginger;
    const anim = FRAMES[stateName] || FRAMES.sit;
    const idx = frameIdx % anim.length;
    const grid = anim[idx];
    const meta = animMeta || null;
    const forceBlink = Boolean(meta && meta.blink);
    const earAlert = Boolean(meta && meta.earPerk);
    const eyeColorId = (meta && meta.eyeColor) || 'default';
    const eyeSpec = eyeColorId !== 'default' ? EYE_COLORS.find((e) => e.id === eyeColorId) : null;

    const headAnchors = HEAD_ANCHORS[stateName] || HEAD_ANCHORS.sit;
    const [headCenterX, headTopY] = headAnchors[idx % headAnchors.length];

    const w = canvas.width;
    const h = canvas.height;
    const pixel = Math.min(w / GRID_W, h / GRID_H);
    const offsetX = Math.floor((w - GRID_W * pixel) / 2);
    const offsetY = Math.floor(h - GRID_H * pixel);

    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = false;

    // Wings render behind/beside body if equipped (not in box/sleep)
    if (accessoryId === 'wings' && stateName !== 'box' && stateName !== 'sleep') {
      const spec = ACC_SHAPES.wings;
      const anchors = NECK_ANCHORS[stateName] || NECK_ANCHORS.sit;
      const [ax, ay] = anchors[idx % anchors.length];
      const sx = ax + spec.dx;
      const sy = ay + spec.dy;
      for (let ry = 0; ry < spec.rows.length; ry++) {
        for (let rx = 0; rx < spec.rows[ry].length; rx++) {
          const ch = spec.rows[ry][rx];
          if (!ACC_COLORS[ch]) continue;
          const x = sx + rx;
          const y = sy + ry;
          if (x < 0 || x >= GRID_W || y < 0 || y >= GRID_H) continue;
          const gx = facingLeft ? (GRID_W - 1 - x) : x;
          ctx.fillStyle = ACC_COLORS[ch];
          ctx.fillRect(Math.floor(offsetX + gx * pixel), Math.floor(offsetY + y * pixel), Math.ceil(pixel), Math.ceil(pixel));
        }
      }
    }

    for (let y = 0; y < GRID_H; y++) {
      const row = grid[y];
      if (!row) continue;
      for (let x = 0; x < GRID_W; x++) {
        let ch = row[x];
        if (!ch || ch === '.') continue;
        if (forceBlink && ch === 'E') ch = 'O';
        // Subtle inner-ear blush/alert glint when cursor approaches (zero pixel detachment!)
        if (earAlert && ch === 'B' && y === headTopY - 1 && stateName !== 'sleep' && stateName !== 'box' && stateName !== 'held') {
          ch = 'P';
        }
        let fill = palette[ch] || BOX_COLORS[ch];
        if (ch === 'E' && eyeSpec) {
          if (eyeSpec.left && eyeSpec.right) {
            fill = x < headCenterX ? eyeSpec.left : eyeSpec.right;
          } else if (eyeSpec.hex) {
            fill = eyeSpec.hex;
          }
        }
        if (!fill) continue;

        const gx = facingLeft ? (GRID_W - 1 - x) : x;
        ctx.fillStyle = fill;
        ctx.fillRect(
          Math.floor(offsetX + gx * pixel),
          Math.floor(offsetY + y * pixel),
          Math.ceil(pixel),
          Math.ceil(pixel)
        );
      }
    }

    // Sweater overlay (skip when inside box)
    if (sweaterId && sweaterId !== 'none' && SWEATER_COLORS[sweaterId] && stateName !== 'box') {
      const swColors = SWEATER_COLORS[sweaterId];
      const torsoSpec = TORSO_ANCHORS[stateName] || TORSO_ANCHORS.sit;
      const shape = torsoSpec.shape;
      const [startX, startY] = torsoSpec.pos[idx % torsoSpec.pos.length];

      for (let sy = 0; sy < shape.length; sy++) {
        const srow = shape[sy];
        for (let sx = 0; sx < srow.length; sx++) {
          const ch = srow[sx];
          if (!ch || ch === '.' || !swColors[ch]) continue;
          const x = startX + sx;
          const y = startY + sy;
          if (x < 0 || x >= GRID_W || y < 0 || y >= GRID_H) continue;
          const baseCh = grid[y] && grid[y][x];
          if (baseCh !== 'B' && baseCh !== 'S' && baseCh !== 'C') continue;
          const gx = facingLeft ? (GRID_W - 1 - x) : x;
          ctx.fillStyle = swColors[ch];
          ctx.fillRect(
            Math.floor(offsetX + gx * pixel),
            Math.floor(offsetY + y * pixel),
            Math.ceil(pixel),
            Math.ceil(pixel)
          );
        }
      }
    }

    // Foreground accessories (glasses, headphones, scarf, bowtie)
    if (
      accessoryId &&
      accessoryId !== 'none' &&
      accessoryId !== 'wings' &&
      !(accessoryId === 'headphones' && stateName === 'music') &&
      ACC_SHAPES[accessoryId]
    ) {
      const spec = ACC_SHAPES[accessoryId];
      const anchors = spec.anchor === 'head'
        ? (HEAD_ANCHORS[stateName] || HEAD_ANCHORS.sit)
        : (NECK_ANCHORS[stateName] || NECK_ANCHORS.sit);
      const [ax, ay] = anchors[idx % anchors.length];
      const sx = ax + spec.dx;
      const sy = ay + spec.dy;
      for (let ry = 0; ry < spec.rows.length; ry++) {
        for (let rx = 0; rx < spec.rows[ry].length; rx++) {
          const ch = spec.rows[ry][rx];
          if (!ACC_COLORS[ch]) continue;
          const x = sx + rx;
          const y = sy + ry;
          if (x < 0 || x >= GRID_W || y < 0 || y >= GRID_H) continue;
          const gx = facingLeft ? (GRID_W - 1 - x) : x;
          ctx.fillStyle = ACC_COLORS[ch];
          ctx.fillRect(Math.floor(offsetX + gx * pixel), Math.floor(offsetY + y * pixel), Math.ceil(pixel), Math.ceil(pixel));
        }
      }
    }

    // Hat overlay
    if (hatId && hatId !== 'none' && HAT_SHAPES[hatId]) {
      const shape = HAT_SHAPES[hatId];
      const anchors = HEAD_ANCHORS[stateName] || HEAD_ANCHORS.sit;
      const [anchorX, anchorY] = anchors[idx % anchors.length];
      const startX = anchorX - 5;
      const startY = anchorY - 4;

      for (let hy = 0; hy < shape.length; hy++) {
        const hrow = shape[hy];
        for (let hx = 0; hx < hrow.length; hx++) {
          const ch = hrow[hx];
          if (!ch || ch === '.' || !HAT_COLORS[ch]) continue;
          const x = startX + hx;
          const y = startY + hy;
          if (x < 0 || x >= GRID_W || y < 0 || y >= GRID_H) continue;
          const gx = facingLeft ? (GRID_W - 1 - x) : x;
          ctx.fillStyle = HAT_COLORS[ch];
          ctx.fillRect(
            Math.floor(offsetX + gx * pixel),
            Math.floor(offsetY + y * pixel),
            Math.ceil(pixel),
            Math.ceil(pixel)
          );
        }
      }
    }
  }

  // Pixel-art wind-up toy mouse (12x8)
  function renderMouse(canvas, frameIdx, facingLeft) {
    const ctx = canvas.getContext('2d');
    const frames = [
      [
        '.....oo.....',
        '....oeeo....',
        '..ooommmoo..',
        '.oommmmmemo.',
        'oo.ommmmmpo.',
        '....oooooo..',
        '....o....o..'
      ],
      [
        '.....oo.....',
        '....oeeo....',
        '..ooommmoo..',
        '.oommmmmemo.',
        '.o.ommmmmpo.',
        '....oooooo..',
        '.....o..o...'
      ]
    ];
    const colors = { o: '#362c38', m: '#a8b0c0', e: '#ff96ad', p: '#ff5c8a' };
    const grid = frames[frameIdx % 2];
    const px = Math.min(canvas.width / 12, canvas.height / 7);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 12; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        const gx = facingLeft ? (11 - x) : x;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(gx * px), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  // Empty cardboard box on the floor (16x10)
  function renderEmptyBox(canvas) {
    const ctx = canvas.getContext('2d');
    const grid = [
      '..oooooooooooo..',
      '.okkkkkkkkkkkko.',
      'okkkkkkkkkkkkkko',
      'oooooooooooooooo',
      '.okkkkkkkkkkkko.',
      '.okkKkkkkkkKkko.',
      '.okkkkkkkkkkkko.',
      '.okkkkkkkkkkkko.',
      '..oooooooooooo..'
    ];
    const colors = { o: '#471e0d', k: '#c98842', K: '#9e6225' };
    const px = Math.min(canvas.width / 16, canvas.height / 9);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 16; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(x * px), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  // Pixel-art trampoline (18x8)
  function renderTrampoline(canvas, bounceFrame = 0) {
    const ctx = canvas.getContext('2d');
    const grid = bounceFrame
      ? [
          '..................',
          '.oooooooooooooooo.',
          'orbbbbbbbbbbbbbbro',
          '.oooooooooooooooo.',
          '..oo..........oo..',
          '..oo..........oo..',
          '..oo..........oo..'
        ]
      : [
          '.oooooooooooooooo.',
          'orbbbbbbbbbbbbbbro',
          '.oooooooooooooooo.',
          '..oo..........oo..',
          '..oo..........oo..',
          '..oo..........oo..',
          '..................'
        ];
    const colors = { o: '#362218', r: '#e6495c', b: '#3b82f6' };
    const px = Math.min(canvas.width / 18, canvas.height / 7);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 18; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(x * px), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  // Cozy pixel cat bed (18x8)
  function renderCatBed(canvas) {
    const ctx = canvas.getContext('2d');
    const grid = [
      '....oooooooooo....',
      '..ooppppppppppoo..',
      '.opppccccccccpppo.',
      'opppccccccccccpppo',
      'oppppppppppppppppo',
      'opddddddddddddddpo',
      '.oooooooooooooooo.'
    ];
    const colors = { o: '#471e0d', p: '#e66478', d: '#b83b50', c: '#fff0db' };
    const px = Math.min(canvas.width / 18, canvas.height / 7);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 18; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(x * px), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  // Pixel-art scratching post (12x16) with subtle shake frame
  function renderScratchPost(canvas, shakeFrame) {
    const ctx = canvas.getContext('2d');
    const grid = [
      '...oooooo...',
      '..oppppppo..',
      '...oooooo...',
      '....orrr....',
      '....oyyy....',
      '....orrr....',
      '....oyyy....',
      '....orrr....',
      '....oyyy....',
      '....orrr....',
      '....oyyy....',
      '....orrr....',
      '..oooooooo..',
      '.oppppppppo.',
      '.oddddddddo.',
      '..oooooooo..'
    ];
    const colors = { o: '#471e0d', p: '#e8b88a', d: '#b57b4a', r: '#d4a373', y: '#faedcd' };
    const px = Math.min(canvas.width / 12, canvas.height / 16);
    const ox = shakeFrame ? Math.round(px * 0.5) : 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 12; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(x * px + ox), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  // Pixel-art food & water bowl (14x7)
  function renderBowl(canvas, frameIdx) {
    const ctx = canvas.getContext('2d');
    const shimmer = frameIdx % 2 === 1;
    const grid = [
      '...oooooooo...',
      '..o' + (shimmer ? 'wbbwwbbw' : 'bbwbbwbb') + 'o..',
      '.oorrrrrrrroo.',
      '.orrrrrrrrrro.',
      '.orrrwwwwrrro.',
      '.oddddddddddo.',
      '..oooooooooo..'
    ];
    const colors = { o: '#3b1c12', r: '#e6495c', d: '#b5283d', w: '#fff5eb', b: '#58b4e8' };
    const px = Math.min(canvas.width / 14, canvas.height / 7);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 14; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(x * px), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  // Pixel-art mini aquarium (16x11) with animated swimming goldfish & rising bubbles!
  function renderAquarium(canvas, frameIdx) {
    const ctx = canvas.getContext('2d');
    const f = frameIdx % 4;
    const fishRows = [
      ['.owwwwwwwwwwwwo.', '.owwwbwwwwwwwwo.', '.owwffowwwwwwwo.', '.owwwwwwwwwwwwo.', '.owwwwwwbwwwwwo.'],
      ['.owwwwwwwwwwwwo.', '.owwwwwbwwwwwwo.', '.owwwwwffowwwwo.', '.owwwwwwwwwwwwo.', '.owwwwwwwbwwwwo.'],
      ['.owwwwwwwwwwwwo.', '.owwwwwwwbwwwwo.', '.owwwwwwwwffowo.', '.owwwwwwwwwwwwo.', '.owwwbwwwwwwwwo.'],
      ['.owwwwwwwwwwwwo.', '.owwwwwbwwwwwwo.', '.owwwwwwoffwwwo.', '.owwwwwwwwwwwwo.', '.owwwwwwwwbwwwo.']
    ][f];
    const grid = [
      '.oooooooooooooo.',
      '.okkkkkkkkkkkko.',
      ...fishRows,
      '.owwggwwwwggwwo.',
      '.owggwwwwwggwwo.',
      '.osssssssssssso.',
      '.oooooooooooooo.'
    ];
    const colors = {
      o: '#1e293b',
      k: '#475569',
      w: '#7dd3fc',
      b: '#e0f2fe',
      f: '#fb923c',
      g: '#22c55e',
      s: '#fde68a'
    };
    const px = Math.min(canvas.width / 16, canvas.height / 11);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 16; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(x * px), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  // Pixel-art skateboard (18x6) with spinning wheels
  function renderSkateboard(canvas, wheelFrame) {
    const ctx = canvas.getContext('2d');
    const wChar = wheelFrame % 2 === 0 ? 'y' : 'w';
    const grid = [
      'o................o',
      'ooorrrrrrrrrrrrooo',
      '.oooooooooooooooo.',
      '...oo........oo...',
      '..o' + wChar + 'o........o' + wChar + 'o..',
      '...oo........oo...'
    ];
    const colors = { o: '#1f2937', r: '#f97316', y: '#ffd166', w: '#38bdf8' };
    const px = Math.min(canvas.width / 18, canvas.height / 6);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 18; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(x * px), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  // Pixel-art mini laptop (16x10) with animated glowing code screen
  function renderLaptop(canvas, screenFrame) {
    const ctx = canvas.getContext('2d');
    const s = screenFrame % 2 === 0;
    const grid = [
      '..oooooooooooo..',
      '..osssssssssso..',
      '..os' + (s ? 'ccc..gg.' : 'cc..ggg.') + 'so..',
      '..os' + (s ? 'pp.cccc.' : 'ppp.ccc.') + 'so..',
      '..os' + (s ? 'gg..pp..' : 'g.cccc..') + 'so..',
      '..osssssssssso..',
      '.oooooooooooooo.',
      'okkkkwwwwwkkkko.',
      'okkkkkkkkkkkkko.',
      '.ooooooooooooo..'
    ];
    const colors = {
      o: '#1e293b',
      s: '#0f172a',
      c: '#38bdf8',
      g: '#4ade80',
      p: '#f472b6',
      k: '#94a3b8',
      w: '#e2e8f0'
    };
    const px = Math.min(canvas.width / 16, canvas.height / 10);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 16; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(x * px), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  // Pixel-art buried treasure mound (14x8) with sparkling golden glints!
  function renderTreasureMound(canvas, frameIdx) {
    const ctx = canvas.getContext('2d');
    const sp = frameIdx % 2 === 0;
    const grid = [
      sp ? '.....y........' : '........y.....',
      sp ? '....yyy.......' : '.......yyy....',
      '.....y...y....',
      '....oooooo....',
      '..ooddddddoo..',
      '.oddmmdmmdddo.',
      'odddmddddmdddo',
      'oooooooooooooo'
    ];
    const colors = { o: '#3b1c12', d: '#8d5524', m: '#c68642', y: '#ffd166' };
    const px = Math.min(canvas.width / 14, canvas.height / 8);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 14; x++) {
        const ch = grid[y][x];
        if (!colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(Math.floor(x * px), Math.floor(y * px), Math.ceil(px), Math.ceil(px));
      }
    }
  }

  const HOUSE_WALLPAPERS = [
    {
      id: 'cozy_wood',
      icon: '🪵',
      wallA: '#f7e6ce', wallB: '#efdac0', wainscot: '#c78c56', wainscotDark: '#9e6637',
      trim: '#6e3f1d', floorA: '#d9a46c', floorB: '#c88f55', rugA: '#d9534f', rugB: '#f7d08a',
      curtain: '#e06d53', sky: '#8ecae6', night: false
    },
    {
      id: 'sakura_wall',
      icon: '🌸',
      wallA: '#ffe4ec', wallB: '#ffd4e2', wainscot: '#f5b8c8', wainscotDark: '#d98fa5',
      trim: '#7a3b4e', floorA: '#e8c7b0', floorB: '#d6b097', rugA: '#ff8fab', rugB: '#fff0f5',
      curtain: '#ff7597', sky: '#bde0fe', night: false
    },
    {
      id: 'starry_night',
      icon: '🌙',
      wallA: '#1e2547', wallB: '#252d54', wainscot: '#313a66', wainscotDark: '#1c2240',
      trim: '#11162b', floorA: '#5c4b51', floorB: '#4a3b41', rugA: '#7c5cbf', rugB: '#fde68a',
      curtain: '#4f46e5', sky: '#0f172a', night: true
    },
    {
      id: 'cyber_loft',
      icon: '🌃',
      wallA: '#1b1f2e', wallB: '#23283d', wainscot: '#2d334d', wainscotDark: '#161926',
      trim: '#0c0e17', floorA: '#334155', floorB: '#283446', rugA: '#06b6d4', rugB: '#f43f5e',
      curtain: '#a855f7', sky: '#090d1a', night: true, neon: '#00f5d4'
    },
    {
      id: 'botanical',
      icon: '🌿',
      wallA: '#e3f0df', wallB: '#d4e7ce', wainscot: '#9c7a54', wainscotDark: '#785a3a',
      trim: '#4a3520', floorA: '#cfa16d', floorB: '#bc8d58', rugA: '#52b788', rugB: '#fefae0',
      curtain: '#40916c', sky: '#90e0ef', night: false
    }
  ];

  // Rich detailed pixel-art Cat Cottage exterior (48x42 grid!)
  function renderHouseExterior(canvas, isCatInside, frameIdx) {
    const ctx = canvas.getContext('2d');
    const W = 48;
    const H = 42;
    const px = Math.min(canvas.width / W, canvas.height / H);
    const ox = Math.floor((canvas.width - W * px) / 2);
    const oy = Math.floor(canvas.height - H * px);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;

    const r = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(ox + x * px), Math.floor(oy + y * px), Math.ceil(w * px), Math.ceil(h * px));
    };

    // Animated cozy chimney smoke puffs when cat is home!
    if (isCatInside) {
      const f = frameIdx % 4;
      const puffs = [
        [34, 5 - (f % 2), 3, 2],
        [36 + (f % 2), 2, 4, 2],
        [39, 0, 3, 2]
      ];
      puffs.forEach(([sx, sy, sw, sh], i) => {
        r(sx, sy, sw, sh, i === 0 ? 'rgba(255,255,255,0.85)' : 'rgba(235,240,250,0.65)');
      });
    }

    // Brick chimney
    r(32, 6, 7, 10, '#471e0d');
    r(33, 7, 5, 8, '#b8503c');
    r(33, 9, 5, 1, '#8c3626');
    r(33, 12, 5, 1, '#8c3626');
    r(31, 5, 9, 2, '#5c2c16');
    r(32, 6, 7, 1, '#d46a52');

    // Layered shingled terracotta pitched roof
    for (let row = 0; row < 12; row++) {
      const span = 12 + row * 3;
      const startX = Math.max(1, Math.floor((W - span) / 2));
      const actualW = Math.min(W - 2, span);
      r(startX - 1, 7 + row, actualW + 2, 1, '#471e0d');
      r(startX, 7 + row, actualW, 1, row % 2 === 0 ? '#d9534f' : '#c0392b');
      // Shingle highlights
      for (let sx = startX + (row % 2) * 2; sx < startX + actualW - 1; sx += 4) {
        r(sx, 7 + row, 2, 1, '#f07167');
      }
    }
    // Roof ridge beam & eaves shadow
    r(18, 6, 12, 2, '#6e3b1e');
    r(2, 19, 44, 2, '#471e0d');
    r(3, 19, 42, 1, '#8c4f2b');

    // Main cottage walls (cream plaster + timber frame beams)
    r(5, 21, 38, 19, '#471e0d');
    r(6, 21, 36, 18, '#fae8cf');
    // Subtle plaster texture bricks
    r(9, 24, 3, 1, '#ecd2b0');
    r(34, 26, 3, 1, '#ecd2b0');
    r(12, 34, 4, 1, '#ecd2b0');
    // Timber corner posts & crossbeam
    r(6, 21, 2, 18, '#8c532c');
    r(40, 21, 2, 18, '#8c532c');
    r(6, 21, 36, 1, '#a6683c');

    // Cozy window on the left with curtains, mullions & flower box!
    r(10, 24, 11, 9, '#471e0d');
    r(11, 25, 9, 7, isCatInside ? '#ffe17d' : '#7ea8be');
    if (isCatInside) {
      r(12, 26, 7, 5, '#fff3b0'); // Warm glowing lamp light inside
    }
    // Curtains
    r(11, 25, 2, 5, '#e06d53');
    r(18, 25, 2, 5, '#e06d53');
    // Window cross mullions
    r(15, 25, 1, 7, '#5c3317');
    r(11, 28, 9, 1, '#5c3317');
    // Flower box under window
    r(9, 33, 13, 3, '#471e0d');
    r(10, 34, 11, 2, '#9e5a2d');
    r(10, 32, 11, 2, '#38a169'); // leaves
    r(11, 32, 2, 1, '#ff5c8a');  // flower 1
    r(15, 32, 2, 1, '#ffd166');  // flower 2
    r(19, 32, 1, 1, '#ff5c8a');  // flower 3

    // Arched wooden cat-door on the right + paw crest + porch lantern
    r(26, 24, 11, 15, '#471e0d');
    r(27, 25, 9, 14, '#9c5a2d');
    r(28, 26, 7, 13, '#b8703c');
    // Door plank lines & brass knob
    r(31, 26, 1, 13, '#8c4c22');
    r(34, 32, 1, 1, '#ffd166');
    // Little cat-flap opening at bottom of door
    r(29, 34, 5, 5, '#471e0d');
    r(30, 35, 3, 4, isCatInside ? '#ffd166' : '#5c3317');
    // Cute paw plaque above door
    r(30, 22, 3, 2, '#ffd166');
    // Hanging warm porch lantern beside door
    r(23, 24, 2, 3, '#471e0d');
    r(23, 25, 2, 2, isCatInside ? '#ffeb85' : '#94a3b8');

    // Stone foundation & porch step
    r(3, 39, 42, 3, '#471e0d');
    r(4, 40, 40, 2, '#94a3b8');
    r(8, 40, 1, 2, '#64748b');
    r(18, 40, 1, 2, '#64748b');
    r(26, 40, 11, 2, '#cbd5e1'); // front step
  }

  // Offscreen sprite buffer for crisp furniture & cat compositing inside the room
  let _roomPropBuf = null;
  let _roomCatBuf = null;

  // Rich detailed pixel-art Cat House Interior (160x104 virtual pixels — Sims-4 style!)
  function renderHouseInterior(canvas, opts) {
    const ctx = canvas.getContext('2d');
    const W = 160;
    const H = 104;
    const sx = canvas.width / W;
    const sy = canvas.height / H;
    const wp = HOUSE_WALLPAPERS.find((w) => w.id === (opts && opts.wallpaper)) || HOUSE_WALLPAPERS[0];
    const animTick = (opts && opts.tick) || 0;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;

    const r = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x * sx), Math.floor(y * sy), Math.ceil(w * sx), Math.ceil(h * sy));
    };

    // 1. Upper Wallpaper (y: 0..42)
    r(0, 0, W, 44, wp.wallA);
    for (let x = 0; x < W; x += 8) {
      r(x, 0, 4, 44, wp.wallB);
    }
    // Wallpaper-specific rich details
    if (wp.id === 'starry_night') {
      const stars = [[12, 8], [26, 14], [48, 7], [116, 10], [134, 16], [148, 8], [96, 12]];
      stars.forEach(([px, py], i) => {
        const bright = (animTick + i) % 3 !== 0;
        r(px, py, 2, 2, bright ? '#fde68a' : '#93c5fd');
      });
    } else if (wp.id === 'sakura_wall') {
      [[14, 10], [32, 22], [112, 12], [138, 24], [146, 9]].forEach(([px, py]) => {
        r(px, py, 3, 2, '#ff8fab');
        r(px + 1, py - 1, 1, 4, '#ffb3c6');
      });
    } else if (wp.id === 'cyber_loft') {
      r(0, 4, W, 2, wp.neon || '#00f5d4'); // ceiling neon LED strip!
      r(0, 42, W, 2, '#f43f5e');
    } else if (wp.id === 'botanical') {
      [[10, 6], [28, 12], [116, 8], [144, 14]].forEach(([px, py]) => {
        r(px, py, 2, 10, '#52b788');
        r(px - 2, py + 2, 2, 2, '#74c69d');
        r(px + 2, py + 5, 2, 2, '#74c69d');
      });
    }

    // Crown molding
    r(0, 0, W, 3, wp.trim);

    // 2. Timber Wainscoting lower wall (y: 44..62)
    r(0, 43, W, 2, wp.trim);
    r(0, 45, W, 17, wp.wainscot);
    for (let x = 4; x < W; x += 12) {
      r(x, 47, 8, 13, wp.wainscotDark);
      r(x + 1, 48, 6, 11, wp.wainscot);
    }
    r(0, 61, W, 3, wp.trim); // baseboard

    // 3. Large Framed Window (center-left: x 52..92, y 10..40)
    r(50, 9, 44, 33, wp.trim);
    r(52, 11, 40, 29, wp.sky);
    if (wp.night) {
      r(58, 15, 5, 5, '#fef08a'); // moon
      r(60, 15, 3, 4, wp.sky);
      r(74, 16, 2, 2, '#ffffff');
      r(82, 22, 2, 2, '#fde68a');
    } else {
      r(58, 16, 10, 4, '#ffffff'); // fluffy cloud 1
      r(60, 14, 6, 2, '#ffffff');
      r(76, 22, 9, 3, '#ffffff');  // cloud 2
    }
    // Window mullions
    r(71, 11, 2, 29, wp.trim);
    r(52, 24, 40, 2, wp.trim);
    // Parted Curtains
    r(52, 11, 7, 29, wp.curtain);
    r(85, 11, 7, 29, wp.curtain);
    r(49, 8, 46, 2, wp.trim); // curtain rod
    // Potted plant on windowsill!
    r(50, 39, 44, 3, wp.wainscot);
    r(76, 34, 6, 5, '#c86d51'); // terracotta pot
    r(75, 33, 8, 2, '#e07a5f');
    r(77, 29, 2, 4, '#2d6a4f'); // plant leaves
    r(79, 28, 2, 5, '#40916c');
    r(81, 30, 2, 3, '#52b788');

    // 4. Framed Cat Portrait Painting (left wall: x 14..34, y 14..34)
    r(14, 14, 22, 20, '#8c532c');
    r(16, 16, 18, 16, '#fff8ec');
    r(21, 21, 8, 7, '#f7b12a'); // mini pixel cat head inside painting!
    r(21, 19, 2, 2, '#f7b12a');
    r(27, 19, 2, 2, '#f7b12a');
    r(23, 23, 1, 1, '#261108');
    r(26, 23, 1, 1, '#261108');
    r(24, 25, 2, 1, '#ff96ad');

    // 5. Mini Wall Bookshelf (right-center wall: x 106..132, y 18..34)
    r(106, 28, 26, 3, wp.trim);
    r(108, 20, 4, 8, '#e6495c');
    r(113, 22, 3, 6, '#38bdf8');
    r(117, 19, 4, 9, '#fbbf24');
    r(122, 21, 4, 7, '#4ade80');
    r(127, 23, 3, 5, '#c084fc');

    // 6. Hanging Ceiling Pendant Lamp + Warm Light Cone
    r(71, 0, 2, 7, wp.trim);
    r(66, 7, 12, 4, '#f59e0b');
    r(68, 11, 8, 2, '#fef08a');
    r(62, 13, 20, 12, 'rgba(255, 243, 176, 0.14)');

    // 7. Arched Cat Door on the far-right wall (x 138..154, y 34..62)
    r(138, 34, 16, 28, wp.trim);
    r(140, 36, 12, 26, '#9c5a2d');
    r(142, 38, 8, 24, '#b8703c');
    r(148, 49, 2, 2, '#ffd166'); // knob
    r(143, 52, 6, 10, '#471e0d'); // cat flap
    r(144, 53, 4, 9, '#6e3f1d');

    // 8. Parquet Hardwood Floor (y: 64..104)
    r(0, 64, W, 40, wp.floorA);
    for (let fy = 64; fy < H; fy += 8) {
      r(0, fy, W, 1, wp.floorB);
      const offset = ((fy / 8) % 2) * 12;
      for (let fx = offset; fx < W; fx += 24) {
        r(fx, fy, 1, 8, wp.floorB);
      }
    }

    // 9. Cozy Woven Center Rug (x 42..118, y 74..96)
    r(42, 74, 76, 22, wp.trim);
    r(44, 76, 72, 18, wp.rugA);
    r(48, 79, 64, 12, wp.rugB);
    r(52, 82, 56, 6, wp.rugA);
    // Rug fringe tassels
    for (let fy = 76; fy < 94; fy += 4) {
      r(40, fy, 2, 2, '#fff5eb');
      r(118, fy, 2, 2, '#fff5eb');
    }

    // 10. Placed Furniture Items (UNLIMITED inside the house!)
    if (!_roomPropBuf) _roomPropBuf = document.createElement('canvas');
    const furniture = Array.isArray(opts && opts.furniture) ? opts.furniture : [];
    const sorted = [...furniture].sort((a, b) => (a.y || 0) - (b.y || 0));

    sorted.forEach((item) => {
      let pw = 24, ph = 14;
      if (item.id === 'scratchpost') { pw = 18; ph = 24; }
      else if (item.id === 'aquarium') { pw = 24; ph = 17; }
      else if (item.id === 'laptop') { pw = 22; ph = 14; }
      else if (item.id === 'box') { pw = 24; ph = 14; }
      else if (item.id === 'bowl') { pw = 18; ph = 10; }
      else if (item.id === 'skateboard') { pw = 26; ph = 10; }
      else if (item.id === 'bed' || item.id === 'trampoline') { pw = 28; ph = 12; }

      _roomPropBuf.width = Math.max(16, Math.round(pw * sx));
      _roomPropBuf.height = Math.max(12, Math.round(ph * sy));

      if (item.id === 'bed') renderCatBed(_roomPropBuf);
      else if (item.id === 'box') renderEmptyBox(_roomPropBuf);
      else if (item.id === 'trampoline') renderTrampoline(_roomPropBuf, 0);
      else if (item.id === 'scratchpost') renderScratchPost(_roomPropBuf, 0);
      else if (item.id === 'bowl') renderBowl(_roomPropBuf, animTick % 2);
      else if (item.id === 'aquarium') renderAquarium(_roomPropBuf, animTick % 4);
      else if (item.id === 'skateboard') renderSkateboard(_roomPropBuf, animTick % 2);
      else if (item.id === 'laptop') renderLaptop(_roomPropBuf, animTick % 2);

      const drawX = Math.round(((item.x / 100) * (W - pw - 8) + 4) * sx);
      const drawY = Math.round((62 + (item.y / 100) * (H - 64 - ph - 2)) * sy);
      ctx.drawImage(_roomPropBuf, drawX, drawY);
    });

    // 11. Live Animated Cat inside the House!
    const cat = opts && opts.cat;
    if (cat && cat.visible) {
      if (!_roomCatBuf) _roomCatBuf = document.createElement('canvas');
      const cw = Math.round(30 * sx);
      const ch = Math.round(25 * sy);
      _roomCatBuf.width = Math.max(24, cw);
      _roomCatBuf.height = Math.max(20, ch);
      renderFrame(
        _roomCatBuf,
        cat.mode || 'sit',
        cat.frameIdx || 0,
        cat.color || 'ginger',
        Boolean(cat.facingLeft),
        cat.hat || 'none',
        cat.sweater || 'none',
        cat.acc || 'none',
        { eyeColor: cat.eyeColor || 'default', blink: Boolean(cat.blink) }
      );
      const cx = Math.round(((cat.xNorm || 0.5) * (W - 34) + 2) * sx);
      const cy = Math.round((56 + (cat.yNorm || 0.5) * (H - 58 - 25)) * sy);
      ctx.drawImage(_roomCatBuf, cx, cy);
    }
  }

  globalThis.TabCatSprites = {
    GRID_W,
    GRID_H,
    PALETTES,
    EYE_COLORS,
    RARE_SKINS,
    HATS,
    SWEATERS,
    ACCESSORIES,
    EMOTES,
    TREATS,
    TOYS,
    BACKGROUNDS,
    HOUSE_WALLPAPERS,
    FRAMES,
    renderFrame,
    renderMouse,
    renderEmptyBox,
    renderTrampoline,
    renderCatBed,
    renderScratchPost,
    renderBowl,
    renderAquarium,
    renderSkateboard,
    renderLaptop,
    renderTreasureMound,
    renderHouseExterior,
    renderHouseInterior
  };
})();
