import { details, type Details } from './details';

export type Dish = {
  name: string;
  description: string;
};

export type Produce = {
  emoji: string;
  name: string;
  slug: string;
  /** Grid grouping: fruits first, then vegetables. */
  type: 'Fruit' | 'Vegetable';
  /** Shown above the name when the kitchen label differs from the grouping. */
  label?: string;
  summary: string;
  color: string;
  dishes: Dish[];
  benefits: string[];
  risks: string[];
} & Details;

type Entry = Omit<Produce, 'slug' | keyof Details>;

const entries: Entry[] = [
  // Fruit
  {
    emoji: '🥑',
    name: 'Avocado',
    type: 'Fruit',
    summary: 'Creamy, mild fruit that is rich in fat rather than sugar.',
    color: '#16a34a',
    dishes: [
      { name: 'Toast', description: 'Mash with salt, lemon and chilli flakes on sourdough.' },
      { name: 'Guacamole', description: 'Lime, onion, coriander and chilli keep it bright and slow to brown.' },
      { name: 'Grain bowls', description: 'Sliced on top, it adds richness without needing a dressing.' },
    ],
    benefits: [
      'Mostly monounsaturated fat, the same kind found in olive oil.',
      'A good source of fibre, potassium and folate.',
    ],
    risks: [
      'Calorie-dense: half an avocado has about 120–160 calories.',
      'People with a latex allergy can react to avocado.',
    ],
  },
  {
    emoji: '🍌',
    name: 'Banana',
    type: 'Fruit',
    summary: 'Soft, sweet fruit that gets sweeter as the skin spots.',
    color: '#facc15',
    dishes: [
      { name: 'Smoothies', description: 'Frozen chunks make a smoothie thick without ice cream.' },
      { name: 'Oats', description: 'Mash half into porridge and you can skip the sugar.' },
      { name: 'Banana bread', description: 'The best use for very spotty, overripe bananas.' },
    ],
    benefits: [
      'A good source of potassium and vitamin B6.',
      'Easy to digest, quick energy before exercise.',
    ],
    risks: [
      'Riper bananas raise blood sugar faster than green-tipped ones.',
      'People on a low-potassium diet for kidney disease may need to limit them.',
    ],
  },
  {
    emoji: '🫐',
    name: 'Blueberries',
    type: 'Fruit',
    summary: 'Small berries with a deep colour and gentle sweet-tart taste.',
    color: '#3b82f6',
    dishes: [
      { name: 'Yoghurt', description: 'A handful on Greek yoghurt makes a quick breakfast.' },
      { name: 'Muffins', description: 'Toss in a little flour first so they don’t sink.' },
      { name: 'Pancakes', description: 'Drop them on the batter once it is in the pan, not before.' },
    ],
    benefits: [
      'Rich in anthocyanins, the pigments that give them their colour.',
      'Provide vitamin C, vitamin K and fibre for few calories.',
    ],
    risks: [
      'Rinse just before eating: washed berries go mouldy faster.',
      'Imported frozen berries have been linked to hepatitis A outbreaks; boiling them is safest for vulnerable people.',
    ],
  },
  {
    emoji: '🍒',
    name: 'Cherries',
    type: 'Fruit',
    summary: 'Sweet-tart stone fruit with a short summer season.',
    color: '#dc2626',
    dishes: [
      { name: 'Pies', description: 'Mix sweet and sour cherries for the best filling.' },
      { name: 'Compote', description: 'Simmer with a little sugar; spoon over yoghurt or ice cream.' },
      { name: 'Salads', description: 'Halved cherries go well with goat’s cheese and rocket.' },
    ],
    benefits: [
      'Provide vitamin C, potassium and polyphenols.',
      'Tart cherries are being studied for muscle recovery and sleep.',
    ],
    risks: [
      'Don’t crush or chew the pits: they contain compounds that release cyanide.',
      'A large serving can upset the stomach.',
    ],
  },
  {
    emoji: '🥥',
    name: 'Coconut',
    type: 'Fruit',
    summary: 'Rich tropical fruit used for its flesh, milk and water.',
    color: '#d6d3d1',
    dishes: [
      { name: 'Curries', description: 'Coconut milk gives Thai and Indian curries their body.' },
      { name: 'Desserts', description: 'Toasted flakes add crunch to cakes and granola.' },
      { name: 'Smoothies', description: 'Coconut water or milk works as the liquid base.' },
    ],
    benefits: [
      'The flesh is high in fibre.',
      'Coconut water provides potassium and fluid.',
    ],
    risks: [
      'High in saturated fat, which can raise LDL cholesterol.',
      'Coconut milk and cream are calorie-dense.',
    ],
  },
  {
    emoji: '🍇',
    name: 'Grapes',
    type: 'Fruit',
    summary: 'Juicy fruit in clusters, eaten fresh, dried or frozen.',
    color: '#8b5cf6',
    dishes: [
      { name: 'Cheese boards', description: 'Their sweetness balances salty, aged cheeses.' },
      { name: 'Frozen bites', description: 'Freeze washed grapes for a sorbet-like snack.' },
      { name: 'Roasted', description: 'Roast with chicken or sausages until they burst.' },
    ],
    benefits: [
      'Red and purple grapes contain resveratrol and other polyphenols.',
      'Mostly water, so they are hydrating.',
    ],
    risks: [
      'A choking hazard for young children: cut them lengthwise into quarters.',
      'Toxic to dogs, including raisins.',
    ],
  },
  {
    emoji: '🍏',
    name: 'Green apple',
    type: 'Fruit',
    summary: 'Tart, crisp apple, like Granny Smith, that holds its shape when cooked.',
    color: '#84cc16',
    dishes: [
      { name: 'Slaws', description: 'Matchsticks add crunch and acidity to cabbage slaw.' },
      { name: 'Pies', description: 'Its tartness and firmness make it the classic pie apple.' },
      { name: 'Snacks', description: 'Slice with peanut butter for a filling snack.' },
    ],
    benefits: [
      'A good source of fibre, including pectin, mostly in the skin.',
      'Lower in sugar than most sweet apple varieties.',
    ],
    risks: [
      'Its acidity can bother sensitive teeth.',
      'The seeds contain amygdalin; don’t eat them in quantity.',
    ],
  },
  {
    emoji: '🥝',
    name: 'Kiwi fruit',
    type: 'Fruit',
    summary: 'Tangy green fruit with tiny black seeds and edible skin.',
    color: '#84cc16',
    dishes: [
      { name: 'Pavlova', description: 'The classic topping, with cream and passionfruit.' },
      { name: 'Smoothies', description: 'Blend briefly: crushed seeds can turn it bitter.' },
      { name: 'Salsa', description: 'Dice with chilli and lime to serve with fish.' },
    ],
    benefits: [
      'One kiwi covers most of a day’s vitamin C.',
      'Two a day has been shown to help with regular digestion.',
    ],
    risks: [
      'A common cause of food allergy, including mouth itching.',
      'Its enzyme (actinidin) stops gelatine from setting and curdles dairy.',
    ],
  },
  {
    emoji: '🍋',
    name: 'Lemon',
    type: 'Fruit',
    summary: 'Sharp citrus used for its juice and fragrant zest.',
    color: '#fde047',
    dishes: [
      { name: 'Seafood', description: 'A squeeze just before serving lifts grilled fish.' },
      { name: 'Pasta', description: 'Zest, juice, butter and parmesan make a fast sauce.' },
      { name: 'Lemonade', description: 'Make a syrup with the zest for more flavour.' },
    ],
    benefits: [
      'A good source of vitamin C.',
      'Adds flavour so you can use less salt.',
    ],
    risks: [
      'The acid can wear tooth enamel: rinse with water after drinking it.',
      'Can trigger reflux in some people.',
    ],
  },
  {
    emoji: '🍋‍🟩',
    name: 'Lime',
    type: 'Fruit',
    summary: 'Green citrus with punchy acidity and aromatic zest.',
    color: '#84cc16',
    dishes: [
      { name: 'Tacos', description: 'A wedge over fish or carnitas tacos is essential.' },
      { name: 'Dressings', description: 'Lime, fish sauce and sugar is the base of Thai dressings.' },
      { name: 'Drinks', description: 'Muddle with mint for mojitos and mocktails.' },
    ],
    benefits: [
      'Provides vitamin C.',
      'Adds flavour without fat or salt.',
    ],
    risks: [
      'Juice on skin in the sun can cause blistering burns (phytophotodermatitis).',
      'The acid can wear tooth enamel.',
    ],
  },
  {
    emoji: '🥭',
    name: 'Mango',
    type: 'Fruit',
    summary: 'Lush tropical fruit with silky, fragrant flesh.',
    color: '#f97316',
    dishes: [
      { name: 'Sticky rice', description: 'With sweet coconut sticky rice, a Thai classic.' },
      { name: 'Lassi', description: 'Blend with yoghurt, milk and a pinch of cardamom.' },
      { name: 'Salsa', description: 'Dice with red onion, chilli and lime for grilled meat.' },
    ],
    benefits: [
      'Rich in vitamin C and vitamin A (as beta-carotene).',
      'Provides fibre and folate.',
    ],
    risks: [
      'The skin and sap contain urushiol, which can cause a rash.',
      'Relatively high in natural sugar.',
    ],
  },
  {
    emoji: '🍈',
    name: 'Melon',
    type: 'Fruit',
    summary: 'Cooling, juicy fruit such as rockmelon and honeydew.',
    color: '#bef264',
    dishes: [
      { name: 'Prosciutto', description: 'Wrap wedges in prosciutto for a salty-sweet starter.' },
      { name: 'Fruit salads', description: 'Adds volume and juice to any fruit salad.' },
      { name: 'Chilled soup', description: 'Blend with cucumber and mint for a summer soup.' },
    ],
    benefits: [
      'Mostly water, so very hydrating.',
      'Orange-fleshed melon is rich in vitamin A and vitamin C.',
    ],
    risks: [
      'Rockmelon has been linked to listeria outbreaks: wash the rind before cutting.',
      'Refrigerate cut melon and eat it within a few days.',
    ],
  },
  {
    emoji: '🫒',
    name: 'Olive',
    type: 'Fruit',
    summary: 'Briny, savoury fruit that is cured before eating.',
    color: '#65a30d',
    dishes: [
      { name: 'Tapenade', description: 'Blend with capers, anchovy and olive oil.' },
      { name: 'Salads', description: 'Kalamatas are key in a Greek salad.' },
      { name: 'Pasta', description: 'Puttanesca uses olives, capers, garlic and tomato.' },
    ],
    benefits: [
      'Mostly monounsaturated fat.',
      'Contains polyphenols and vitamin E.',
    ],
    risks: [
      'Cured olives are very salty: a few can be a lot of sodium.',
      'Pitted-looking olives can still hide a pit, so watch your teeth.',
    ],
  },
  {
    emoji: '🍊',
    name: 'Orange',
    type: 'Fruit',
    summary: 'Sweet-tart citrus with juicy segments and fragrant zest.',
    color: '#fb923c',
    dishes: [
      { name: 'Citrus salads', description: 'Segments with fennel and olives make a fresh side.' },
      { name: 'Juice', description: 'Fresh juice; eating the whole fruit keeps the fibre.' },
      { name: 'Baking', description: 'The zest flavours cakes and marmalade.' },
    ],
    benefits: [
      'One orange covers most of a day’s vitamin C.',
      'Provides fibre, folate and potassium.',
    ],
    risks: [
      'Juice has the sugar without the fibre of the whole fruit.',
      'Acidic, so it can trigger reflux in some people.',
    ],
  },
  {
    emoji: '🍑',
    name: 'Peach',
    type: 'Fruit',
    summary: 'Soft, fragrant stone fruit at its best in summer.',
    color: '#fb7185',
    dishes: [
      { name: 'Grilled', description: 'Halve and grill until caramelised; serve with ricotta.' },
      { name: 'Cobbler', description: 'Bake under a scone-like topping.' },
      { name: 'Salads', description: 'With burrata, basil and olive oil.' },
    ],
    benefits: [
      'Provides vitamin C, vitamin A and fibre.',
      'Low in calories for its sweetness.',
    ],
    risks: [
      'Linked to birch pollen allergy (oral allergy syndrome).',
      'Don’t crack or eat the pit.',
    ],
  },
  {
    emoji: '🍐',
    name: 'Pear',
    type: 'Fruit',
    summary: 'Juicy, delicate fruit that ripens from the inside out.',
    color: '#a3e635',
    dishes: [
      { name: 'Cheese plates', description: 'Pairs with blue cheese and walnuts.' },
      { name: 'Poached', description: 'Poach in red wine or spiced syrup for dessert.' },
      { name: 'Salads', description: 'Slice thin with rocket, parmesan and walnuts.' },
    ],
    benefits: [
      'One of the higher-fibre fruits, especially with the skin.',
      'Provides vitamin C and copper.',
    ],
    risks: [
      'High in sorbitol and fructose, which can cause bloating (a high-FODMAP fruit).',
      'Ripe when the neck gives to light pressure; past that it turns mealy.',
    ],
  },
  {
    emoji: '🍍',
    name: 'Pineapple',
    type: 'Fruit',
    summary: 'Sweet, acidic tropical fruit with a fibrous core.',
    color: '#f59e0b',
    dishes: [
      { name: 'Grilling', description: 'Grilled rings caramelise and soften the acidity.' },
      { name: 'Tacos', description: 'Tacos al pastor pair it with spiced pork.' },
      { name: 'Fried rice', description: 'Adds sweet bursts to Thai pineapple fried rice.' },
    ],
    benefits: [
      'Rich in vitamin C and manganese.',
      'Contains bromelain, an enzyme that breaks down protein.',
    ],
    risks: [
      'Bromelain can make the mouth tingle or sore.',
      'Raw pineapple stops gelatine from setting.',
    ],
  },
  {
    emoji: '🍎',
    name: 'Red apple',
    type: 'Fruit',
    summary: 'Crisp, sweet everyday apple, such as Pink Lady or Fuji.',
    color: '#ef4444',
    dishes: [
      { name: 'Snacks', description: 'Best raw, with the skin on.' },
      { name: 'Salads', description: 'Thin slices with walnuts and celery (a Waldorf).' },
      { name: 'Baking', description: 'Softer varieties suit crumbles and sauces.' },
    ],
    benefits: [
      'A good source of fibre, mostly in the skin.',
      'Filling for few calories.',
    ],
    risks: [
      'Often carries pesticide residue: wash well.',
      'The seeds contain amygdalin; don’t eat them in quantity.',
    ],
  },
  {
    emoji: '🍓',
    name: 'Strawberry',
    type: 'Fruit',
    summary: 'Fragrant, sweet-tart berry, best when red to the stem.',
    color: '#f43f5e',
    dishes: [
      { name: 'Parfaits', description: 'Layer with yoghurt and granola.' },
      { name: 'Shortcake', description: 'Macerate with a little sugar and serve with cream.' },
      { name: 'Salads', description: 'With spinach, balsamic and feta.' },
    ],
    benefits: [
      'Very rich in vitamin C: a cup covers a day’s needs.',
      'Provides folate, manganese and fibre for few calories.',
    ],
    risks: [
      'A common allergen, especially in children.',
      'Often carries pesticide residue: rinse before eating.',
    ],
  },
  {
    emoji: '🍅',
    name: 'Tomato',
    type: 'Fruit',
    summary: 'A botanical fruit cooked as a vegetable, savoury and acidic.',
    color: '#ef4444',
    dishes: [
      { name: 'Sauces', description: 'Simmered tomatoes build pasta sauces and curries.' },
      { name: 'Salads', description: 'Salt sliced tomatoes 10 minutes before serving.' },
      { name: 'Bruschetta', description: 'Diced with basil and garlic on toasted bread.' },
    ],
    benefits: [
      'The main dietary source of lycopene, better absorbed when cooked with oil.',
      'Provides vitamin C and potassium.',
    ],
    risks: [
      'Acidic, so it can trigger reflux.',
      'Store at room temperature: the fridge dulls the flavour.',
    ],
  },
  {
    emoji: '🍉',
    name: 'Watermelon',
    type: 'Fruit',
    summary: 'Crisp, very juicy fruit for hot days.',
    color: '#22c55e',
    dishes: [
      { name: 'Feta salad', description: 'With feta, mint and red onion.' },
      { name: 'Agua fresca', description: 'Blend with lime and water, then strain.' },
      { name: 'Grilled', description: 'A quick sear concentrates the sweetness.' },
    ],
    benefits: [
      'About 92% water: very hydrating.',
      'Provides lycopene and vitamin C.',
    ],
    risks: [
      'High-FODMAP: large servings can cause bloating.',
      'Wash the rind before cutting; refrigerate once cut.',
    ],
  },

  // Vegetables
  {
    emoji: '🫘',
    name: 'Beans',
    type: 'Vegetable',
    label: 'Legume',
    summary: 'Dried or tinned legumes such as kidney, black and cannellini.',
    color: '#92400e',
    dishes: [
      { name: 'Chilli', description: 'Kidney or black beans make chilli go further.' },
      { name: 'Stews', description: 'White beans with greens and garlic make a full meal.' },
      { name: 'Dips', description: 'Blend cannellini with lemon and olive oil.' },
    ],
    benefits: [
      'A good source of plant protein and fibre.',
      'Provide folate, iron and potassium.',
    ],
    risks: [
      'Raw or undercooked kidney beans are toxic: boil hard for 10 minutes.',
      'Can cause gas; rinsing tinned beans helps.',
    ],
  },
  {
    emoji: '🫑',
    name: 'Bell pepper',
    type: 'Vegetable',
    summary: 'Sweet, crunchy pepper (capsicum) with no heat.',
    color: '#22c55e',
    dishes: [
      { name: 'Fajitas', description: 'Sliced and charred with onion.' },
      { name: 'Stuffed', description: 'Fill with rice, mince or cheese and roast.' },
      { name: 'Raw', description: 'Strips with hummus for a crunchy snack.' },
    ],
    benefits: [
      'Red peppers have more vitamin C than an orange.',
      'Provide vitamin A and antioxidants.',
    ],
    risks: [
      'Green peppers are unripe and harder for some to digest.',
      'Often carry pesticide residue: wash well.',
    ],
  },
  {
    emoji: '🥦',
    name: 'Broccoli',
    type: 'Vegetable',
    summary: 'Green brassica with tender florets and an edible stalk.',
    color: '#22c55e',
    dishes: [
      { name: 'Roasted', description: 'High heat until the edges char.' },
      { name: 'Stir-fries', description: 'Blanch first, then toss with garlic and soy.' },
      { name: 'Steamed', description: '3–4 minutes keeps it bright and crisp.' },
    ],
    benefits: [
      'Rich in vitamin C, vitamin K and folate.',
      'Contains glucosinolates, compounds studied for their health effects.',
    ],
    risks: [
      'High in vitamin K: keep intake steady if you take warfarin.',
      'Can cause gas in large amounts.',
    ],
  },
  {
    emoji: '🥕',
    name: 'Carrot',
    type: 'Vegetable',
    summary: 'Sweet, crunchy root that gets sweeter when roasted.',
    color: '#f97316',
    dishes: [
      { name: 'Roasted', description: 'With honey and cumin until caramelised.' },
      { name: 'Slaw', description: 'Grated with lime and coriander.' },
      { name: 'Soup', description: 'Carrot and ginger soup is quick and cheap.' },
    ],
    benefits: [
      'Very rich in beta-carotene, which the body turns into vitamin A.',
      'Cooking with a little fat improves absorption.',
    ],
    risks: [
      'Eating a lot can turn skin orange (harmless carotenaemia).',
      'Linked to birch pollen allergy when raw.',
    ],
  },
  {
    emoji: '🌰',
    name: 'Chestnut',
    type: 'Vegetable',
    label: 'Nut',
    summary: 'Starchy, sweet nut that is cooked before eating.',
    color: '#8b4513',
    dishes: [
      { name: 'Roasted', description: 'Score the shell first so it doesn’t burst.' },
      { name: 'Stuffing', description: 'Chopped into stuffing for roast meat.' },
      { name: 'Soup', description: 'Puréed with stock and cream.' },
    ],
    benefits: [
      'Much lower in fat than other nuts.',
      'Provides fibre and vitamin C, unusual for a nut.',
    ],
    risks: [
      'Horse chestnuts (conkers) look similar and are poisonous.',
      'Raw chestnuts are hard to digest; cook them first.',
    ],
  },
  {
    emoji: '🌽',
    name: 'Corn',
    type: 'Vegetable',
    summary: 'Sweet kernels on the cob, eaten fresh, grilled or popped.',
    color: '#facc15',
    dishes: [
      { name: 'Grilled', description: 'Charred with butter, lime and chilli (elote-style).' },
      { name: 'Chowder', description: 'With potato and bacon.' },
      { name: 'Salads', description: 'Kernels with black beans, tomato and lime.' },
    ],
    benefits: [
      'Provides fibre and B vitamins.',
      'Yellow corn contains lutein and zeaxanthin.',
    ],
    risks: [
      'Starchy, so it raises blood sugar more than leafy vegetables.',
      'Sweetness fades fast after picking: cook it soon.',
    ],
  },
  {
    emoji: '🥒',
    name: 'Cucumber',
    type: 'Vegetable',
    summary: 'Cool, crisp and mostly water.',
    color: '#84cc16',
    dishes: [
      { name: 'Smashed salad', description: 'Smash, salt, then dress with sesame and vinegar.' },
      { name: 'Tzatziki', description: 'Grated into yoghurt with garlic and dill.' },
      { name: 'Pickles', description: 'Quick-pickle in vinegar, sugar and salt.' },
    ],
    benefits: [
      'About 95% water: hydrating and very low in calories.',
      'Provides vitamin K.',
    ],
    risks: [
      'Can be bitter near the stem end.',
      'Some people find the skin hard to digest.',
    ],
  },
  {
    emoji: '🍆',
    name: 'Eggplant',
    type: 'Vegetable',
    summary: 'Spongy vegetable (aubergine) that turns silky when cooked.',
    color: '#7c3aed',
    dishes: [
      { name: 'Baba ganoush', description: 'Char whole, then blend with tahini and lemon.' },
      { name: 'Parmigiana', description: 'Layered with tomato sauce and cheese.' },
      { name: 'Curries', description: 'Soaks up sauce in curries and stir-fries.' },
    ],
    benefits: [
      'Low in calories, with fibre.',
      'The skin contains nasunin, an antioxidant pigment.',
    ],
    risks: [
      'Absorbs a lot of oil: roast or grill to use less.',
      'Don’t eat it raw; cook it until fully soft.',
    ],
  },
  {
    emoji: '🧄',
    name: 'Garlic',
    type: 'Vegetable',
    summary: 'Pungent bulb that sweetens and mellows as it cooks.',
    color: '#f5f5dc',
    dishes: [
      { name: 'Roasted', description: 'Roast a whole head until soft and spreadable.' },
      { name: 'Sauces', description: 'Fry gently; burnt garlic turns bitter.' },
      { name: 'Marinades', description: 'Crushed raw garlic for meat and vegetables.' },
    ],
    benefits: [
      'Contains allicin, released when crushed or chopped.',
      'Adds big flavour, so you can use less salt.',
    ],
    risks: [
      'Large amounts can raise bleeding risk with blood thinners.',
      'Garlic in oil at room temperature can grow botulism: refrigerate it.',
    ],
  },
  {
    emoji: '🫚',
    name: 'Ginger',
    type: 'Vegetable',
    label: 'Root',
    summary: 'Warm, spicy root with a clean, fresh heat.',
    color: '#d6a761',
    dishes: [
      { name: 'Tea', description: 'Sliced fresh ginger steeped in hot water with lemon.' },
      { name: 'Stir-fries', description: 'With garlic and spring onion as a base.' },
      { name: 'Dressings', description: 'Grated into soy, sesame and rice vinegar.' },
    ],
    benefits: [
      'Well studied for easing nausea, including morning sickness.',
      'Contains gingerol, its main active compound.',
    ],
    risks: [
      'Large amounts can cause heartburn.',
      'Check with a doctor if you take blood thinners.',
    ],
  },
  {
    emoji: '🌶️',
    name: 'Hot pepper',
    type: 'Vegetable',
    summary: 'Chillies, from mild jalapeño to fierce habanero.',
    color: '#dc2626',
    dishes: [
      { name: 'Salsas', description: 'Fresh chilli with tomato, onion and lime.' },
      { name: 'Sauces', description: 'Ferment or blend into hot sauce.' },
      { name: 'Stir-fries', description: 'Fry briefly in oil to spread the heat.' },
    ],
    benefits: [
      'Very rich in vitamin C.',
      'Contains capsaicin, the source of the heat.',
    ],
    risks: [
      'Wash your hands after cutting; keep it away from your eyes.',
      'Can trigger reflux and stomach pain.',
    ],
  },
  {
    emoji: '🥬',
    name: 'Leafy greens',
    type: 'Vegetable',
    summary: 'Spinach, kale, bok choy and lettuce: tender and quick to cook.',
    color: '#16a34a',
    dishes: [
      { name: 'Salads', description: 'Dress just before serving so they stay crisp.' },
      { name: 'Sautés', description: 'Wilt with garlic and olive oil in a minute or two.' },
      { name: 'Soups', description: 'Stir in at the end to keep the colour.' },
    ],
    benefits: [
      'Rich in vitamin K, folate and vitamin A.',
      'Very low in calories for the volume.',
    ],
    risks: [
      'High in vitamin K: keep intake steady if you take warfarin.',
      'Spinach is high in oxalate, a concern for some kidney stones.',
    ],
  },
  {
    emoji: '🍄',
    name: 'Mushroom',
    type: 'Vegetable',
    label: 'Fungus',
    summary: 'Earthy, savoury fungus rich in umami.',
    color: '#a8a29e',
    dishes: [
      { name: 'Sautés', description: 'Hot pan, don’t crowd it, salt at the end.' },
      { name: 'Risotto', description: 'Dried porcini add a deep flavour.' },
      { name: 'Soups', description: 'Blended into a creamy mushroom soup.' },
    ],
    benefits: [
      'Provide B vitamins, selenium and potassium.',
      'Mushrooms left in sunlight make vitamin D.',
    ],
    risks: [
      'Never eat wild mushrooms unless an expert has identified them.',
      'Store in a paper bag; plastic makes them slimy.',
    ],
  },
  {
    emoji: '🧅',
    name: 'Onion',
    type: 'Vegetable',
    summary: 'Pungent bulb that starts almost every savoury dish.',
    color: '#d2a26a',
    dishes: [
      { name: 'Caramelised', description: '30–40 minutes low and slow turns it sweet and jammy.' },
      { name: 'Soups', description: 'French onion soup is mostly onion.' },
      { name: 'Pickled', description: 'Red onion in vinegar and sugar for 20 minutes.' },
    ],
    benefits: [
      'Contains quercetin and prebiotic fibre.',
      'Adds flavour cheaply to nearly any dish.',
    ],
    risks: [
      'High-FODMAP: can cause bloating, especially for people with IBS.',
      'Toxic to dogs and cats.',
    ],
  },
  {
    emoji: '🫛',
    name: 'Pea pod',
    type: 'Vegetable',
    summary: 'Sweet green peas, and snow or snap peas eaten pod and all.',
    color: '#65a30d',
    dishes: [
      { name: 'Pasta', description: 'Peas, mint, lemon and parmesan.' },
      { name: 'Risotto', description: 'Stir frozen peas in at the end.' },
      { name: 'Stir-fries', description: 'Snow peas need only a minute in the wok.' },
    ],
    benefits: [
      'Unusually high in protein and fibre for a vegetable.',
      'Provide vitamin C, vitamin K and folate.',
    ],
    risks: [
      'Can cause gas in large amounts.',
      'Peas lose sweetness quickly: frozen are often sweeter than old fresh ones.',
    ],
  },
  {
    emoji: '🥜',
    name: 'Peanut',
    type: 'Vegetable',
    label: 'Legume',
    summary: 'A legume, not a true nut, eaten roasted or as butter.',
    color: '#b7791f',
    dishes: [
      { name: 'Satay', description: 'Peanut sauce with chicken skewers.' },
      { name: 'Noodles', description: 'Crushed peanuts on pad thai or cold noodles.' },
      { name: 'Snacks', description: 'Roasted, or peanut butter on apple slices.' },
    ],
    benefits: [
      'A good source of protein, fibre and healthy fats.',
      'Provide niacin, vitamin E and magnesium.',
    ],
    risks: [
      'One of the most common severe food allergies.',
      'Whole peanuts are a choking risk for children under five.',
    ],
  },
  {
    emoji: '🥔',
    name: 'Potato',
    type: 'Vegetable',
    summary: 'Starchy tuber: waxy ones hold shape, floury ones go fluffy.',
    color: '#d6a761',
    dishes: [
      { name: 'Mash', description: 'Floury potatoes like russet make the smoothest mash.' },
      { name: 'Roasted', description: 'Parboil, rough up, then roast in hot oil.' },
      { name: 'Salads', description: 'Waxy potatoes keep their shape.' },
    ],
    benefits: [
      'A good source of potassium and vitamin C, mostly near the skin.',
      'Cooked and cooled potatoes contain more resistant starch.',
    ],
    risks: [
      'Green patches and sprouts contain solanine: cut them off.',
      'Raises blood sugar quickly, especially when mashed.',
    ],
  },
];

export const toSlug = (name: string) => name.toLowerCase().replace(/\s+/g, '-');

export const produce: Produce[] = entries.map((entry) => {
  const extra = details[entry.name];
  if (!extra) throw new Error(`Missing details for ${entry.name}`);
  return { ...entry, ...extra, slug: toSlug(entry.name) };
});

/** Everything a search should look through, lower-cased. */
export const searchText = (item: Produce) =>
  [
    item.name,
    item.label ?? item.type,
    item.summary,
    item.nutrient.name,
    item.pick,
    item.store,
    ...item.dishes.flatMap((dish) => [dish.name, dish.description]),
    ...item.benefits,
    ...item.risks,
  ]
    .join(' ')
    .toLowerCase();

export const findBySlug = (slug: string) => produce.find((item) => item.slug === slug);
