export type FlavorId = 'salted-caramel' | 'chocolate' | 'strawberry' | 'variety';

export interface FlavorItem {
  id: FlavorId;
  name: string;
  tagline: string;
  description: string;
  accentHex: string;
  surfaceHex: string;
  textHex: string;
  pricePer12Pack: number;
  calories: number;
  protein: string;
  fiber: string;
  sugar: string;
  notes: string[];
}

export interface AttributePill {
  id: string;
  label: string;
  bgHex: string;
  textHex: string;
  headline: string;
  detail: string;
}

export interface BentoDetail {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  highlightStat: string;
  accentHex: string;
  flavorId?: FlavorId;
}

export const FLAVORS: FlavorItem[] = [
  {
    id: 'salted-caramel',
    name: 'Salted Caramel',
    tagline: 'Velvety sea-salt butterscotch richness',
    description:
      'Slow-simmered caramel notes balanced with flaky sea salt and ultra-filtered lactose-free milk protein. Smooth texture with zero chalky aftertaste.',
    accentHex: '#CC7937',
    surfaceHex: '#FDE2CF',
    textHex: '#430C09',
    pricePer12Pack: 42,
    calories: 150,
    protein: '20g',
    fiber: '6g',
    sugar: '0g added',
    notes: ['Ultra-filtered milk protein', 'Organic chicory root fiber', 'Himalayan sea salt'],
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    tagline: 'Deep Dutch-process cocoa indulgence',
    description:
      'Crafted with real roasted cocoa for a silky, café-mocha finish that drinks like chilled chocolate milk—without the sugar crash or lactose bloat.',
    accentHex: '#803D2D',
    surfaceHex: '#F0D9C9',
    textHex: '#430C09',
    pricePer12Pack: 42,
    calories: 150,
    protein: '20g',
    fiber: '6g',
    sugar: '0g added',
    notes: ['Dutch-process cocoa', '6g prebiotic chicory fiber', 'Zero artificial sweeteners'],
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    tagline: 'Sun-ripened berry creaminess',
    description:
      'Bright, juicy strawberry blended into silky lactose-free dairy protein. Refreshing straight from the fridge and gentle on digestion all day.',
    accentHex: '#E85360',
    surfaceHex: '#FADBE0',
    textHex: '#430C09',
    pricePer12Pack: 42,
    calories: 140,
    protein: '20g',
    fiber: '6g',
    sugar: '0g added',
    notes: ['Real strawberry essence', 'No synthetic dyes', 'Supports gut microbiome'],
  },
  {
    id: 'variety',
    name: 'The Gut-Happy Trio',
    tagline: '4 Salted Caramel · 4 Chocolate · 4 Strawberry',
    description:
      'Can’t pick just one? Stock your fridge with all three signature flavors in one 12-pack (8.4 fl oz cartons).',
    accentHex: '#FB9800',
    surfaceHex: '#FEF5EC',
    textHex: '#430C09',
    pricePer12Pack: 44,
    calories: 150,
    protein: '20g',
    fiber: '6g',
    sugar: '0g added',
    notes: ['All 3 signature flavors', '12 × 250 mL shelf-stable cartons', 'Best seller'],
  },
];

export const MARQUEE_ROW_1: AttributePill[] = [
  {
    id: 'high-protein-1',
    label: 'High protein',
    bgHex: '#D65124',
    textHex: '#FFFFFF',
    headline: '20g Complete Milk Protein',
    detail: 'Ultra-filtered Grade-A dairy protein delivers all 9 essential amino acids for steady recovery without heavy whey concentrate bloat.',
  },
  {
    id: 'lactose-free-1',
    label: 'Lactose free',
    bgHex: '#85392B',
    textHex: '#FFFFFF',
    headline: '100% Lactose Free',
    detail: 'Naturally filtered and lactase-treated so even sensitive stomachs enjoy creamy dairy richness with zero digestive discomfort.',
  },
  {
    id: 'high-fiber-1',
    label: 'High fiber',
    bgHex: '#FADBE0',
    textHex: '#430C09',
    headline: '6g Dietary Fiber per Carton',
    detail: 'Delivers 21% of your daily fiber target in every 8.4 fl oz bottle to keep digestion steady and cravings satisfied.',
  },
  {
    id: 'prebiotic-1',
    label: 'Prebiotic fiber',
    bgHex: '#FB9800',
    textHex: '#430C09',
    headline: 'Chicory Root Inulin Prebiotics',
    detail: 'Feeds beneficial Bifidobacteria in your microbiome, supporting daily regularity and nutrient absorption.',
  },
  {
    id: 'non-gmo-1',
    label: 'Non-GMO',
    bgHex: '#D81F1A',
    textHex: '#FFFFFF',
    headline: 'Verified Non-GMO Ingredients',
    detail: 'Every ingredient—from pasture-raised milk protein to organic cocoa and natural flavors—is strictly non-GMO.',
  },
  {
    id: 'no-sweeteners-1',
    label: 'No artificial sweeteners',
    bgHex: '#E87173',
    textHex: '#FFFFFF',
    headline: 'Zero Sucralose or Acesulfame-K',
    detail: 'Never any metallic chemical aftertaste or gut-disrupting synthetic sugar alcohols. Lightly kissed with pure monk fruit.',
  },
  {
    id: 'gluten-free-1',
    label: 'Gluten free',
    bgHex: '#CC7937',
    textHex: '#FFFFFF',
    headline: 'Certified Gluten Free',
    detail: 'Produced in a dedicated allergen-controlled facility with zero wheat, barley, or rye cross-contamination.',
  },
  {
    id: 'no-sugar-1',
    label: 'No added sugar',
    bgHex: '#FDE2CF',
    textHex: '#430C09',
    headline: '0g Added Sugar',
    detail: 'Clean energy without blood-glucose spikes or mid-afternoon crashes.',
  },
];

