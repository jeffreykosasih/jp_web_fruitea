export type Tag = 'vitamin-c' | 'vitamin-k' | 'fibre' | 'protein' | 'potassium';

export type Details = {
  /** Months in season in Australia (1 = January). All 12 means year-round. */
  season: number[];
  /** Standout nutrient per 100 g raw (USDA FoodData Central, rounded). */
  nutrient: { name: string; amount: string };
  pick: string;
  store: string;
  tags: Tag[];
};

const ALL_YEAR = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const SUMMER = [11, 12, 1, 2, 3];

export const details: Record<string, Details> = {
  Avocado: {
    season: ALL_YEAR,
    nutrient: { name: 'Fibre', amount: '6.7 g' },
    pick: 'Yields slightly near the stem; skin darkens as Hass ripens.',
    store: 'Ripen on the bench, then fridge for 2–3 days.',
    tags: ['fibre', 'potassium', 'vitamin-k'],
  },
  Banana: {
    season: ALL_YEAR,
    nutrient: { name: 'Potassium', amount: '358 mg' },
    pick: 'Yellow with green tips if you want them to last the week.',
    store: 'Bench, away from other fruit; the skin blackens in the fridge.',
    tags: ['potassium'],
  },
  Blueberries: {
    season: [10, 11, 12, 1, 2, 3],
    nutrient: { name: 'Vitamin K', amount: '19 µg' },
    pick: 'Firm, deep blue, with a silvery bloom; check the punnet base for juice.',
    store: 'Fridge, unwashed, up to a week.',
    tags: ['vitamin-k'],
  },
  Cherries: {
    season: [11, 12, 1],
    nutrient: { name: 'Potassium', amount: '222 mg' },
    pick: 'Glossy, firm, with green stems attached.',
    store: 'Fridge, unwashed, in a bag; eat within a week.',
    tags: [],
  },
  Coconut: {
    season: ALL_YEAR,
    nutrient: { name: 'Fibre', amount: '9 g' },
    pick: 'Heavy, with water sloshing inside and dry, uncracked eyes.',
    store: 'Whole on the bench for weeks; fresh flesh in the fridge 5 days.',
    tags: ['fibre', 'potassium'],
  },
  Grapes: {
    season: [12, 1, 2, 3, 4, 5],
    nutrient: { name: 'Vitamin K', amount: '15 µg' },
    pick: 'Plump, firmly attached to green, flexible stems.',
    store: 'Fridge, unwashed, up to 2 weeks.',
    tags: ['vitamin-k'],
  },
  'Green apple': {
    season: [3, 4, 5, 6, 7, 8],
    nutrient: { name: 'Fibre', amount: '2.8 g' },
    pick: 'Hard, bright green, no soft or brown spots.',
    store: 'Fridge crisper for weeks; keep apart from greens.',
    tags: [],
  },
  'Kiwi fruit': {
    season: [5, 6, 7, 8, 9, 10],
    nutrient: { name: 'Vitamin C', amount: '93 mg' },
    pick: 'Gives slightly to gentle pressure, like a ripe peach.',
    store: 'Ripen on the bench; fridge once soft, up to a week.',
    tags: ['vitamin-c', 'vitamin-k'],
  },
  Lemon: {
    season: [5, 6, 7, 8, 9, 10],
    nutrient: { name: 'Vitamin C', amount: '53 mg' },
    pick: 'Heavy for its size with thin, glossy skin.',
    store: 'Fridge in a bag, up to a month.',
    tags: ['vitamin-c'],
  },
  Lime: {
    season: [12, 1, 2, 3, 4, 5],
    nutrient: { name: 'Vitamin C', amount: '29 mg' },
    pick: 'Heavy, smooth and slightly soft: the juiciest ones.',
    store: 'Fridge in a bag, up to 3 weeks.',
    tags: ['vitamin-c'],
  },
  Mango: {
    season: [10, 11, 12, 1, 2, 3],
    nutrient: { name: 'Vitamin C', amount: '36 mg' },
    pick: 'Sweet smell at the stem and a slight give.',
    store: 'Ripen on the bench; fridge 2–3 days once ripe.',
    tags: ['vitamin-c'],
  },
  Melon: {
    season: SUMMER,
    nutrient: { name: 'Vitamin C', amount: '37 mg' },
    pick: 'Rockmelon: smells sweet, stem end gives slightly.',
    store: 'Whole on the bench; cut, covered in the fridge 3 days.',
    tags: ['vitamin-c'],
  },
  Olive: {
    season: [4, 5, 6],
    nutrient: { name: 'Vitamin E', amount: '1.7 mg' },
    pick: 'Cured olives: plump, not shrivelled, in clear brine.',
    store: 'Fridge, covered in their brine or oil.',
    tags: [],
  },
  Orange: {
    season: [6, 7, 8, 9, 10],
    nutrient: { name: 'Vitamin C', amount: '53 mg' },
    pick: 'Heavy and firm; a little green on the skin is fine.',
    store: 'Bench for a week, fridge for 2–3 weeks.',
    tags: ['vitamin-c'],
  },
  Peach: {
    season: SUMMER,
    nutrient: { name: 'Potassium', amount: '190 mg' },
    pick: 'Fragrant, with a golden background colour, no green.',
    store: 'Ripen on the bench, stem down; fridge once ripe.',
    tags: [],
  },
  Pear: {
    season: [2, 3, 4, 5, 6, 7],
    nutrient: { name: 'Fibre', amount: '3.1 g' },
    pick: 'Buy firm; ripe when the neck gives to light pressure.',
    store: 'Ripen on the bench; fridge once ripe, 3–5 days.',
    tags: ['fibre'],
  },
  Pineapple: {
    season: [9, 10, 11, 12, 1, 2],
    nutrient: { name: 'Vitamin C', amount: '48 mg' },
    pick: 'Sweet smell at the base, heavy, golden skin.',
    store: 'Whole on the bench 2 days; cut in the fridge 4–5 days.',
    tags: ['vitamin-c'],
  },
  'Red apple': {
    season: [3, 4, 5, 6, 7, 8],
    nutrient: { name: 'Fibre', amount: '2.4 g' },
    pick: 'Firm, with no wrinkles or bruises.',
    store: 'Fridge crisper for weeks.',
    tags: [],
  },
  Strawberry: {
    season: [8, 9, 10, 11, 12],
    nutrient: { name: 'Vitamin C', amount: '59 mg' },
    pick: 'Red right up to the green cap; smells sweet.',
    store: 'Fridge, unwashed, 2–3 days.',
    tags: ['vitamin-c'],
  },
  Tomato: {
    season: [12, 1, 2, 3, 4],
    nutrient: { name: 'Lycopene', amount: '2.6 mg' },
    pick: 'Heavy, deep colour, smells like the vine.',
    store: 'Bench, stem down; fridge only once very ripe.',
    tags: [],
  },
  Watermelon: {
    season: SUMMER,
    nutrient: { name: 'Lycopene', amount: '4.5 mg' },
    pick: 'Heavy, with a creamy-yellow ground spot.',
    store: 'Whole on the bench; cut, covered in the fridge 3–4 days.',
    tags: [],
  },
  Beans: {
    season: ALL_YEAR,
    nutrient: { name: 'Protein', amount: '8.7 g (cooked)' },
    pick: 'Dried: whole and unbroken. Tinned: no-added-salt.',
    store: 'Dried in the pantry for a year; cooked in the fridge 4 days.',
    tags: ['fibre', 'protein', 'potassium'],
  },
  'Bell pepper': {
    season: [12, 1, 2, 3, 4, 5],
    nutrient: { name: 'Vitamin C', amount: '128 mg (red)' },
    pick: 'Glossy, firm, heavy, with a green stem.',
    store: 'Fridge crisper, up to a week.',
    tags: ['vitamin-c'],
  },
  Broccoli: {
    season: [5, 6, 7, 8, 9, 10],
    nutrient: { name: 'Vitamin C', amount: '89 mg' },
    pick: 'Tight, dark green heads; no yellowing.',
    store: 'Fridge in a loose bag, 3–5 days.',
    tags: ['vitamin-c', 'vitamin-k'],
  },
  Carrot: {
    season: ALL_YEAR,
    nutrient: { name: 'Vitamin A', amount: '835 µg' },
    pick: 'Firm and bright; no cracks or soft tips.',
    store: 'Fridge, tops removed, up to 3 weeks.',
    tags: [],
  },
  Chestnut: {
    season: [3, 4, 5, 6],
    nutrient: { name: 'Vitamin C', amount: '26 mg (roasted)' },
    pick: 'Glossy, heavy, no holes or rattle inside.',
    store: 'Fridge in a paper bag, up to 2 weeks.',
    tags: ['vitamin-c', 'fibre', 'potassium'],
  },
  Corn: {
    season: [12, 1, 2, 3],
    nutrient: { name: 'Fibre', amount: '2 g' },
    pick: 'Tight green husks, moist brown silk.',
    store: 'Fridge in the husk; cook within 2 days.',
    tags: [],
  },
  Cucumber: {
    season: SUMMER,
    nutrient: { name: 'Vitamin K', amount: '16 µg' },
    pick: 'Firm all the way to the ends; no yellowing.',
    store: 'Fridge crisper, about a week.',
    tags: ['vitamin-k'],
  },
  Eggplant: {
    season: [12, 1, 2, 3, 4],
    nutrient: { name: 'Fibre', amount: '3 g' },
    pick: 'Shiny, heavy, springs back when pressed.',
    store: 'Cool spot or fridge, use within 3–4 days.',
    tags: ['fibre'],
  },
  Garlic: {
    season: [11, 12, 1, 2],
    nutrient: { name: 'Vitamin B6', amount: '1.2 mg' },
    pick: 'Firm, tight heads; no green shoots.',
    store: 'Cool, dry, airy pantry for months.',
    tags: [],
  },
  Ginger: {
    season: ALL_YEAR,
    nutrient: { name: 'Potassium', amount: '415 mg' },
    pick: 'Smooth, tight skin that snaps cleanly.',
    store: 'Fridge for 3 weeks, or freeze and grate from frozen.',
    tags: ['potassium'],
  },
  'Hot pepper': {
    season: [12, 1, 2, 3, 4],
    nutrient: { name: 'Vitamin C', amount: '144 mg' },
    pick: 'Glossy and firm, with a fresh green stem.',
    store: 'Fridge in a paper bag, 1–2 weeks; they freeze well.',
    tags: ['vitamin-c'],
  },
  'Leafy greens': {
    season: ALL_YEAR,
    nutrient: { name: 'Vitamin K', amount: '483 µg (spinach)' },
    pick: 'Crisp, deep green leaves; no slime or yellowing.',
    store: 'Fridge with a paper towel in the bag, 3–5 days.',
    tags: ['vitamin-c', 'vitamin-k', 'potassium'],
  },
  Mushroom: {
    season: ALL_YEAR,
    nutrient: { name: 'Vitamin B2', amount: '0.4 mg' },
    pick: 'Firm and dry, caps closed around the stem.',
    store: 'Fridge in a paper bag, up to a week.',
    tags: [],
  },
  Onion: {
    season: ALL_YEAR,
    nutrient: { name: 'Fibre', amount: '1.7 g' },
    pick: 'Hard, dry, papery skin; no sprouts.',
    store: 'Cool, dark, airy place, away from potatoes.',
    tags: [],
  },
  'Pea pod': {
    season: [7, 8, 9, 10, 11],
    nutrient: { name: 'Protein', amount: '5.4 g' },
    pick: 'Bright green pods that snap crisply.',
    store: 'Fridge, eat within 2–3 days.',
    tags: ['fibre', 'protein', 'vitamin-k'],
  },
  Peanut: {
    season: ALL_YEAR,
    nutrient: { name: 'Protein', amount: '26 g' },
    pick: 'Shells clean and dry, no rattle of shrivelled nuts.',
    store: 'Airtight in the pantry 1–2 months, longer in the fridge.',
    tags: ['fibre', 'protein', 'potassium'],
  },
  Potato: {
    season: ALL_YEAR,
    nutrient: { name: 'Potassium', amount: '425 mg' },
    pick: 'Firm, smooth, no green patches or sprouts.',
    store: 'Cool, dark, airy place, not the fridge.',
    tags: ['potassium'],
  },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Nov–Mar", "All year", or "Mar, Jun" for split seasons. */
export function seasonLabel(months: number[]): string {
  if (months.length >= 12) return 'All year';
  const set = new Set(months);
  const starts = months.filter((m) => !set.has(m === 1 ? 12 : m - 1));
  return starts
    .map((start) => {
      let end = start;
      while (set.has(end === 12 ? 1 : end + 1)) end = end === 12 ? 1 : end + 1;
      return start === end ? MONTHS[start - 1] : `${MONTHS[start - 1]}–${MONTHS[end - 1]}`;
    })
    .join(', ');
}

export const isInSeason = (months: number[], month = new Date().getMonth() + 1) => months.includes(month);
