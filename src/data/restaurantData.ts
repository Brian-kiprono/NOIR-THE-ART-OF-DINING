export type MenuCategory =
  | 'Starters'
  | 'Main Courses'
  | 'Seafood'
  | 'Desserts'
  | 'Drinks';

export interface DishItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  shortDescription: string;
  fullDescription: string;
  ingredients: string[];
  allergens: string;
  dietaryNote: string;
  image: string;
  aspect?: '4/3' | '3/4';
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  span: 'wide' | 'tall' | 'standard';
}

export const HERO_DATA = {
  headline: 'AN EXPERIENCE BEYOND THE PLATE.',
  subheadline:
    'Exceptional ingredients. Thoughtful craftsmanship. An unforgettable dining experience.',
  image: '/src/assets/images/hero_dining_centerpiece_1795782787675.webp',
  imageAlt:
    'Signature seared scallop crowned with Oscietra caviar on handmade matte ivory ceramic over a dark basalt dining table lit by candlelight.',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Courses',
  'Seafood',
  'Desserts',
  'Drinks',
];

export const MENU_ITEMS: DishItem[] = [
  {
    id: 'wagyu-tartare',
    name: 'Hand-Cut A5 Wagyu Tartare',
    category: 'Starters',
    price: '$42',
    shortDescription:
      'Cured golden yolk, smoked bone marrow emulsion, crisp buckwheat tuile.',
    fullDescription:
      'Finely diced Miyazaki tenderloin dressed tableside in smoked marrow glaze, crowned with a slow-cured farm yolk and delicate toasted buckwheat lace.',
    ingredients: [
      'Miyazaki A5 Wagyu tenderloin',
      'Cured pasture egg yolk',
      'Smoked bone marrow emulsion',
      'Toasted buckwheat tuile',
      'Pickled shallot & chive oil',
    ],
    allergens: 'Egg · Allium (trace)',
    dietaryNote: 'Gluten-free preparation',
    image: '/src/assets/images/dish_tartare_wagyu_1795782788266.webp',
    aspect: '4/3',
  },
  {
    id: 'hokkaido-scallop',
    name: 'Hokkaido Scallop Crudo',
    category: 'Starters',
    price: '$36',
    shortDescription:
      'White kelp dashi, green shiso oil, fresh Australian finger lime.',
    fullDescription:
      'Sweet diver-harvested scallop sliced thin and chilled in clear kombu infusion, finished with cold-pressed shiso leaf oil and citrus pearls.',
    ingredients: [
      'Hokkaido sea scallop',
      'Aged Rishiri kombu dashi',
      'Cold-pressed green shiso oil',
      'Finger lime pearls',
      'Micro red shiso leaves',
    ],
    allergens: 'Shellfish (Mollusc)',
    dietaryNote: 'Dairy-free · Gluten-free',
    image: '/src/assets/images/dish_scallop_crudo_1795782788015.webp',
    aspect: '4/3',
  },
  {
    id: 'venison-loin',
    name: 'Dry-Aged Venison Loin',
    category: 'Main Courses',
    price: '$78',
    shortDescription:
      'Blackberry reduction, charred baby salsify, shaved Périgord truffle.',
    fullDescription:
      'Fourteen-day dry-aged saddle seared over white oak embers, rested in thyme butter, and served alongside wild chanterelles and autumn truffle.',
    ingredients: [
      'Dry-aged highland venison',
      'Blackberry & juniper jus',
      'Charred winter salsify',
      'Wild golden chanterelles',
      'Fresh Périgord black truffle',
    ],
    allergens: 'Dairy (butter baste)',
    dietaryNote: 'Gluten-free',
    image: '/src/assets/images/dish_venison_loin_1795782789004.webp',
    aspect: '4/3',
  },
  {
    id: 'duck-magret',
    name: 'Roasted Dry-Aged Duck Magret',
    category: 'Main Courses',
    price: '$68',
    shortDescription:
      'Glazed golden baby turnip, fermented plum reduction, lemon thyme jus.',
    fullDescription:
      'Crisp-rendered Rohan duck breast roasted slowly on the crown, paired with caramel-glazed Tokyo turnips and tart fermented damson jus.',
    ingredients: [
      '21-day dry-aged Rohan duck',
      'Glazed golden baby turnips',
      'Fermented damson plum purée',
      'Lemon thyme & Madeira jus',
      'Flaky Maldon sea salt',
    ],
    allergens: 'Sulphites (jus reduction)',
    dietaryNote: 'Dairy-free · Gluten-free',
    image: '/src/assets/images/dish_duck_magret_1795782788988.webp',
    aspect: '4/3',
  },
  {
    id: 'wild-turbot',
    name: 'Poached Wild Atlantic Turbot',
    category: 'Seafood',
    price: '$84',
    shortDescription:
      'Champagne beurre blanc, Royal Oscietra caviar, coastal sea fennel.',
    fullDescription:
      'Line-caught Breton turbot gently poached in cultured butter emulsion, crowned with a generous quenelle of aged Oscietra caviar and wild samphire.',
    ingredients: [
      'Wild line-caught turbot',
      'Vintage Champagne beurre blanc',
      'Royal Oscietra caviar',
      'Wild coastal sea fennel',
      'Chive blossom oil',
    ],
    allergens: 'Fish · Dairy · Sulphites',
    dietaryNote: 'Gluten-free',
    image: '/src/assets/images/dish_turbot_champagne_1795782789094.webp',
    aspect: '4/3',
  },
  {
    id: 'atlantic-langoustine',
    name: 'Butter-Poached Langoustine',
    category: 'Seafood',
    price: '$64',
    shortDescription:
      'Saffron shell emulsion, charred baby leek, wild fennel pollen.',
    fullDescription:
      'Whole-roasted Atlantic langoustine glazed in velvety saffron bisque, balanced with sweet ember-charred leek and aromatic fennel pollen.',
    ingredients: [
      'Whole Atlantic langoustine',
      'Saffron & shellfish reduction',
      'Charred baby leek',
      'Wild Tuscan fennel pollen',
      'Leek-ash herb oil',
    ],
    allergens: 'Crustaceans · Dairy',
    dietaryNote: 'Gluten-free',
    image: '/src/assets/images/dish_langoustine_bisque_1795782789281.webp',
    aspect: '4/3',
  },
  {
    id: 'noire-cacao-monolith',
    name: 'Noiré Cacao & Hazelnut Monolith',
    category: 'Desserts',
    price: '$28',
    shortDescription:
      '75% single-origin ganache, roasted Piedmont praline, champagne gold leaf.',
    fullDescription:
      'Our architectural signature dessert: whipped dark Ecuadorian cacao cylinder over crisp hazelnut feuilletine, finished with smoked sea salt and 24-karat gold leaf.',
    ingredients: [
      '75% Ecuadorian dark chocolate',
      'Roasted Piedmont hazelnuts',
      'Smoked Cornish sea salt',
      'Buckwheat crisp praline',
      '24k edible champagne gold leaf',
    ],
    allergens: 'Tree Nuts (Hazelnut) · Dairy · Gluten',
    dietaryNote: 'Vegetarian',
    image: '/src/assets/images/dish_noir_chocolate_1795782789868.webp',
    aspect: '4/3',
  },
  {
    id: 'fig-millefeuille',
    name: 'Caramelized Fig Mille-Feuille',
    category: 'Desserts',
    price: '$26',
    shortDescription:
      'Roasted black mission figs, toasted hay ice cream, wildflower honey.',
    fullDescription:
      'Paper-thin inverted puff pastry caramelized to order, layered with warm roasted figs, meadow-hay crème glacée, and raw mountain honey.',
    ingredients: [
      'Inverted butter puff pastry',
      'Black Mission figs',
      'Toasted meadow-hay ice cream',
      'Raw wildflower honey',
      'Chamomile blossom',
    ],
    allergens: 'Gluten · Dairy · Egg',
    dietaryNote: 'Vegetarian',
    image: '/src/assets/images/dish_fig_millefeuille_1795782789964.webp',
    aspect: '4/3',
  },
  {
    id: 'aged-boulevardier',
    name: 'Oak-Aged Smoked Boulevardier',
    category: 'Drinks',
    price: '$24',
    shortDescription:
      'Small-batch rye, botanical vermouth, bitter aperitivo over clear carved ice.',
    fullDescription:
      'Rested sixty days in charred French oak barrels and poured over hand-cut crystal ice with expressed Sicilian blood orange oil.',
    ingredients: [
      'Single-barrel rye whiskey',
      'Alpine botanical sweet vermouth',
      'Italian bitter aperitivo',
      'Sicilian blood orange peel',
    ],
    allergens: 'Sulphites (vermouth)',
    dietaryNote: 'Vegan · Gluten-free (distilled)',
    image: '/src/assets/images/drink_smoked_negroni_1795782846773.webp',
    aspect: '3/4',
  },
  {
    id: 'vintage-blanc-de-blancs',
    name: '2014 Blanc de Blancs Grand Cru',
    category: 'Drinks',
    price: '$38',
    shortDescription:
      'Chalk-soil Chardonnay, brioche, candied lemon zest, fine mineral finish.',
    fullDescription:
      'Poured by the glass from magnum: ten years on the lees yields crystalline salinity, toasted hazelnut complexity, and silken effervescence.',
    ingredients: [
      '100% Côte des Blancs Chardonnay',
      'Extra Brut dosage (3g/L)',
      'Zero oak fermentation',
    ],
    allergens: 'Sulphites',
    dietaryNote: 'Vegan · Gluten-free',
    image: '/src/assets/images/drink_vintage_champagne_1795782846039.webp',
    aspect: '3/4',
  },
];

