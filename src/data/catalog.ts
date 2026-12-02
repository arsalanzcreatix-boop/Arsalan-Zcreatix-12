export type CollectionKey =
  | 'hair-oil'
  | 'herbal-tea'
  | 'matcha'
  | 'face-body'
  | 'essential-oils'
  | 'hormonal-superfoods'
  | 'food-probiotics'
  | 'pain-relief'
  | 'bundles'
  | 'all';

export interface ProductVariant {
  label: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
}

export interface BotanicalVisualTheme {
  bottleShape: 'dropper' | 'apothecary' | 'pump' | 'jar';
  oilHue: string;
  labelTint: string;
  botanicalNote: string;
  volumeLabel: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  vendor: string;
  collection: Exclude<CollectionKey, 'all'>;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  isFromPrice?: boolean;
  onSale?: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  bestSellingRank: number;
  image?: string;
  visualTheme: BotanicalVisualTheme;
  description: string;
  ingredients: string[];
  ritual: string;
  variants: ProductVariant[];
  reviews: ProductReview[];
}

export interface CollectionMeta {
  key: CollectionKey;
  label: string;
  shortLabel: string;
  heading: string;
  description: string;
}

export const HERO_IMAGE_PATH = '/src/assets/images/hero_hair_oil_apothecary_1796200169637.jpg';

const IMG_ROSEMARY = '/src/assets/images/product_rosemary_oil_1796200169743.jpg';
const IMG_HERBAL_TONIC = '/src/assets/images/product_herbal_tonic_1796200170797.jpg';
const IMG_REGROWTH_KIT = '/src/assets/images/product_regrowth_kit_1796200171446.jpg';
const IMG_CASTOR_BLACKSEED = '/src/assets/images/product_castor_blackseed_1796200171988.jpg';
const IMG_COCONUT = '/src/assets/images/product_coconut_botanical_1796200172555.jpg';

