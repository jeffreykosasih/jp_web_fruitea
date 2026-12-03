import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { isInSeason, seasonLabel, type Tag } from './details';
import { findBySlug, produce, searchText, type Produce } from './produce';

// Darker hover/search text color for light-colored produce whose own color
// is barely visible on the white hover background.
const hoverInk: Record<string, string> = {
  Mushroom: '#dc2626', // red
  Coconut: '#8b5e34', // brown
  Garlic: '#7c3aed', // purple
};

type Kind = 'all' | 'fruit' | 'veg';
type Extra = 'season' | Tag;

const KINDS: { id: Kind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fruit', label: 'Fruit' },
  { id: 'veg', label: 'Veg' },
];

const EXTRAS: { id: Extra; label: string; hint: string; group: string }[] = [
  { id: 'season', label: 'In season', hint: 'Australia, this month', group: 'When' },
  { id: 'vitamin-c', label: 'Vitamin C', hint: '25 mg+ per 100 g', group: 'Rich in' },
  { id: 'vitamin-k', label: 'Vitamin K', hint: '15 µg+ per 100 g', group: 'Rich in' },
  { id: 'potassium', label: 'Potassium', hint: '300 mg+ per 100 g', group: 'Rich in' },
  { id: 'fibre', label: 'Fibre', hint: '3 g+ per 100 g', group: 'Rich in' },
  { id: 'protein', label: 'Protein', hint: 'Legumes and nuts', group: 'Rich in' },
];

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const SITE_TITLE = 'Fruit and Veggies Index - Fruitea';
const SITE_DESCRIPTION =
  'Fruitea: what 38 fruits and vegetables do for you, what to watch out for, and what to cook with them.';
const SEARCH_INDEX = new Map(produce.map((item) => [item.slug, searchText(item)]));

const slugFromPath = () => decodeURIComponent(window.location.pathname.replace(/^\/+|\/+$/g, ''));

function setMeta(title: string, description: string) {
  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', description);
}