export const EXPERIENCE_FRAMES = [
  {
    id: 'craft-table',
    title: 'Tactile Ritual',
    subtitle: 'Hand-thrown stoneware, brushed bronze, and unbleached Belgian linen.',
    image: '/src/assets/images/exp_table_setting_1795782787434.webp',
    alt: 'Overhead view of a NOIRÉ table setting with speckled stoneware charger, brushed brass flatware, and candlelight on dark smoked oak.',
  },
  {
    id: 'craft-pass',
    title: 'Measured Precision',
    subtitle: 'Quiet choreography at the pass, moments before service.',
    image: '/src/assets/images/exp_chef_plating_1795782787761.webp',
    alt: 'Chef hands delicately garnishing a dish with precision tweezers under warm kitchen pass illumination.',
  },
];

export const CHEF_PROFILE = {
  name: 'Thomas Fischer',
  role: 'Head Chef & Culinary Director',
  portrait: '/src/assets/images/chef_portrait_1795782847040.webp',
  portraitAlt:
    'Editorial portrait of fictional Head Chef Thomas Fischer standing beside natural light windows in a quiet dark-toned kitchen.',
  ingredientsImage: '/src/assets/images/philosophy_ingredients_1795782846340.webp',
  ingredientsAlt:
    'Still life of fresh black Périgord truffles, golden chanterelles, thyme sprigs, and flaky sea salt on aged oak.',
  quote:
    'True luxury on the plate is restraint—knowing precisely when to stop so the ingredient speaks without interruption.',
  bio: 'Born in Alsace and shaped by kitchens across Lyon, Kyoto, and Copenhagen, fictional Head Chef Thomas Fischer founded NOIRÉ around a singular discipline: seasonal micro-sourcing paired with classic French reduction techniques.',
  principles: [
    {
      index: '01.',
      title: 'Provenance First',
      detail:
        'Single-estate harvests, day-boat seafood, and pasture-raised heritage cuts selected daily.',
    },
    {
      index: '02.',
      title: 'Elemental Heat',
      detail:
        'White oak embers, gentle butter poaching, and patient cellar fermentations.',
    },
    {
      index: '03.',
      title: 'Unhurried Hospitality',
      detail:
        'Twenty-eight seats per evening so every table receives quiet, attentive pacing.',
    },
  ],
};

