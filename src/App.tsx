import { useState, type CSSProperties } from 'react';

type Fruit = {
  emoji: string;
  name: string;
  summary: string;
  color: string;
  bestFor: string;
  type: 'Fruit' | 'Vegetable';
  benefits: string[];
  risks: string[];
};

type DishIdea = {
  name: string;
  description: string;
};

const produce: Fruit[] = [
  makeItem('🥑', 'Avocado', 'Creamy fruit with a mild buttery profile.', '#16a34a', 'toast, guacamole, bowls', 'Fruit'),
  makeItem('🍌', 'Banana', 'Soft fruit with creamy sweetness and quick energy.', '#facc15', 'smoothies, oats, banana bread', 'Fruit'),
  makeItem('🫐', 'Blueberries', 'Small berries with deep color and gentle sweetness.', '#3b82f6', 'muffins, yogurt, pancakes', 'Fruit'),
  makeItem('🍒', 'Cherries', 'Sweet-tart stone fruit with deep red flavor.', '#dc2626', 'pies, compotes, spritzes', 'Fruit'),
  makeItem('🥥', 'Coconut', 'Creamy tropical fruit with rich aroma.', '#d6d3d1', 'curries, desserts, smoothies', 'Fruit'),
  makeItem('🍇', 'Grapes', 'Small clustered fruit with juicy sweetness.', '#8b5cf6', 'snacks, cheese boards, frozen bites', 'Fruit'),
  makeItem('🍏', 'Green apple', 'Tart, crisp apple with a bright green bite.', '#84cc16', 'slaws, snacks, pies', 'Fruit'),
  makeItem('🥝', 'Kiwi fruit', 'Tangy green fruit with tiny seeds and vivid color.', '#84cc16', 'smoothies, pavlova, salsa', 'Fruit'),
  makeItem('🍋', 'Lemon', 'Sharp citrus that adds brightness and acidity.', '#fde047', 'lemonade, seafood, pasta', 'Fruit'),
  makeItem('🍋‍🟩', 'Lime', 'Green citrus with punchy acidity and aromatic zest.', '#84cc16', 'mocktails, tacos, dressings', 'Fruit'),
  makeItem('🥭', 'Mango', 'Lush tropical fruit with silky sweetness.', '#f97316', 'lassi, salsa, sticky rice', 'Fruit'),
  makeItem('🍈', 'Melon', 'Mellow, cooling fruit with soft sweetness.', '#bef264', 'breakfast plates, fruit salads, chilled snacks', 'Fruit'),
  makeItem('🫒', 'Olive', 'Briny fruit with rich savory depth.', '#65a30d', 'tapenade, salads, mezze', 'Fruit'),
  makeItem('🍊', 'Orange', 'Bright citrus with sweet-tart juice and fragrant zest.', '#fb923c', 'juice, snacks, citrus salads', 'Fruit'),
  makeItem('🍑', 'Peach', 'Soft stone fruit with floral sweetness.', '#fb7185', 'cobblers, iced tea, grilling', 'Fruit'),
  makeItem('🍐', 'Pear', 'Juicy, delicate fruit with a soft aromatic finish.', '#a3e635', 'cheese plates, poaching, salads', 'Fruit'),
  makeItem('🍍', 'Pineapple', 'Tropical fruit with sweet acidity and aroma.', '#f59e0b', 'grilling, tacos, tropical drinks', 'Fruit'),
  makeItem('🍎', 'Red apple', 'Crisp, familiar fruit for everyday snacking.', '#ef4444', 'snacks, salads, baking', 'Fruit'),
  makeItem('🍓', 'Strawberry', 'Fragrant berry with sweet-tart freshness.', '#f43f5e', 'parfaits, cakes, lemonade', 'Fruit'),
  makeItem('🍅', 'Tomato', 'Juicy botanical fruit with savory acidity.', '#ef4444', 'salads, sauces, toast', 'Fruit'),
  makeItem('🍉', 'Watermelon', 'Hydrating fruit with crisp texture and light sweetness.', '#22c55e', 'picnics, agua fresca, feta salad', 'Fruit'),
  makeItem('🫘', 'Beans', 'Hearty legumes with protein, fiber, and comfort.', '#92400e', 'stews, salads, dips', 'Vegetable'),
  makeItem('🫑', 'Bell pepper', 'Crunchy pepper with bright sweetness and color.', '#22c55e', 'fajitas, salads, stuffing', 'Vegetable'),
  makeItem('🥦', 'Broccoli', 'Green crucifer with earthy flavor and sturdy texture.', '#22c55e', 'steaming, stir-fries, roasting', 'Vegetable'),
  makeItem('🥕', 'Carrot', 'Sweet root vegetable with crunch and color.', '#f97316', 'roasting, slaw, soups', 'Vegetable'),
  makeItem('🌰', 'Chestnut', 'Mild, sweet nut with a soft roasted bite.', '#8b4513', 'roasting, stuffing, purées', 'Vegetable'),
  makeItem('🌽', 'Corn', 'Sweet kernels that work fresh, grilled, or simmered.', '#facc15', 'grilling, chowder, salads', 'Vegetable'),
  makeItem('🥒', 'Cucumber', 'Cool, crisp vegetable with a hydrating bite.', '#84cc16', 'salads, pickles, infused water', 'Vegetable'),
  makeItem('🍆', 'Eggplant', 'Glossy vegetable with silky texture when cooked.', '#7c3aed', 'roasting, grilling, stews', 'Vegetable'),
  makeItem('🧄', 'Garlic', 'Pungent aromatic that adds savory depth.', '#f5f5dc', 'roasting, sauces, marinades', 'Vegetable'),
  makeItem('🫚', 'Ginger', 'Warm, spicy rhizome with clean aromatic heat.', '#d6a761', 'tea, stir-fries, dressings', 'Vegetable'),
  makeItem('🌶️', 'Hot pepper', 'Spicy pepper that brings heat and brightness.', '#dc2626', 'salsas, sauces, stir-fries', 'Vegetable'),
  makeItem('🥬', 'Leafy greens', 'Tender greens for freshness, volume, and minerals.', '#16a34a', 'salads, wraps, sautés', 'Vegetable'),
  makeItem('🍄', 'Mushroom', 'Earthy, umami-rich ingredient for savory depth.', '#a8a29e', 'sautés, soups, risotto', 'Vegetable'),
  makeItem('🧅', 'Onion', 'Aromatic bulb that builds a savory base.', '#d2a26a', 'soups, sauces, caramelizing', 'Vegetable'),
  makeItem('🫛', 'Pea pod', 'Sweet green pods with a tender snap.', '#65a30d', 'pastas, risotto, sides', 'Vegetable'),
  makeItem('🥜', 'Peanut', 'Nutty legume with dense crunch and richness.', '#b7791f', 'snacks, sauces, toppings', 'Vegetable'),
  makeItem('🥔', 'Potato', 'Comforting starchy vegetable with broad cooking range.', '#d6a761', 'mashing, roasting, gratin', 'Vegetable'),
];