function matchesExtra(item: Produce, extra: Extra) {
  if (extra === 'season') return item.season.length < 12 && isInSeason(item.season);
  return item.tags.includes(extra);
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Runs a state change inside a View Transition so the tile's emoji can fly
 * into the item page and back. Browsers without the API just run the update.
 */
function morph(update: () => void, tileEmoji: HTMLElement | null, direction: 'open' | 'close') {
  const name = 'produce-emoji';
  if (!document.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }
  // Opening: the tile holds the name in the old snapshot, the hero in the new one.
  // Closing: the other way round. Only one element may hold it at a time.
  if (tileEmoji && direction === 'open') tileEmoji.style.viewTransitionName = name;
  const transition = document.startViewTransition(() => {
    if (tileEmoji) tileEmoji.style.viewTransitionName = direction === 'close' ? name : '';
    flushSync(update);
  });
  transition.finished.finally(() => {
    if (tileEmoji) tileEmoji.style.viewTransitionName = '';
  });
}

/** "93 mg (red)" → { value: "93 mg", note: "red" } */
function splitAmount(amount: string) {
  const [value, note] = amount.split(' (');
  return { value, note: note?.replace(')', '') };
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [kind, setKind] = useState<Kind>('all');
  const [extras, setExtras] = useState<Extra[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const initialItem = findBySlug(slugFromPath());
  const [selectedSlug, setSelectedSlug] = useState(initialItem?.slug ?? 'red-apple');
  const [isPageOpen, setIsPageOpen] = useState(Boolean(initialItem));
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  // 'open' when arriving from the grid (the emoji morphs), 'swap' for previous/next (it pops).
  const [entry, setEntry] = useState<'open' | 'swap'>('open');
  const selected = findBySlug(selectedSlug) ?? produce[0];
  const pageRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lastTileRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLElement>(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const query = searchQuery.trim().toLowerCase();
  const isNarrowed = kind !== 'all' || extras.length > 0 || query !== '';
  const matchingItems = produce.filter(
    (item) =>
      (kind === 'all' || (kind === 'fruit' ? item.type === 'Fruit' : item.type === 'Vegetable')) &&
      extras.every((extra) => matchesExtra(item, extra)) &&
      (!query || SEARCH_INDEX.get(item.slug)!.includes(query)),
  );
  const matches = new Set(matchingItems.map((item) => item.slug));

  // Previous/next walk through the filtered results when the item is one of them.
  const browseList = matches.has(selected.slug) ? matchingItems : produce;
  const browseIndex = browseList.findIndex((item) => item.slug === selected.slug);
  const hasNeighbours = browseList.length > 1;
  const prevItem = browseList[(browseIndex - 1 + browseList.length) % browseList.length];
  const nextItem = browseList[(browseIndex + 1) % browseList.length];
  const nutrient = splitAmount(selected.nutrient.amount);

  const toggleExtra = (extra: Extra) =>
    setExtras((current) => (current.includes(extra) ? current.filter((id) => id !== extra) : [...current, extra]));

  const clearFilters = () => {
    setKind('all');
    setExtras([]);
    setSearchQuery('');
  };

  const tileEmoji = (tile: HTMLElement | null) => tile?.querySelector<HTMLElement>('.tile-emoji') ?? null;

  const openItem = (item: Produce, tile: HTMLButtonElement) => {
    lastTileRef.current = tile;
    // The tile carries the shared name in the old snapshot; in the new one the hero emoji does.
    morph(
      () => {
        setEntry('open');
        setSelectedSlug(item.slug);
        setIsPageOpen(true);
      },
      tileEmoji(tile),
      'open',
    );
    if (slugFromPath() !== item.slug) {
      window.history.pushState({ slug: item.slug, fromGrid: true }, '', `/${item.slug}`);
    }
  };

  // Moving between items swaps the address in place, so Back still returns to the grid.
  const goToItem = useCallback((item: Produce) => {
    setEntry('swap');
    setSelectedSlug(item.slug);
    lastTileRef.current = document.querySelector<HTMLButtonElement>(`.fruit-tile[data-slug="${item.slug}"]`);
    window.history.replaceState({ ...window.history.state, slug: item.slug }, '', `/${item.slug}`);
  }, []);

  const closePage = useCallback(() => {
    const tile = lastTileRef.current;
    const isTileVisible = tile && tile.getClientRects().length > 0;
    // Hero emoji flies back into its tile (if that tile is on screen).
    morph(() => setIsPageOpen(false), isTileVisible ? tileEmoji(tile) : null, 'close');
    if (window.history.state?.fromGrid) {
      // Opened from the grid: step back so Back doesn't reopen it.
      window.history.back();
    } else if (slugFromPath() !== '') {
      // Landed straight on /item: swap the address for the index.
      window.history.replaceState({}, '', '/');
    }
  }, []);

  // Keep the page in step with the address bar (back/forward buttons).
  useEffect(() => {
    const onPopState = () => {
      const item = findBySlug(slugFromPath());
      if (item) setSelectedSlug(item.slug);
      setIsPageOpen(Boolean(item));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // An unknown path such as /not-a-fruit falls back to the index.
  useEffect(() => {
    if (slugFromPath() !== '' && !initialItem) window.history.replaceState({}, '', '/');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isPageOpen) {
      setMeta(`${selected.name}: benefits, risks and what to cook - Fruitea`, selected.summary);
      pageRef.current?.scrollTo({ top: 0 });
      titleRef.current?.focus({ preventScroll: true });
    } else {
      setMeta(SITE_TITLE, SITE_DESCRIPTION);
      // Runs after the grid stops being inert, so focus can land on the tile.
      lastTileRef.current?.focus({ preventScroll: true });
    }
  }, [isPageOpen, selected]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest('input, textarea')) return;
      if (event.key === 'Escape') {
        if (isMenuOpen) setIsMenuOpen(false);
        else if (isPickerOpen) setIsPickerOpen(false);
        else if (isPageOpen) closePage();
      } else if (isPageOpen && !isPickerOpen && hasNeighbours && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        goToItem(event.key === 'ArrowLeft' ? prevItem : nextItem);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPageOpen, isMenuOpen, isPickerOpen, closePage, goToItem, hasNeighbours, prevItem, nextItem]);

  // Close the filter menu on a click outside it.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isPickerOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!pickerRef.current?.contains(event.target as Node)) setIsPickerOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isPickerOpen]);

  useEffect(() => {
    if (!isPageOpen) setIsPickerOpen(false);
  }, [isPageOpen]);

  const getMotion = (index: number, columns: number) => ({
    delay: `${(index % columns) * 82 + Math.floor(index / columns) * 18}ms`,
    rotate: '-54deg',
    lift: '30px',
  });
  const activeColumns = 10;
  const currentMonth = new Date().getMonth() + 1;
  const extraGroups = [...new Set(EXTRAS.map((extra) => extra.group))];
  const inSeasonNow = selected.season.length < 12 && isInSeason(selected.season);

  return (
    <main
      className="fruit-board"
      style={
        {
          '--active-color': selected.color,
        } as CSSProperties
      }
    >
      <h1 className="visually-hidden">Fruitea: Fruit and Veggies Index</h1>

      <div className="index-view" inert={isPageOpen}>
        <header className="top-bar">
          <a className="top-brand" href="/">
            <img src="/favicon.svg" alt="" width="28" height="28" />
            fruitea
          </a>
          <div className="filter-bar" ref={menuRef}>
            <div className="segmented" role="group" aria-label="Show">
              {KINDS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`chip ${kind === option.id ? 'is-active' : ''}`}
                  aria-pressed={kind === option.id}
                  onClick={() => setKind(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`chip more-button ${extras.length ? 'has-active' : ''} ${isMenuOpen ? 'is-open' : ''}`}
              aria-label={`More filters${extras.length ? `, ${extras.length} on` : ''}`}
              aria-expanded={isMenuOpen}
              aria-controls="filter-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">⋯</span>
              {extras.length > 0 && (
                <span className="more-count" aria-hidden="true">
                  {extras.length}
                </span>
              )}
            </button>

            {isMenuOpen && (
              <div className="filter-menu" id="filter-menu" role="group" aria-label="More filters">
                {extraGroups.map((group) => (
                  <div key={group} className="menu-group">
                    <p className="menu-heading">{group}</p>
                    {EXTRAS.filter((extra) => extra.group === group).map((extra) => {
                      const isOn = extras.includes(extra.id);
                      return (
                        <button
                          key={extra.id}
                          type="button"
                          className={`menu-item ${isOn ? 'is-on' : ''}`}
                          aria-pressed={isOn}
                          onClick={() => toggleExtra(extra.id)}
                        >
                          <span className="menu-check" aria-hidden="true">
                            {isOn ? '✓' : ''}
                          </span>
                          <span className="menu-label">
                            {extra.label}
                            <small>{extra.hint}</small>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
                {extras.length > 0 && (
                  <button type="button" className="menu-clear" onClick={() => setExtras([])}>
                    Clear these filters
                  </button>
                )}
              </div>
            )}
          </div>
        </header>

        <section className="tile-grid" aria-label="Fruits and vegetables">
          {produce.map((fruit, index) => {
            const isMatch = matches.has(fruit.slug);
            const motion = getMotion(index, activeColumns);

            return (
              <button
                key={fruit.slug}
                data-slug={fruit.slug}
                className={[
                  'fruit-tile',
                  fruit.type === 'Fruit' ? 'is-fruit' : 'is-vegetable',
                  selected.slug === fruit.slug ? 'is-selected' : '',
                  query && isMatch ? 'is-match' : '',
                  isNarrowed && !isMatch ? 'is-dimmed' : '',
                ].join(' ')}
                type="button"
                aria-label={fruit.name}
                onClick={(event) => openItem(fruit, event.currentTarget)}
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
            <img className="brand-mark" src="/favicon.svg" alt="" width="44" height="44" />
            <span>fruitea</span>
            <small>Fruit and Veggies Index</small>
          </a>
        </section>

        <aside className={`view-dock ${isSearchOpen ? 'is-search-open' : ''}`}>
          <p className={`result-note ${isNarrowed ? 'is-visible' : ''}`} role="status">
            {isNarrowed && (
              <>
                {matches.size === 0
                  ? `Nothing matches${query ? ` “${searchQuery.trim()}”` : ' these filters'}.`
                  : `${matches.size} of ${produce.length}`}{' '}
                <button type="button" onClick={clearFilters}>
                  Clear
                </button>
              </>
            )}
          </p>

          {isSearchOpen && (
            <form className="dock-search" role="search" onSubmit={(event) => event.preventDefault()}>
              <label htmlFor="produce-search">Search produce, nutrients or dishes</label>
              <input
                id="produce-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Vitamin C, salsa…"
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
      </div>

      <article
        ref={pageRef}
        className={`item-page ${isPageOpen ? 'is-open' : ''}`}
        aria-labelledby="item-title"
        aria-hidden={!isPageOpen}
        inert={!isPageOpen}
        style={{ '--fruit-color': selected.color } as CSSProperties}
      >
        <div className="item-layout">
          <header className="item-hero">
            <div className="hero-top">
              <button className="back-link" type="button" onClick={closePage}>
                <span aria-hidden="true">←</span> All produce
              </button>

              <nav className="item-pager" aria-label="More produce" ref={pickerRef}>
                {hasNeighbours && (
                  <button type="button" onClick={() => goToItem(prevItem)} aria-label={`Previous: ${prevItem.name}`}>
                    <span className="pager-arrow" aria-hidden="true">‹</span>
                    <span className="pager-emoji" aria-hidden="true">{prevItem.emoji}</span>
                  </button>
                )}
                <button
                  type="button"
                  className={`pager-browse ${isPickerOpen ? 'is-open' : ''}`}
                  aria-expanded={isPickerOpen}
                  aria-controls="produce-picker"
                  aria-label={`Browse all produce (${browseIndex + 1} of ${browseList.length})`}
                  onClick={() => setIsPickerOpen((open) => !open)}
                >
                  <span className="browse-icon" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span aria-hidden="true">
                    {browseIndex + 1}/{browseList.length}
                  </span>
                </button>
                {hasNeighbours && (
                  <button type="button" onClick={() => goToItem(nextItem)} aria-label={`Next: ${nextItem.name}`}>
                    <span className="pager-emoji" aria-hidden="true">{nextItem.emoji}</span>
                    <span className="pager-arrow" aria-hidden="true">›</span>
                  </button>
                )}

                {isPickerOpen && (
                  <div className="produce-picker" id="produce-picker" role="group" aria-label="All produce">
                    {(['Fruit', 'Vegetable'] as const).map((type) => (
                      <div key={type} className="picker-group">
                        <p className="picker-heading">{type === 'Fruit' ? 'Fruit' : 'Vegetables'}</p>
                        <div className="picker-grid">
                          {produce
                            .filter((item) => item.type === type)
                            .map((item) => (
                              <button
                                key={item.slug}
                                type="button"
                                className={`picker-item ${item.slug === selected.slug ? 'is-current' : ''} ${
                                  isNarrowed && !matches.has(item.slug) ? 'is-outside' : ''
                                }`}
                                aria-current={item.slug === selected.slug ? 'page' : undefined}
                                style={{ '--fruit-color': item.color } as CSSProperties}
                                onClick={() => {
                                  setIsPickerOpen(false);
                                  if (item.slug !== selected.slug) goToItem(item);
                                }}
                              >
                                <span aria-hidden="true">{item.emoji}</span>
                                {item.name}
                              </button>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </nav>
            </div>

            <div className={`hero-body is-${entry}`} key={selected.slug}>
              <span
                className="hero-emoji"
                aria-hidden="true"
                style={{ viewTransitionName: isPageOpen ? 'produce-emoji' : undefined }}
              >
                {selected.emoji}
              </span>
              <p className="hero-label">{selected.label ?? selected.type}</p>
              <h2 id="item-title" ref={titleRef} tabIndex={-1}>
                {selected.name}
              </h2>
              <p className="hero-summary">{selected.summary}</p>
            </div>

            <div className="season-block" key={`season-${selected.slug}`}>
              <p className="season-heading">
                <span>In season</span>
                <strong>{seasonLabel(selected.season)}</strong>
                {inSeasonNow && <em>Now</em>}
              </p>
              <ol className="season-strip" aria-hidden="true">
                {MONTH_SHORT.map((label, index) => {
                  const month = index + 1;
                  const isOn = selected.season.includes(month);
                  return (
                    <li
                      key={month}
                      className={`${isOn ? 'is-on' : ''} ${month === currentMonth ? 'is-now' : ''}`}
                      style={{ '--m': index } as CSSProperties}
                      title={`${MONTH_NAMES[index]}${isOn ? ': in season' : ''}`}
                    >
                      <span className="month-bar" />
                      <span className="month-label">{label}</span>
                    </li>
                  );
                })}
              </ol>
              <p className="season-key" aria-hidden="true">
                <span className="key-on" /> In season
                <span className="key-now" /> This month
              </p>
            </div>
          </header>

          <div className="item-content" key={`content-${selected.slug}`}>
            <section className="stat-card rise" style={{ '--i': 0 } as CSSProperties} aria-label="Standout nutrient">
              <p className="stat-label">Rich in</p>
              <p className="stat-value">
                {nutrient.value} <span>{selected.nutrient.name}</span>
              </p>
              <p className="stat-note">per 100 g{nutrient.note ? `, ${nutrient.note}` : ', raw'}</p>
            </section>

            <section id="cook" className="content-section rise" style={{ '--i': 1 } as CSSProperties}>
              <h3>Cook it</h3>
              <ol className="dish-cards">
                {selected.dishes.map((dish, index) => (
                  <li key={dish.name}>
                    <span className="dish-number" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <strong>{dish.name}</strong>
                    <p>{dish.description}</p>
                  </li>
                ))}
              </ol>
            </section>

            <div className="pros-cons rise" style={{ '--i': 2 } as CSSProperties}>
              <section id="good" className="content-section point-card is-good">
                <h3>Good for you</h3>
                <ul>
                  {selected.benefits.map((item) => (
                    <li key={item}>
                      <span className="point-icon" aria-hidden="true">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="watch" className="content-section point-card is-watch">
                <h3>Watch out</h3>
                <ul>
                  {selected.risks.map((item) => (
                    <li key={item}>
                      <span className="point-icon" aria-hidden="true">
                        !
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section id="shop" className="content-section rise" style={{ '--i': 3 } as CSSProperties}>
              <h3>Shop and store</h3>
              <div className="shop-grid">
                <div className="shop-card">
                  <p className="shop-label">Picking a good one</p>
                  <p>{selected.pick}</p>
                </div>
                <div className="shop-card">
                  <p className="shop-label">Keeping it fresh</p>
                  <p>{selected.store}</p>
                </div>
              </div>
            </section>

            <p className="source-note">
              Nutrients are per 100 g raw unless noted, rounded, from{' '}
              <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noreferrer">
                USDA FoodData Central
              </a>
              . Seasons are for Australia and vary by region. General information, not medical advice.
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