export const INTERIOR_SPACES = [
  {
    id: 'main-hall',
    name: 'The Main Dining Room',
    capacity: '28 Seats',
    description:
      'Honed travertine masonry, acoustic smoked-oak timber ceiling, and bespoke brass table lamps casting intimate pools of warm light.',
    image: '/src/assets/images/interior_main_hall_1795782846258.webp',
    alt: 'Main dining room of NOIRÉ at twilight with travertine walls, timber ceiling slats, and intimate brass-lit oak tables.',
  },
  {
    id: 'private-salon',
    name: 'The Private Salon',
    capacity: 'Up to 8 Guests',
    description:
      'A serene architectural chamber centered around a monolithic walnut table, tailored menus, and dedicated sommelier service.',
    image: '/src/assets/images/interior_private_salon_1795782847768.webp',
    alt: 'Private dining salon featuring a sculptural dark walnut table, indirect cove lighting, and ceramic vessels on travertine.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-sourdough',
    title: 'Heritage Hearth Sourdough',
    caption: 'Blistered country loaf served warm with smoked sea-salt cultured butter.',
    category: 'Bread Service',
    image: '/src/assets/images/gallery_sourdough_butter_1795782793365.webp',
    span: 'wide',
  },
  {
    id: 'gal-sommelier',
    title: 'Cellar Pour',
    caption: 'Library Côte de Nuits vintages decanted tableside by candlelight.',
    category: 'Wine Program',
    image: '/src/assets/images/gallery_sommelier_pour_1795782846758.webp',
    span: 'tall',
  },
  {
    id: 'gal-ceramics',
    title: 'Bespoke Tableware',
    caption: 'Wheel-thrown stoneware glazed specifically for each seasonal course.',
    category: 'Craftsmanship',
    image: '/src/assets/images/gallery_ceramic_detail_1795782846361.webp',
    span: 'standard',
  },
  {
    id: 'gal-pastry',
    title: 'Aromatic Smoke Finish',
    caption: 'Caramelized citrus tartlet infused moments prior to presentation.',
    category: 'Pastry Atelier',
    image: '/src/assets/images/gallery_dessert_smoke_1795782795283.webp',
    span: 'standard',
  },
];

export const LOCATION_DETAILS = {
  conceptLabel: 'Fictional Concept Location',
  addressLine1: '148 Rue de Verneuil (Sample Address)',
  addressLine2: 'Quartier Saint-Germain, Fictional District 75007',
  phone: '+33 (0) 1 00 00 00 00 (Placeholder)',
  email: 'concierge@noire-concept.example',
  hours: [
    { days: 'Wednesday – Saturday', time: '18:30 – 23:00' },
    { days: 'Sunday Tasting Salon', time: '12:30 – 16:00' },
    { days: 'Monday – Tuesday', time: 'Closed' },
  ],
};

export const ALL_IMAGE_URLS: string[] = Array.from(
  new Set([
    HERO_DATA.image,
    ...EXPERIENCE_FRAMES.map((item) => item.image),
    ...MENU_ITEMS.map((item) => item.image),
    CHEF_PROFILE.portrait,
    CHEF_PROFILE.ingredientsImage,
    ...INTERIOR_SPACES.map((item) => item.image),
    ...GALLERY_ITEMS.map((item) => item.image),
  ]),
);