// Darker hover/search text color for light-colored produce whose own color
// is barely visible on the white hover background.
const hoverInk: Record<string, string> = {
  Mushroom: '#dc2626', // red
  Coconut: '#8b5e34', // brown
  Garlic: '#7c3aed', // purple
};

function makeItem(
  emoji: string,
  name: string,
  summary: string,
  color: string,
  bestFor: string,
  type: Fruit['type'],
): Fruit {
  return {
    emoji,
    name,
    summary,
    color,
    bestFor,
    type,
    benefits:
      type === 'Fruit'
        ? ['Adds fiber, color, and natural sweetness.', 'Useful for fresh snacks and simple meals.']
        : ['Adds texture, minerals, and savory depth.', 'Helps build balanced meals with plants.'],
    risks:
      type === 'Fruit'
        ? ['Natural sugars and acidity may need moderation for some people.', 'Allergies or sensitivities are possible.']
        : ['Some people may notice bloating or sensitivity.', 'Preparation matters for texture, digestibility, and safety.'],
  };
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFruitName, setSelectedFruitName] = useState('Red apple');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const selectedFruit = produce.find((fruit) => fruit.name === selectedFruitName) ?? produce[0];
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const dishIdeas = getDishIdeas(selectedFruit);
  const getMotion = (index: number, columns: number) => ({
    delay: `${(index % columns) * 82 + Math.floor(index / columns) * 18}ms`,
    rotate: '-54deg',
    lift: '30px',
  });
  const activeColumns = 10;

  return (
    <main
      className="fruit-board"
      style={
        {
          '--active-color': selectedFruit.color,
        } as CSSProperties
      }
    >
      <section className="tile-grid" aria-label="F and V produce items">
        {produce.map((fruit, index) => {
          const isMatch = normalizedQuery
            ? fruit.name.toLowerCase().includes(normalizedQuery)
            : false;
          const motion = getMotion(index, activeColumns);

          return (
            <button
              key={fruit.name}
              className={`fruit-tile ${fruit.type === 'Fruit' ? 'is-fruit' : 'is-vegetable'} ${selectedFruit.name === fruit.name ? 'is-selected' : ''} ${isMatch ? 'is-match' : ''}`}
              type="button"
              aria-label={fruit.name}
              onClick={() => {
                setSelectedFruitName(fruit.name);
                setIsPanelOpen(true);
              }}
              style={
                {
                  '--fruit-color': fruit.color,
                  '--ink-color': hoverInk[fruit.name],
                  '--turn-delay': motion.delay,
                  '--turn-rotate': motion.rotate,
                  '--turn-lift': motion.lift,
                } as CSSProperties
              }
            >
              <span className="tile-emoji" aria-hidden="true">
                {fruit.emoji}
              </span>
              <span className="tile-name">{fruit.name}</span>
            </button>
          );
        })}

        <a className="brand-tile" href="/" aria-label="fruitea home">
          <span>fruitea</span>
          <small>Fruit and Veggies Index</small>
        </a>
      </section>

      <aside className={`view-dock ${isSearchOpen ? 'is-search-open' : ''}`}>
        {isSearchOpen && (
          <form className="dock-search" role="search" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="produce-search">Search produce</label>
            <input
              id="produce-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search"
              autoFocus
            />
          </form>
        )}

        <div className="view-toggle" role="group" aria-label="Controls">
          <button
            className={`icon-button search-button ${isSearchOpen ? 'is-active' : ''}`}
            type="button"
            aria-label={isSearchOpen ? 'Hide search' : 'Show search'}
            aria-pressed={isSearchOpen}
            onClick={() => setIsSearchOpen((isOpen) => !isOpen)}
          >
            <span aria-hidden="true">⌕</span>
          </button>
        </div>
      </aside>

      <div
        className={`sheet-backdrop ${isPanelOpen ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setIsPanelOpen(false)}
      />

      <aside className={`detail-sheet ${isPanelOpen ? 'is-open' : ''}`} aria-hidden={!isPanelOpen}>
        <button className="sheet-close" type="button" onClick={() => setIsPanelOpen(false)}>
          Close
        </button>
        <div className="sheet-hero">
          <span aria-hidden="true">{selectedFruit.emoji}</span>
          <div>
            <small>{selectedFruit.type}</small>
            <h2>{selectedFruit.name}</h2>
          </div>
        </div>
        <p className="sheet-summary">{selectedFruit.summary}</p>

        <div className="sheet-grid">
          <BestForCard dishes={dishIdeas} />
          <div className="comparison-grid">
            <InfoCard icon="+" title="Benefits" items={selectedFruit.benefits} />
            <InfoCard icon="−" title="Risks" items={selectedFruit.risks} />
          </div>
        </div>
      </aside>
    </main>
  );
}

function getDishIdeas(fruit: Fruit): DishIdea[] {
  const fruitDescriptions = [
    'Fresh, colorful, and easy to enjoy without much prep.',
    'Adds a bright note that balances richer flavors.',
    'A quick way to bring sweetness and freshness to the plate.',
  ];
  const vegetableDescriptions = [
    'A simple fit when you want texture and savory depth.',
    'Rounds out the dish with body, color, and comfort.',
    'Works well when you want a fuller plant-forward plate.',
  ];
  const descriptions = fruit.type === 'Fruit' ? fruitDescriptions : vegetableDescriptions;

  return fruit.bestFor.split(',').map((dish, index) => ({
    name: dish.trim(),
    description: descriptions[index] ?? descriptions[descriptions.length - 1],
  }));
}

function BestForCard({ dishes }: { dishes: DishIdea[] }) {
  return (
    <section className="info-card best-for-card">
      <h3>
        <span aria-hidden="true">★</span>
        Best for
      </h3>
      <div className="dish-list">
        {dishes.map((dish) => (
          <article key={dish.name} className="dish-item">
            <strong>
              <span className="bullet" aria-hidden="true">•</span>
              {dish.name}
            </strong>
            <p>{dish.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function InfoCard({ icon, title, items }: { icon: string; title: string; items: string[] }) {
  return (
    <section className="info-card">
      <h3>
        <span aria-hidden="true">{icon}</span>
        {title}
      </h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span className="bullet" aria-hidden="true">•</span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