export const MARQUEE_ROW_2: AttributePill[] = [
  MARQUEE_ROW_1[6], // Gluten free
  MARQUEE_ROW_1[7], // No added sugar
  MARQUEE_ROW_1[0], // High protein
  MARQUEE_ROW_1[1], // Lactose free
  MARQUEE_ROW_1[2], // High fiber
  MARQUEE_ROW_1[3], // Prebiotic fiber
  MARQUEE_ROW_1[4], // Non-GMO
  MARQUEE_ROW_1[5], // No artificial sweeteners
];

export const BENTO_DETAILS: Record<string, BentoDetail> = {
  'better-gut': {
    id: 'better-gut',
    title: 'Better gut, better you',
    subtitle: 'High fiber · No lactose · Zero bloat',
    body: 'Most ready-to-drink shakes rely on cheap gums, sugar alcohols, and lactose-heavy whey concentrates. DONE strips out the irritants and pairs gentle lactose-free protein with 6g of soluble prebiotic fiber for an effortless daily ritual.',
    highlightStat: '94% reported zero bloat in 14-day taste trials',
    accentHex: '#803D2D',
    flavorId: 'chocolate',
  },
  'daily-movement': {
    id: 'daily-movement',
    title: 'Daily movement starts from within',
    subtitle: 'Prebiotic fiber + 20g complete protein',
    body: 'Your gut microbiome and muscle recovery work hand in hand. Chicory root prebiotics nourish beneficial gut flora while 20g of bioavailable milk protein fuels lean strength throughout your day.',
    highlightStat: '20g protein + 6g prebiotic fiber in 250 mL',
    accentHex: '#FC9900',
    flavorId: 'salted-caramel',
  },
  'pink-hand': {
    id: 'pink-hand',
    title: 'Strawberry that hits like dessert',
    subtitle: 'Real berry brightness, velvety finish',
    body: 'No chalky grit or artificial red dye. Just cold-filtered protein and bright strawberry essence in an 8.4 fl oz grab-and-go carton you’ll look forward to opening.',
    highlightStat: '140 calories · 0g added sugar',
    accentHex: '#F36A74',
    flavorId: 'strawberry',
  },
  'sky-hands': {
    id: 'sky-hands',
    title: 'Made for real mornings',
    subtitle: 'Shelf-stable convenience, chilled perfection',
    body: 'Whether you’re commuting, heading out of Pilates, or packing a carry-on, DONE cartons stay fresh in your pantry and chill fast when you’re ready to sip.',
    highlightStat: '3 signature flavors · 8.4 fl oz (250 mL)',
    accentHex: '#2563EB',
    flavorId: 'variety',
  },
  'flying-snacks': {
    id: 'flying-snacks',
    title: 'Real flavor inspiration',
    subtitle: 'Salted Caramel · Chocolate · Strawberry',
    body: 'We spent 18 months testing with pastry chefs and gut-health dietitians so every carton tastes like your favorite treat while respecting your macros.',
    highlightStat: '4.9 / 5 average taste rating',
    accentHex: '#803D2D',
    flavorId: 'variety',
  },
  'clean-tasted': {
    id: 'clean-tasted',
    title: 'Clean never tasted this good',
    subtitle: 'No seed oils · Nothing artificial',
    body: 'Instead of inflammatory canola, sunflower, or soybean oils used for mouthfeel in other shakes, DONE achieves its silky texture through cold micro-filtration.',
    highlightStat: '0g seed oils · 0 artificial sweeteners',
    accentHex: '#F36A74',
    flavorId: 'strawberry',
  },
  'flatlay': {
    id: 'flatlay',
    title: 'Stock your fridge with the trio',
    subtitle: 'Build your custom or variety 12-pack',
    body: 'Keep all three flavors on hand so your protein habit never gets boring. Subscribe & save 15% with flexible pause or skip anytime.',
    highlightStat: 'Free shipping on 2+ cases',
    accentHex: '#CC7937',
    flavorId: 'variety',
  },
};