export const COLLECTIONS: CollectionMeta[] = [
  {
    key: 'hair-oil',
    label: 'Hair Oil',
    shortLabel: 'Hair Oil',
    heading: 'Cold-Pressed Botanical Hair Oils',
    description:
      'Small-batch, unrefined scalp treatments and single-origin seed oils crafted in Pakistan for root strength, density, and natural shine.',
  },
  {
    key: 'herbal-tea',
    label: 'Herbal Tea',
    shortLabel: 'Herbal Tea',
    heading: 'Organic Loose-Leaf Herbal Infusions',
    description:
      'Sun-dried botanical flowers, roots, and leaves formulated for hormonal balance, digestion, and restorative evening rituals.',
  },
  {
    key: 'matcha',
    label: 'MATCHA',
    shortLabel: 'Matcha',
    heading: 'Ceremonial & Culinary Uji Matcha',
    description:
      'Stone-ground shade-grown Japanese green tea rich in L-theanine and clean antioxidants for calm daily focus.',
  },
  {
    key: 'face-body',
    label: 'Face and Body Care',
    shortLabel: 'Face & Body',
    heading: 'Botanical Face & Body Care',
    description:
      'Cold-pressed carrier oils, rosewater distillates, and clay treatments free from mineral oils, parabens, and synthetic fragrance.',
  },
  {
    key: 'essential-oils',
    label: 'Essential Oils',
    shortLabel: 'Essential Oils',
    heading: 'Steam-Distilled Essential Oils',
    description:
      'Pure concentrated plant essences for scalp dilution, aromatherapy diffusion, and targeted topical care.',
  },
  {
    key: 'hormonal-superfoods',
    label: 'Hormonal Imbalance - Super Foods/Drinks',
    shortLabel: 'Super Foods',
    heading: 'Hormonal Balance Superfoods',
    description:
      'Targeted seed-cycling blends, spearmint infusions, and adaptogenic powders supporting endocrine wellness.',
  },
  {
    key: 'food-probiotics',
    label: 'Food and Probiotics',
    shortLabel: 'Probiotics',
    heading: 'Whole Foods & Live Probiotics',
    description:
      'Raw fermented tonics, organic seeds, and gut-supportive whole food staples.',
  },
  {
    key: 'pain-relief',
    label: 'Pain Relief',
    shortLabel: 'Pain Relief',
    heading: 'Herbal Topical Pain Relief',
    description:
      'Warming botanical infusions with eucalyptus, wintergreen, and black seed to ease joint and muscle tension.',
  },
  {
    key: 'bundles',
    label: 'Gift Cards and Bundles',
    shortLabel: 'Bundles',
    heading: 'Curated Regrowth & Wellness Bundles',
    description:
      'Thoughtfully paired botanical kits and digital gift cards with built-in bundle savings.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'rosemary-hair-oil-treatment',
    title: 'Rosemary Hair Oil - Hair Growth Treatment for Scalp',
    subtitle: 'Follicle-stimulating rosemary & carrier infusion',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1050,
    compareAtPrice: 1200,
    isFromPrice: true,
    onSale: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 237,
    bestSellingRank: 1,
    image: IMG_ROSEMARY,
    visualTheme: {
      bottleShape: 'dropper',
      oilHue: '#B7892E',
      labelTint: '#F4EFE4',
      botanicalNote: 'Rosmarinus Officinalis',
      volumeLabel: '30 ML – 120 ML',
    },
    description:
      'Our flagship cold-infused Rosemary Hair Oil pairs steam-distilled Rosmarinus officinalis leaf oil with vitamin-rich jojoba and sweet almond carriers to invigorate dormant follicles, reduce shedding, and nourish dry scalps without heaviness.',
    ingredients: [
      'Steam-Distilled Rosemary Leaf Oil',
      'Cold-Pressed Golden Jojoba Oil',
      'Sweet Almond Carrier Oil',
      'Natural Vitamin E (Tocopherol)',
    ],
    ritual:
      'Part clean hair into sections and apply 4–6 drops directly to the scalp. Massage gently with fingertips for 5 minutes and leave overnight or at least 2 hours before rinsing with a mild sulfate-free cleanser.',
    variants: [
      { label: '30 ML Dropper', price: 1050, compareAtPrice: 1200, inStock: true },
      { label: '50 ML Dropper', price: 1650, compareAtPrice: 1850, inStock: true },
      { label: '120 ML Apothecary', price: 3500, compareAtPrice: 3800, inStock: true },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Ayesha Siddiqui',
        city: 'Lahore',
        rating: 5,
        date: 'November 2026',
        comment:
          'Noticed far less hair on my brush after 4 weeks of twice-weekly oiling. Absorbs cleanly and smells fresh and herbal.',
      },
      {
        id: 'r2',
        author: 'Hamza Tariq',
        city: 'Islamabad',
        rating: 5,
        date: 'October 2026',
        comment:
          'Started using it along my hairline with a scalp massager. Baby hairs along the temples are clearly filling in.',
      },
    ],
  },
  {
    id: 'herbal-hair-tonic',
    title: 'Herbal Hair Tonic - Hair Food Oil',
    subtitle: 'Best organic hair oil for hair fall',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1200,
    inStock: true,
    rating: 4.8,
    reviewCount: 35,
    bestSellingRank: 2,
    image: IMG_HERBAL_TONIC,
    visualTheme: {
      bottleShape: 'apothecary',
      oilHue: '#556B2F',
      labelTint: '#F2EDE2',
      botanicalNote: 'Amla · Hibiscus · Fenugreek',
      volumeLabel: '100 ML',
    },
    description:
      'Slow-simmered traditional botanical infusion combining wild amla, crimson hibiscus petals, fenugreek seeds, and bhringraj in pure cold-pressed sesame and coconut oil to fortify brittle roots and reduce seasonal hair fall.',
    ingredients: [
      'Wild Amla (Indian Gooseberry) Extract',
      'Sun-Dried Hibiscus Petals',
      'Methi (Fenugreek) Seed Infusion',
      'Bhringraj & Cold-Pressed Sesame Base',
    ],
    ritual:
      'Warm a tablespoon of oil between your palms, massage deeply into scalp and lengths twice weekly, and rinse after 2 hours.',
    variants: [
      { label: '100 ML Bottle', price: 1200, inStock: true },
      { label: '200 ML Value Bottle', price: 2250, inStock: true },
    ],
    reviews: [
      {
        id: 'r3',
        author: 'Maham Raza',
        city: 'Karachi',
        rating: 5,
        date: 'November 2026',
        comment:
          'Rich herbal aroma and instant softness after wash day. My postpartum shedding calmed down noticeably.',
      },
    ],
  },
  {
    id: 'regrowth-champion-kit',
    title: 'Regrowth Champion Kit',
    subtitle: 'Rosemary Hair Oil + Cold-Pressed Castor Oil Duo',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 2033,
    compareAtPrice: 2140,
    onSale: true,
    inStock: true,
    rating: 5.0,
    reviewCount: 3,
    bestSellingRank: 3,
    image: IMG_REGROWTH_KIT,
    visualTheme: {
      bottleShape: 'pump',
      oilHue: '#9A6B2F',
      labelTint: '#EDE8DC',
      botanicalNote: 'Rosemary + Castor Duo',
      volumeLabel: '30 ML + 100 ML',
    },
    description:
      'Our synergistic two-step scalp ritual pairs Rosemary Hair Oil with dense, ricinoleic-acid-rich Cold-Pressed Castor Oil. Blending the two boosts micro-circulation while locking moisture into thinning roots, brows, and lashes.',
    ingredients: [
      'Rosemary Hair Oil (30 ML)',
      '100% Pure Cold-Pressed Castor Oil (100 ML)',
    ],
    ritual:
      'Mix 3–4 drops of Rosemary Oil with 1 teaspoon of Castor Oil in your palm. Massage into thin spots 2–3 nights per week.',
    variants: [
      { label: 'Standard Duo (30 ML + 100 ML)', price: 2033, compareAtPrice: 2140, inStock: true },
      { label: 'Extended Duo (50 ML + 100 ML)', price: 2565, compareAtPrice: 2700, inStock: true },
    ],
    reviews: [
      {
        id: 'r4',
        author: 'Zainab Farooq',
        city: 'Rawalpindi',
        rating: 5,
        date: 'November 2026',
        comment:
          'Pairing rosemary with castor makes the castor oil so much easier to spread and wash out. Best bundle on the site.',
      },
    ],
  },
  {
    id: 'castor-oil',
    title: 'Castor Oil',
    subtitle: 'Hexane-free cold-pressed thickening oil',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1050,
    inStock: true,
    rating: 4.9,
    reviewCount: 8,
    bestSellingRank: 4,
    image: IMG_CASTOR_BLACKSEED,
    visualTheme: {
      bottleShape: 'apothecary',
      oilHue: '#C99E44',
      labelTint: '#F4EFE4',
      botanicalNote: 'Ricinus Communis',
      volumeLabel: '100 ML',
    },
    description:
      'First-press, unrefined Ricinus communis oil extracted without heat or chemical solvents. Naturally high in ricinoleic acid and omega-9 fatty acids to support thicker-looking hairlines, eyebrows, and split-end repair.',
    ingredients: ['100% Pure Cold-Pressed Ricinus Communis (Castor) Seed Oil'],
    ritual:
      'Blend 1 part Castor Oil with 2 parts lighter oil (such as Coconut, Almond, or Rosemary Oil) before massaging into scalp and brows.',
    variants: [
      { label: '100 ML Amber Bottle', price: 1050, inStock: true },
      { label: '200 ML Amber Bottle', price: 1950, inStock: true },
    ],
    reviews: [
      {
        id: 'r5',
        author: 'Sanaullah Khan',
        city: 'Peshawar',
        rating: 5,
        date: 'October 2026',
        comment:
          'Thick, genuine cold-pressed consistency without any synthetic smell. Works wonderfully on beard patches and hair.',
      },
    ],
  },
  {
    id: 'anti-dandruff-oil',
    title: 'Anti Dandruff Oil',
    subtitle: 'Best quality anti-dandruff oil in Pakistan',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 950,
    inStock: true,
    rating: 4.8,
    reviewCount: 28,
    bestSellingRank: 5,
    visualTheme: {
      bottleShape: 'dropper',
      oilHue: '#3B6E4C',
      labelTint: '#F1EFEA',
      botanicalNote: 'Neem · Tea Tree · Camphor',
      volumeLabel: '100 ML',
    },
    description:
      'Clarifying botanical blend of cold-pressed neem seed oil, Australian tea tree distillate, and soothing sweet almond oil formulated to calm itchy, flaky scalps and rebalance natural sebum without stripping hair.',
    ingredients: [
      'Cold-Pressed Neem Seed Oil',
      'Pure Tea Tree Essential Oil',
      'Rosemary & Peppermint Extracts',
      'Virgin Coconut & Almond Base',
    ],
    ritual:
      'Apply directly along the partings of a dry scalp 60–90 minutes before shampooing. Use twice weekly until scalp feels calm and clear.',
    variants: [{ label: '100 ML Bottle', price: 950, inStock: true }],
    reviews: [
      {
        id: 'r6',
        author: 'Fariha Javed',
        city: 'Lahore',
        rating: 5,
        date: 'November 2026',
        comment:
          'Cleared stubborn winter dryness and scalp itching within two washes. Gentle and cooling.',
      },
    ],
  },
  {
    id: 'rosemary-hair-oil-120ml',
    title: 'Rosemary Hair Oil - Hair Growth Treatment for Scalp - 120 ML',
    subtitle: 'Full apothecary 120 ML bottle for 3-month routines',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 3500,
    inStock: true,
    rating: 5.0,
    reviewCount: 6,
    bestSellingRank: 6,
    image: IMG_ROSEMARY,
    visualTheme: {
      bottleShape: 'apothecary',
      oilHue: '#A97C28',
      labelTint: '#F4EFE4',
      botanicalNote: 'Rosmarinus · Family Size',
      volumeLabel: '120 ML',
    },
    description:
      'Our generous 120 ML apothecary edition of the bestselling Rosemary Hair Oil—crafted for consistent 12-week scalp growth routines and household sharing with maximum cost savings per milliliter.',
    ingredients: [
      'Steam-Distilled Rosemary Leaf Oil',
      'Cold-Pressed Golden Jojoba Oil',
      'Sweet Almond Carrier Oil',
      'Vitamin E',
    ],
    ritual:
      'Use 3 times per week on scalp and hairline. Store away from direct sunlight to preserve active botanical compounds.',
    variants: [{ label: '120 ML Apothecary', price: 3500, inStock: true }],
    reviews: [
      {
        id: 'r7',
        author: 'Omar Cheema',
        city: 'Lahore',
        rating: 5,
        date: 'November 2026',
        comment:
          'Upgraded to the 120 ml bottle after finishing two 30 ml bottles. Great value and lasts months.',
      },
    ],
  },
  {
    id: 'pumpkin-seed-oil',
    title: 'Pumpkin Seed Oil',
    subtitle: 'Cold-pressed DHT-supporting Cucurbita pepo oil',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1700,
    inStock: true,
    rating: 4.9,
    reviewCount: 2,
    bestSellingRank: 7,
    image: IMG_COCONUT,
    visualTheme: {
      bottleShape: 'dropper',
      oilHue: '#4F6328',
      labelTint: '#EFECE3',
      botanicalNote: 'Cucurbita Pepo',
      volumeLabel: '100 ML',
    },
    description:
      'Deep emerald, nutty-aroma cold-pressed Pumpkin Seed Oil naturally rich in phytosterols, zinc, and omega-6 fatty acids. Favored by both men and women seeking natural support against pattern thinning.',
    ingredients: ['100% Pure Cold-Pressed Roasted & Raw Pumpkin Seed Oil'],
    ritual:
      'Massage 1–2 teaspoons into the crown and hairline twice weekly, or blend with Rosemary Oil for targeted follicle support.',
    variants: [
      { label: '100 ML Bottle', price: 1700, inStock: true },
      { label: '50 ML Dropper', price: 980, inStock: true },
    ],
    reviews: [
      {
        id: 'r8',
        author: 'Bilal Aslam',
        city: 'Karachi',
        rating: 5,
        date: 'October 2026',
        comment:
          'Authentic deep green color and fresh seed aroma. Feels soothing on the crown.',
      },
    ],
  },
  {
    id: 'rosemary-hair-oil-50ml',
    title: 'Rosemary Hair Oil - Hair Growth Treatment for Scalp - 50 ML',
    subtitle: 'Mid-size 50 ML amber glass dropper bottle',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1650,
    inStock: true,
    rating: 4.9,
    reviewCount: 6,
    bestSellingRank: 8,
    image: IMG_ROSEMARY,
    visualTheme: {
      bottleShape: 'dropper',
      oilHue: '#B7892E',
      labelTint: '#F4EFE4',
      botanicalNote: 'Rosmarinus · 50 ML',
      volumeLabel: '50 ML',
    },
    description:
      'The convenient 50 ML travel-ready dropper size of our Rosemary Hair Oil—enough for 6–8 weeks of steady scalp massages while keeping the oil fresh to the final drop.',
    ingredients: [
      'Steam-Distilled Rosemary Leaf Oil',
      'Cold-Pressed Jojoba & Sweet Almond Oil',
      'Natural Vitamin E',
    ],
    ritual:
      'Apply 4–6 drops onto damp or dry scalp 2–3 times weekly; massage gently in circular motions.',
    variants: [{ label: '50 ML Dropper', price: 1650, inStock: true }],
    reviews: [
      {
        id: 'r9',
        author: 'Hira Mansoor',
        city: 'Faisalabad',
        rating: 5,
        date: 'November 2026',
        comment:
          'Perfect size for my dresser and travel bag. Leak-proof dropper works great.',
      },
    ],
  },
  {
    id: 'coconut-oil',
    title: 'Coconut Oil',
    subtitle: 'Organic cold-pressed virgin coconut oil',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1100,
    inStock: true,
    rating: 4.8,
    reviewCount: 3,
    bestSellingRank: 9,
    image: IMG_COCONUT,
    visualTheme: {
      bottleShape: 'jar',
      oilHue: '#E6DFCE',
      labelTint: '#F7F4EC',
      botanicalNote: 'Cocos Nucifera · Virgin',
      volumeLabel: '200 ML',
    },
    description:
      'Unrefined, snow-white extra-virgin coconut oil extracted at low temperatures from fresh organic coconut kernel. Penetrates the hair shaft to reduce protein loss during washing and tame frizz naturally.',
    ingredients: ['100% Organic Cold-Pressed Virgin Coconut Oil'],
    ritual:
      'Coat mid-lengths and ends 30 minutes prior to shampooing as a pre-wash protein shield, or warm a pea-sized drop to seal split ends.',
    variants: [
      { label: '200 ML Glass Jar', price: 1100, inStock: true },
      { label: '400 ML Glass Jar', price: 2050, inStock: true },
    ],
    reviews: [
      {
        id: 'r10',
        author: 'Nadia Qureshi',
        city: 'Islamabad',
        rating: 5,
        date: 'October 2026',
        comment:
          'Genuine fresh coconut aroma—solidifies naturally in cool weather and melts immediately in the hand.',
      },
    ],
  },
  {
    id: 'anti-grey-hair-oil',
    title: 'Anti-Grey Hair Oil',
    subtitle: 'Botanical pigment-preserving oil for shine & volume',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1500,
    inStock: true,
    rating: 5.0,
    reviewCount: 1,
    bestSellingRank: 10,
    visualTheme: {
      bottleShape: 'apothecary',
      oilHue: '#332C22',
      labelTint: '#EFECE3',
      botanicalNote: 'Bhringraj · Black Sesame · Curry Leaf',
      volumeLabel: '100 ML',
    },
    description:
      'Formulated for coloured, curly, grey-prone, and fine hair seeking natural lustre and pigment support. Infuses fresh curry leaves, bhringraj, black sesame oil, and amla to condition strands from root to tip.',
    ingredients: [
      'Black Sesame Seed Oil',
      'Fresh Curry Leaf Infusion',
      'Bhringraj & Amla Extracts',
      'Cold-Pressed Walnut & Almond Oils',
    ],
    ritual:
      'Massage 2 teaspoons into roots and smooth down lengths twice weekly. Leave for 2 hours or overnight before washing.',
    variants: [{ label: '100 ML Bottle', price: 1500, inStock: true }],
    reviews: [
      {
        id: 'r11',
        author: 'Salman Waheed',
        city: 'Multan',
        rating: 5,
        date: 'November 2026',
        comment:
          'Makes coarse grey-prone hair noticeably darker-toned, softer, and far easier to manage.',
      },
    ],
  },
  {
    id: 'black-seed-oil',
    title: 'Black Seed Oil',
    subtitle: '100% pure Nigella sativa (Kalonji) oil in Pakistan',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 2150,
    inStock: true,
    rating: 5.0,
    reviewCount: 2,
    bestSellingRank: 11,
    image: IMG_CASTOR_BLACKSEED,
    visualTheme: {
      bottleShape: 'apothecary',
      oilHue: '#3E2B16',
      labelTint: '#EFECE3',
      botanicalNote: 'Nigella Sativa · Thymoquinone',
      volumeLabel: '100 ML',
    },
    description:
      'First cold-pressed Kalonji (Nigella sativa) oil standardized for high natural thymoquinone content. Soothes irritated scalps, strengthens fragile hair strands, and doubles as a traditional wellness oil.',
    ingredients: ['100% Pure Cold-Pressed Nigella Sativa (Black Seed) Oil'],
    ritual:
      'Dilute 1:1 with coconut or almond oil for scalp massage, or apply directly to thinning areas 30 minutes prior to washing.',
    variants: [
      { label: '100 ML Amber Bottle', price: 2150, inStock: true },
      { label: '50 ML Dropper', price: 1200, inStock: true },
    ],
    reviews: [
      {
        id: 'r12',
        author: 'Dr. Kamran Iqbal',
        city: 'Lahore',
        rating: 5,
        date: 'November 2026',
        comment:
          'Potent peppery aroma confirms purity. Very few authentic cold-pressed kalonji oils in Pakistan match this grade.',
      },
    ],
  },
  {
    id: 'flaxseed-oil',
    title: 'Flaxseed Oil',
    subtitle: '100% pure cold-pressed Linum usitatissimum oil',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 750,
    inStock: true,
    rating: 4.7,
    reviewCount: 0,
    bestSellingRank: 12,
    visualTheme: {
      bottleShape: 'apothecary',
      oilHue: '#D1A23A',
      labelTint: '#F4EFE4',
      botanicalNote: 'Linum Usitatissimum · Omega-3',
      volumeLabel: '100 ML',
    },
    description:
      'Freshly cold-pressed Alsi (Flaxseed) oil abundant in plant-based Omega-3 alpha-linolenic acid and Vitamin E. Locks moisture into dry curls, calms scalp flakiness, and adds weightless glass-like sheen.',
    ingredients: ['100% Pure Cold-Pressed Flaxseed (Alsi) Oil'],
    ritual:
      'Smooth 3–4 drops over damp curls to define texture, or massage into scalp before your weekly wash.',
    variants: [{ label: '100 ML Bottle', price: 750, inStock: true }],
    reviews: [],
  },
  {
    id: 'onion-black-seed-hair-oil',
    title: 'Red Onion & Black Seed Hair Oil',
    subtitle: 'Sulfur-rich root fortifier without harsh odour',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1350,
    compareAtPrice: 1550,
    onSale: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 19,
    bestSellingRank: 13,
    visualTheme: {
      bottleShape: 'pump',
      oilHue: '#7D3B2E',
      labelTint: '#F2EDE2',
      botanicalNote: 'Allium Cepa · Kalonji',
      volumeLabel: '150 ML',
    },
    description:
      'Combines slow-infused red onion bulb extract—naturally rich in dietary sulfur for keratin synthesis—with cold-pressed black seed and lavender hydro-distillate for a clean, pleasant-smelling regrowth blend.',
    ingredients: [
      'Red Onion Seed & Bulb Extract',
      'Cold-Pressed Black Seed Oil',
      'Sweet Almond & Sesame Oils',
      'Lavender Essential Oil',
    ],
    ritual:
      'Apply generously to scalp with the precision nozzle and massage for 5 minutes. Wash out after 1–2 hours.',
    variants: [{ label: '150 ML Nozzle Bottle', price: 1350, compareAtPrice: 1550, inStock: true }],
    reviews: [
      {
        id: 'r13',
        author: 'Sadia Noor',
        city: 'Gujranwala',
        rating: 5,
        date: 'October 2026',
        comment:
          'Gives all the strengthening benefits of onion oil without any lingering smell after washing.',
      },
    ],
  },
  {
    id: 'amla-hair-oil',
    title: 'Organic Amla Hair Oil',
    subtitle: 'Vitamin-C dense cold infusion for shine & strength',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 980,
    inStock: true,
    rating: 4.8,
    reviewCount: 14,
    bestSellingRank: 14,
    visualTheme: {
      bottleShape: 'apothecary',
      oilHue: '#5A6E36',
      labelTint: '#F1EFEA',
      botanicalNote: 'Phyllanthus Emblica',
      volumeLabel: '120 ML',
    },
    description:
      'Whole dried organic amla berries macerated for 21 days in unrefined sesame oil to deliver natural tannins, phytonutrients, and glossy conditioning for dull or heat-stressed hair.',
    ingredients: ['Organic Phyllanthus Emblica (Amla)', 'Cold-Pressed White Sesame Oil'],
    ritual:
      'Warm gently and comb through lengths prior to hair wash for mirror-like shine.',
    variants: [{ label: '120 ML Bottle', price: 980, inStock: true }],
    reviews: [],
  },
  {
    id: 'moroccan-argan-elixir',
    title: 'Moroccan Argan Hair Elixir',
    subtitle: 'Lightweight cold-pressed frizz & heat shield',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 2200,
    inStock: true,
    rating: 4.9,
    reviewCount: 11,
    bestSellingRank: 15,
    visualTheme: {
      bottleShape: 'dropper',
      oilHue: '#C7922E',
      labelTint: '#F5F0E5',
      botanicalNote: 'Argania Spinosa',
      volumeLabel: '50 ML',
    },
    description:
      'First-press cosmetic-grade Moroccan Argania spinosa kernel oil packed with tocopherols and oleic acid. Tames flyaways, softens dry ends, and restores bounce without weighing down fine strands.',
    ingredients: ['100% Pure Cold-Pressed Argania Spinosa Kernel Oil'],
    ritual:
      'Rub 2 drops between palms and scrunch into damp or dry hair ends after styling.',
    variants: [{ label: '50 ML Dropper', price: 2200, inStock: true }],
    reviews: [],
  },
  {
    id: 'sweet-almond-hair-oil',
    title: 'Sweet Almond & Vitamin E Oil',
    subtitle: 'Gentle daily carrier oil for scalp & baby-soft strands',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1150,
    inStock: true,
    rating: 4.9,
    reviewCount: 9,
    bestSellingRank: 16,
    visualTheme: {
      bottleShape: 'apothecary',
      oilHue: '#DFC37E',
      labelTint: '#F7F4EC',
      botanicalNote: 'Prunus Amygdalus Dulcis',
      volumeLabel: '100 ML',
    },
    description:
      'Silky cold-pressed sweet almond oil sourced from northern orchards and fortified with natural d-alpha tocopherol. Ideal as a standalone daily softener or as a gentle base for essential oils.',
    ingredients: ['Cold-Pressed Sweet Almond Oil', 'Natural Vitamin E'],
    ritual:
      'Use 3–5 drops as a leave-in length oil or mix with Rosemary Oil for overnight nourishment.',
    variants: [{ label: '100 ML Bottle', price: 1150, inStock: true }],
    reviews: [],
  },
  {
    id: 'bhringraj-scalp-oil',
    title: 'Bhringraj Scalp Treatment Oil',
    subtitle: 'Ayurvedic root-calming night oil',
    vendor: "The Nature's Store",
    collection: 'hair-oil',
    categoryLabel: 'Hair Oil',
    price: 1450,
    inStock: false,
    rating: 4.9,
    reviewCount: 7,
    bestSellingRank: 17,
    visualTheme: {
      bottleShape: 'dropper',
      oilHue: '#334D38',
      labelTint: '#EFECE3',
      botanicalNote: 'Eclipta Alba · Brahmi',
      volumeLabel: '100 ML',
    },
    description:
      'Traditional calming infusion of Bhringraj (Eclipta alba) and Brahmi leaves designed for stressed scalps experiencing breakage and lackluster volume. Currently small-batch resting; new harvest arrives next week.',
    ingredients: ['Eclipta Alba (Bhringraj)', 'Bacopa Monnieri (Brahmi)', 'Cold-Pressed Coconut Base'],
    ritual:
      'Massage slowly before bedtime to ease scalp tension and deeply condition roots.',
    variants: [{ label: '100 ML Bottle', price: 1450, inStock: false }],
    reviews: [],
  },
  // Secondary Collections (reachable via top nav & category switcher)
  {
    id: 'spearmint-hormonal-tea',
    title: 'Organic Spearmint Herbal Tea',
    subtitle: 'Loose-leaf botanical infusion for hormonal clarity',
    vendor: "The Nature's Store",
    collection: 'herbal-tea',
    categoryLabel: 'Herbal Tea',
    price: 890,
    compareAtPrice: 1050,
    onSale: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 84,
    bestSellingRank: 1,
    visualTheme: {
      bottleShape: 'jar',
      oilHue: '#4F7752',
      labelTint: '#F2EDE2',
      botanicalNote: 'Mentha Spicata · Whole Leaf',
      volumeLabel: '75 G Pouch',
    },
    description:
      'Caffeine-free whole-leaf organic spearmint harvested at peak aromatic oil potency. Widely enjoyed twice daily by women supporting balanced androgen levels, clear skin, and calm digestion.',
    ingredients: ['100% Organic Sun-Dried Mentha Spicata Leaves'],
    ritual:
      'Steep 1 heaped teaspoon in 250 ml freshly boiled water for 6–8 minutes covered. Enjoy warm or over ice.',
    variants: [
      { label: '75 G Kraft Pouch', price: 890, compareAtPrice: 1050, inStock: true },
      { label: '150 G Apothecary Tin', price: 1650, inStock: true },
    ],
    reviews: [],
  },
  {
    id: 'chamomile-lavender-tea',
    title: 'Egyptian Chamomile & Lavender Tea',
    subtitle: 'Restorative evening floral infusion',
    vendor: "The Nature's Store",
    collection: 'herbal-tea',
    categoryLabel: 'Herbal Tea',
    price: 950,
    inStock: true,
    rating: 4.8,
    reviewCount: 41,
    bestSellingRank: 2,
    visualTheme: {
      bottleShape: 'jar',
      oilHue: '#C9A84C',
      labelTint: '#F5F0E5',
      botanicalNote: 'Matricaria Recutita',
      volumeLabel: '60 G Tin',
    },
    description:
      'Whole golden chamomile blossoms paired with culinary French lavender buds for a naturally sweet, soothing bedtime cup.',
    ingredients: ['Whole Chamomile Flowers', 'Organic Lavender Buds'],
    ritual: 'Steep 1 tablespoon in hot water 30 minutes before sleep.',
    variants: [{ label: '60 G Tin', price: 950, inStock: true }],
    reviews: [],
  },
  {
    id: 'ceremonial-uji-matcha',
    title: 'Ceremonial Grade Uji Matcha',
    subtitle: 'First-harvest shade-grown Japanese green tea',
    vendor: "The Nature's Store",
    collection: 'matcha',
    categoryLabel: 'MATCHA',
    price: 2650,
    inStock: true,
    rating: 4.9,
    reviewCount: 52,
    bestSellingRank: 1,
    visualTheme: {
      bottleShape: 'jar',
      oilHue: '#426B33',
      labelTint: '#EFECE3',
      botanicalNote: 'Camellia Sinensis · Uji',
      volumeLabel: '50 G Tin',
    },
    description:
      'Vibrant jade, stone-milled first-harvest matcha sourced from Uji, Kyoto. Smooth umami finish with zero bitterness—ideal for traditional whisked matcha or oat-milk lattes.',
    ingredients: ['100% Organic Ceremonial Grade Matcha Green Tea Powder'],
    ritual: 'Whisk 2 g (1 bamboo scoop) in 60 ml 80°C water until frothy.',
    variants: [
      { label: '50 G Tin', price: 2650, inStock: true },
      { label: '100 G Tin', price: 4950, inStock: true },
    ],
    reviews: [],
  },
  {
    id: 'rosehip-face-elixir',
    title: 'Cold-Pressed Rosehip Seed Oil',
    subtitle: 'Pro-vitamin A facial renewal elixir',
    vendor: "The Nature's Store",
    collection: 'face-body',
    categoryLabel: 'Face and Body Care',
    price: 1600,
    inStock: true,
    rating: 4.9,
    reviewCount: 29,
    bestSellingRank: 1,
    visualTheme: {
      bottleShape: 'dropper',
      oilHue: '#C4682D',
      labelTint: '#F4EFE4',
      botanicalNote: 'Rosa Canina · Unrefined',
      volumeLabel: '30 ML',
    },
    description:
      'Deep amber-orange cold-pressed rosehip seed oil rich in trans-retinoic acid and essential fatty acids to visibly brighten post-blemish marks and hydrate dry complexions.',
    ingredients: ['100% Organic Cold-Pressed Rosa Canina Seed Oil'],
    ritual: 'Press 2–3 drops into damp skin each evening after cleansing.',
    variants: [{ label: '30 ML Dropper', price: 1600, inStock: true }],
    reviews: [],
  },
  {
    id: 'pure-rosemary-essential-oil',
    title: '100% Pure Rosemary Essential Oil',
    subtitle: 'Undiluted steam-distilled botanical essence',
    vendor: "The Nature's Store",
    collection: 'essential-oils',
    categoryLabel: 'Essential Oils',
    price: 1150,
    inStock: true,
    rating: 4.9,
    reviewCount: 44,
    bestSellingRank: 1,
    image: IMG_ROSEMARY,
    visualTheme: {
      bottleShape: 'dropper',
      oilHue: '#9EB37E',
      labelTint: '#F1EFEA',
      botanicalNote: 'Essential Oil · 100% Pure',
      volumeLabel: '15 ML',
    },
    description:
      'Concentrated steam-distilled rosemary leaf essential oil for diluting into your favorite carrier oil, shampoo, or ultrasonic diffuser.',
    ingredients: ['100% Pure Rosmarinus Officinalis Essential Oil'],
    ritual: 'Always dilute 3–4 drops per tablespoon of carrier oil before skin or scalp contact.',
    variants: [
      { label: '15 ML Dropper', price: 1150, inStock: true },
      { label: '30 ML Dropper', price: 2100, inStock: true },
    ],
    reviews: [],
  },
  {
    id: 'seed-cycling-hormone-blend',
    title: 'Seed Cycling Botanical Mix (Phase 1 & 2)',
    subtitle: 'Freshly ground flax, pumpkin, sesame & sunflower blend',
    vendor: "The Nature's Store",
    collection: 'hormonal-superfoods',
    categoryLabel: 'Hormonal Imbalance',
    price: 1850,
    inStock: true,
    rating: 4.8,
    reviewCount: 22,
    bestSellingRank: 1,
    visualTheme: {
      bottleShape: 'jar',
      oilHue: '#7D6A4E',
      labelTint: '#F2EDE2',
      botanicalNote: '28-Day Seed Cycling Pack',
      volumeLabel: '2 × 250 G',
    },
    description:
      'Pre-portioned two-phase organic seed blend crafted weekly for freshness to support natural follicular and luteal cycle rhythms.',
    ingredients: ['Organic Flaxseed', 'Raw Pumpkin Seed', 'Black Sesame', 'Sunflower Seed'],
    ritual: 'Add 2 tablespoons daily to smoothies, yogurt, or warm oats.',
    variants: [{ label: '28-Day Dual Pack', price: 1850, inStock: true }],
    reviews: [],
  },
  {
    id: 'raw-apple-cider-probiotic',
    title: 'Raw Unfiltered Apple Cider Vinegar with Mother',
    subtitle: 'Live fermented gut & scalp pH tonic',
    vendor: "The Nature's Store",
    collection: 'food-probiotics',
    categoryLabel: 'Food and Probiotics',
    price: 850,
    inStock: true,
    rating: 4.8,
    reviewCount: 31,
    bestSellingRank: 1,
    visualTheme: {
      bottleShape: 'apothecary',
      oilHue: '#B37E32',
      labelTint: '#F4EFE4',
      botanicalNote: 'Live Probiotic Culture',
      volumeLabel: '500 ML',
    },
    description:
      'Slow-fermented Himalayan orchard apple cider vinegar bottled raw with the live probiotic mother intact.',
    ingredients: ['100% Organic Fermented Himalayan Apples'],
    ritual: 'Dilute 1 tablespoon in a large glass of water before meals or as a final hair-shine rinse.',
    variants: [{ label: '500 ML Glass Bottle', price: 850, inStock: true }],
    reviews: [],
  },
  {
    id: 'eucalyptus-wintergreen-balm',
    title: 'Botanical Joint & Muscle Relief Oil',
    subtitle: 'Warming eucalyptus, clove & black seed massage blend',
    vendor: "The Nature's Store",
    collection: 'pain-relief',
    categoryLabel: 'Pain Relief',
    price: 1250,
    inStock: true,
    rating: 4.9,
    reviewCount: 16,
    bestSellingRank: 1,
    visualTheme: {
      bottleShape: 'pump',
      oilHue: '#4F6347',
      labelTint: '#EFECE3',
      botanicalNote: 'Wintergreen · Clove · Eucalyptus',
      volumeLabel: '100 ML',
    },
    description:
      'Fast-absorbing herbal massage oil formulated for sore shoulders, knees, and post-workout tension.',
    ingredients: ['Wintergreen Oil', 'Eucalyptus Globulus', 'Clove Bud', 'Black Seed Carrier'],
    ritual: 'Warm a small amount in hands and massage gently over tense joints.',
    variants: [{ label: '100 ML Bottle', price: 1250, inStock: true }],
    reviews: [],
  },
  {
    id: 'complete-hair-wellness-bundle',
    title: 'Complete Scalp & Inner Glow Bundle',
    subtitle: 'Rosemary Hair Oil + Herbal Tonic + Spearmint Tea',
    vendor: "The Nature's Store",
    collection: 'bundles',
    categoryLabel: 'Gift Cards and Bundles',
    price: 2890,
    compareAtPrice: 3290,
    onSale: true,
    inStock: true,
    rating: 5.0,
    reviewCount: 12,
    bestSellingRank: 1,
    image: IMG_REGROWTH_KIT,
    visualTheme: {
      bottleShape: 'pump',
      oilHue: '#7D632E',
      labelTint: '#F2EDE2',
      botanicalNote: '3-Piece Apothecary Set',
      volumeLabel: 'Full Ritual Set',
    },
    description:
      'Pairs our top two hair growth oils with organic Spearmint Tea for an inside-out scalp and wellness gift set.',
    ingredients: ['Rosemary Hair Oil (30 ML)', 'Herbal Hair Tonic (100 ML)', 'Spearmint Tea (75 G)'],
    ritual: 'Oil scalp 2–3 nights weekly and sip spearmint infusion daily.',
    variants: [{ label: '3-Piece Gift Box', price: 2890, compareAtPrice: 3290, inStock: true }],
    reviews: [],
  },
];

export interface InfoDocument {
  id: string;
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}

export const INFO_DOCUMENTS: Record<string, InfoDocument> = {
  'about-us': {
    id: 'about-us',
    title: "About The Nature's Store",
    subtitle: 'Botanical Apothecary & Cold-Pressed Wellness Across Pakistan',
    sections: [
      {
        heading: 'Our Cold-Pressed Standard',
        body: "Founded to bring transparent, unrefined botanical oils and organic teas to households across Pakistan, The Nature's Store presses seeds at low temperatures in small batches so delicate fatty acids, antioxidants, and herbal aromatics remain intact.",
      },
      {
        heading: 'Zero Fillers, Full Disclosure',
        body: 'Every hair oil bottle is free from mineral oil, liquid paraffin, silicones, and artificial dyes. Every ingredient is listed plainly on our labels and product sheets.',
      },
    ],
  },
  'contact-us': {
    id: 'contact-us',
    title: 'Contact Us',
    subtitle: 'Customer Care & Order Support',
    sections: [
      {
        heading: 'Customer Support Hours',
        body: 'Monday – Saturday, 10:00 AM to 6:00 PM PKT. Reach our care desk at care@thenaturesstore.pk or via WhatsApp order verification at +92 300 048 2910.',
      },
      {
        heading: 'Dispatch Center',
        body: 'Plot 14-B, Botanical Industrial Zone, Lahore, Pakistan. Nationwide courier dispatch daily at 4:00 PM.',
      },
    ],
  },
  'returns-policy': {
    id: 'returns-policy',
    title: 'Returns and Refunds Policy',
    subtitle: '14-Day Easy Returns on Sealed Apothecary Goods',
    sections: [
      {
        heading: 'Eligibility',
        body: 'Unopened, sealed products in original packaging may be returned or exchanged within 14 days of delivery. If a glass bottle arrives damaged in transit, share a photo within 48 hours for an immediate complimentary replacement.',
      },
      {
        heading: 'Refund Timeline',
        body: 'Approved refunds are processed within 5 business days via bank transfer or EasyPaisa/JazzCash.',
      },
    ],
  },
  'payment-delivery': {
    id: 'payment-delivery',
    title: 'Payment and Delivery Policy',
    subtitle: 'Nationwide Courier & Cash on Delivery',
    sections: [
      {
        heading: 'Delivery Across Pakistan',
        body: 'Standard delivery is Rs. 200 nationwide and complimentary on orders above Rs. 2,500. Major cities (Lahore, Karachi, Islamabad, Rawalpindi) arrive in 2–3 business days; other regions in 3–5 business days.',
      },
      {
        heading: 'Cash on Delivery & Digital Payment',
        body: 'Pay in cash to the courier upon arrival (COD), or settle via bank transfer at checkout.',
      },
    ],
  },
  'privacy-policy': {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    subtitle: 'How We Protect Your Order Information',
    sections: [
      {
        heading: 'Data Collection & Use',
        body: 'Your name, phone number, and shipping address are collected strictly to fulfill your orders, verify Cash on Delivery shipments, and send courier tracking updates.',
      },
    ],
  },
  'terms-conditions': {
    id: 'terms-conditions',
    title: 'Terms and Conditions',
    subtitle: 'Storefront Terms of Service',
    sections: [
      {
        heading: 'Pricing & Availability',
        body: 'All prices are listed in Pakistani Rupees (Rs.) inclusive of applicable taxes. Seasonal botanical harvests may experience temporary stock limits.',
      },
    ],
  },
  'disclaimer-personal-care': {
    id: 'disclaimer-personal-care',
    title: 'Disclaimer - Personal Care Products',
    subtitle: 'Cosmetic & Topical Guidance',
    sections: [
      {
        heading: 'Patch Test Recommendation',
        body: 'Our hair and body oils are crafted from 100% natural botanicals. Because pure plant extracts are potent, always perform a 24-hour patch test on the inner forearm prior to full scalp application. Discontinue if sensitivity occurs.',
      },
    ],
  },
  'disclaimer-herbal-teas': {
    id: 'disclaimer-herbal-teas',
    title: 'Disclaimer - Herbal Teas',
    subtitle: 'Botanical Infusion Guidance',
    sections: [
      {
        heading: 'Wellness Notice',
        body: 'Herbal infusions are intended as traditional dietary beverages and are not formulated to diagnose, treat, cure, or prevent medical conditions. Consult a physician if pregnant, nursing, or taking prescription medication.',
      },
    ],
  },
  'disclaimer-food-products': {
    id: 'disclaimer-food-products',
    title: 'Disclaimer - Food Products',
    subtitle: 'Allergen & Storage Guidance',
    sections: [
      {
        heading: 'Allergen & Storage Notice',
        body: 'Cold-pressed food oils, seeds, and probiotics are packaged in a facility that handles tree nuts and sesame seeds. Store in a cool, dark pantry away from direct heat.',
      },
    ],
  },
  wholesale: {
    id: 'wholesale',
    title: 'Wholesale Market',
    subtitle: 'Bulk Apothecary Supply for Salons, Clinics & Retailers',
    sections: [
      {
        heading: 'Bulk Pricing & Private Label',
        body: 'Salons, organic grocers, and herbal pharmacies across Pakistan can order cold-pressed carrier oils and rosemary infusions in 1 L, 5 L, and 25 L drums with batch COAs. Minimum opening order: Rs. 25,000.',
      },
    ],
  },
  affiliate: {
    id: 'affiliate',
    title: 'TNS Affiliate Program',
    subtitle: 'Partner With The Nature’s Store',
    sections: [
      {
        heading: '12% Commission on Verified Orders',
        body: 'Dermatology educators, haircare creators, and wellness writers earn 12% commission on every order referred via unique tracking codes, settled monthly via local bank transfer.',
      },
    ],
  },
  blogs: {
    id: 'blogs',
    title: 'Apothecary Journal & Hair Ritual Guides',
    subtitle: 'Evidence-Guided Botanical Care Notes',
    sections: [
      {
        heading: '01. Why Rosemary + Castor Oil Works Better Together',
        body: 'Steam-distilled rosemary oil stimulates surface circulation, while dense cold-pressed castor oil locks in moisture and coats fragile cuticles. Combining 4 drops of rosemary with 1 teaspoon of castor gives effortless spreadability.',
      },
      {
        heading: '02. How Often Should You Oil Your Scalp?',
        body: 'Twice to thrice weekly for 2–4 hours—or overnight—is ideal. Avoid heavy daily build-up without cleansing, as clean follicles absorb botanical actives most effectively.',
      },
    ],
  },
};

export function formatPKR(amount: number): string {
  return `Rs.${amount.toLocaleString('en-PK')}`;
}
