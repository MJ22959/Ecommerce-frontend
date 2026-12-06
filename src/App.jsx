import { useEffect, useMemo, useState } from "react";

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Minimalist Ceramic Pour-Over Set",
    category: "Home",
    price: 48,
    rating: 4.8,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80",
    description:
      "Hand-glazed stoneware dripper and matching carafe for clean daily brews.",
  },
  {
    id: 2,
    name: "Merino Everyday Crewneck",
    category: "Apparel",
    price: 84,
    rating: 4.9,
    badge: "New",
    image:
      "https://i.pinimg.com/736x/10/62/36/106236dea1353a0dd476d56957c7ce81.jpg",
    description:
      "Breathable, temperature-regulating fine merino knit with a relaxed fit.",
  },
  {
    id: 3,
    name: "Wireless Studio Headphones",
    category: "Electronics",
    price: 169,
    rating: 4.7,
    badge: "Save 15%",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description:
      "Active noise cancellation, 35-hour battery life, and plush memory-foam pads.",
  },
  {
    id: 4,
    name: "Woven Canvas Daypack",
    category: "Accessories",
    price: 72,
    rating: 4.6,
    badge: null,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    description:
      "Weather-resistant daily backpack with a padded 16-inch laptop sleeve.",
  },
  {
    id: 5,
    name: "Aluminum Desk Lamp",
    category: "Home",
    price: 95,
    rating: 4.8,
    badge: null,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    description:
      "Stepless warm-to-cool dimming with an articulated arm for focused work.",
  },
  {
    id: 6,
    name: "Mechanical Compact Keyboard",
    category: "Electronics",
    price: 129,
    rating: 4.9,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80",
    description:
      "Tactile hot-swappable switches and durable PBT keycaps in a 75% layout.",
  },
  {
    id: 7,
    name: "Summer T-shirt Oversized Navy Blue",
    category: "Apparel",
    price: 85,
    rating: 4.7,
    badge: "New",
    image:
      "https://kyloug.in/cdn/shop/files/front-66d0600a06013-Navy_Blue_S_Oversized_T-shirt.jpg?v=1743158475&width=1500",
    description:
      "A relaxed-fit navy tee with an easy shape and comfortable everyday feel.",
  },
  {
    id: 8,
    name: "Monster Hunter World Odogaron Graphic T-Shirt",
    category: "Apparel",
    price: 75,
    rating: 4.9,
    badge: "New",
    image:
      "https://ae-pic-a1.aliexpress-media.com/kf/Sccdb994b367e4beb8e26df1f3c013dfbk.jpg",
    description: "A bold graphic tee for fans of Monster Hunter World.",
  },
  {
    id: 9,
    name: "Chainsaw Man and Bomb Girl Graphic T-Shirt",
    category: "Apparel",
    price: 75,
    rating: 4.3,
    badge: "New",
    image:
      "https://www.limitee.com.au/cdn/shop/files/chainsawmanandbombgirlt-shirt1_980b26f9-0b75-43c6-9ce0-8da2ef17d509_2000x.jpg?v=1795515147",
    description: "Anime-inspired graphic art on a comfortable everyday tee.",
  },
  {
    id: 10,
    name: "Black Swordsman Armor Graphic T-Shirt",
    category: "Apparel",
    price: 75,
    rating: 4.6,
    badge: "New",
    image:
      "https://www.limitee.com.au/cdn/shop/files/BlackSwordsmanArmort-shirt1_1200x.jpg?v=1789362281",
    description: "A striking fantasy-inspired graphic tee with a relaxed fit.",
  },
  {
    id: 11,
    name: "Ganora Sling Bag for Women",
    category: "Accessories",
    price: 72,
    rating: 4.6,
    badge: null,
    image: "https://m.media-amazon.com/images/I/61qrseYwwTL._AC_UY1000_.jpg",
    description:
      "A stylish crossbody bag with durable materials and handy compartments.",
  },
  {
    id: 12,
    name: "Tan Leather Oldfield Forge Belt",
    category: "Accessories",
    price: 70,
    rating: 4.6,
    badge: null,
    image:
      "https://www.oldfieldforge.co.uk/wp-content/uploads/2026/06/Tan-leather-belt-3-scaled-1.jpg",
    description:
      "A handcrafted tan leather belt designed for everyday wear.",
  },
  {
    id: 13,
    name: "Everyday Kitchen Spices Set",
    category: "Home",
    price: 18,
    rating: 4.8,
    badge: "Bestseller",
    image:
      "https://desiaroma.in/uploads/products/20261006193815-551d4237425fec49.webp",
    description:
      "Four essential spices with a handy rack for your everyday cooking.",
  },
  {
    id: 14,
    name: "Fierce Pioneer Gaming PC Bundle",
    category: "Electronics",
    price: 1129,
    rating: 4.9,
    badge: "Bestseller",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8xQDPRaXeWT1IDwptp01BPbHC881Ms86wP6b-HpcSBw&s=10",
    description:
      "Gaming PC bundle with AMD Ryzen 5 5600GT, 16GB RAM, and a 500GB SSD.",
  },
];

const CATEGORIES = [
  { name: "All", mark: "✦" },
  { name: "Electronics", mark: "⌘" },
  { name: "Apparel", mark: "◇" },
  { name: "Home", mark: "⌂" },
  { name: "Accessories", mark: "◈" },
];
const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_FEE = 5.99;
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function readSavedValue(key, fallback, isValid) {
  const savedValue = localStorage.getItem(key);
  if (!savedValue) return fallback;

  try {
    const parsedValue = JSON.parse(savedValue);
    return isValid(parsedValue) ? parsedValue : fallback;
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.warn(`Could not read saved ${key} data. Using defaults.`, error);
      return fallback;
    }
    throw error;
  }
}

function Icon({ name, size = 20 }) {
  const commonProps = {
    "aria-hidden": true,
    className: "icon",
    fill: "none",
    height: size,
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
    width: size,
  };

  if (name === "search") {
    return (
      <svg {...commonProps}>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.3 4.3" />
      </svg>
    );
  }
  if (name === "bag") {
    return (
      <svg {...commonProps}>
        <path d="M5 8h14l1 12H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </svg>
    );
  }
  if (name === "heart") {
    return (
      <svg {...commonProps}>
        <path d="M20.8 8.8c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" />
      </svg>
    );
  }
  if (name === "chevron") {
    return (
      <svg {...commonProps}>
        <path d="m7 10 5 5 5-5" />
      </svg>
    );
  }
  if (name === "truck") {
    return (
      <svg {...commonProps}>
        <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7.5" cy="18" r="1.5" />
        <circle cx="17.5" cy="18" r="1.5" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg {...commonProps}>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (name === "refresh") {
    return (
      <svg {...commonProps}>
        <path d="M20 7v5h-5M4 17v-5h5" />
        <path d="M6.1 9a6.5 6.5 0 0 1 10.7-2L20 12M4 12l3.2 5a6.5 6.5 0 0 0 10.7-2" />
      </svg>
    );
  }
  return (
    <svg {...commonProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function ProductCard({ product, isFavorite, onAdd, onFavorite }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
        <button
          aria-label={
            isFavorite
              ? `Remove ${product.name} from saved items`
              : `Save ${product.name}`
          }
          aria-pressed={isFavorite}
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          onClick={() => onFavorite(product.id)}
          type="button"
        >
          <Icon name="heart" size={18} />
        </button>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="rating-line">
          <span className="rating-pill">{product.rating.toFixed(1)} ★</span>
          <span className="rating-caption">Top rated</span>
        </div>
        <div className="product-bottom">
          <div>
            <span className="product-price">{currency.format(product.price)}</span>
            <span className="delivery-caption">Free delivery</span>
          </div>
          <button
            className="add-button"
            onClick={() => onAdd(product)}
            type="button"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [maxPrice, setMaxPrice] = useState("any");
  const [minRating, setMinRating] = useState("any");
  const [showFavorites, setShowFavorites] = useState(false);
  const [cart, setCart] = useState(() =>
    readSavedValue(
      "emart-cart",
      [],
      (value) => Array.isArray(value) && value.every((item) => item?.id && item?.qty > 0),
    ),
  );
  const [favorites, setFavorites] = useState(() =>
    readSavedValue(
      "emart-favorites",
      [],
      (value) => Array.isArray(value) && value.every(Number.isInteger),
    ),
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem("emart-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("emart-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!isCartOpen && !checkoutOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setIsCartOpen(false);
        setCheckoutOpen(false);
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isCartOpen, checkoutOpen]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const visibleProducts = INITIAL_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        !normalizedQuery ||
        `${product.name} ${product.description} ${product.category}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesPrice =
        maxPrice === "any" || product.price <= Number(maxPrice);
      const matchesRating =
        minRating === "any" || product.rating >= Number(minRating);
      const matchesFavorites =
        !showFavorites || favorites.includes(product.id);
      return (
        matchesCategory &&
        matchesSearch &&
        matchesPrice &&
        matchesRating &&
        matchesFavorites
      );
    });

    return [...visibleProducts].sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [
    favorites,
    maxPrice,
    minRating,
    searchQuery,
    selectedCategory,
    showFavorites,
    sortBy,
  ]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart],
  );
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const remainingForFreeShipping = Math.max(
    FREE_SHIPPING_THRESHOLD - subtotal,
    0,
  );

  function addToCart(product) {
    setOrderPlaced(false);
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...currentCart, { ...product, qty: 1 }];
    });
  }

  function updateQty(id, delta) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  }

  function toggleFavorite(id) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(id)
        ? currentFavorites.filter((favoriteId) => favoriteId !== id)
        : [...currentFavorites, id],
    );
  }

  function resetFilters() {
    setSelectedCategory("All");
    setSearchQuery("");
    setMaxPrice("any");
    setMinRating("any");
    setShowFavorites(false);
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    setOrderPlaced(true);
    setCart([]);
  }

  function scrollToProducts() {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="storefront">
      <div className="announcement-bar">
        <span>Thoughtful finds. A little something for every day.</span>
        <span className="announcement-right">Free delivery on orders over $75</span>
      </div>

      <header className="site-header">
        <div className="header-main">
          <a
            aria-label="E-Mart home"
            className="brand"
            href="#top"
            onClick={resetFilters}
          >
            <span className="brand-mark">e</span>
            <span className="brand-copy">
              <strong>e-mart</strong>
              <small>good finds, made easy</small>
            </span>
          </a>

          <form
            className="search-form"
            onSubmit={(event) => {
              event.preventDefault();
              scrollToProducts();
            }}
            role="search"
          >
            <Icon name="search" size={20} />
            <input
              aria-label="Search products"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search for products, brands and more"
              type="search"
              value={searchQuery}
            />
            <button type="submit">Search</button>
          </form>

          <div className="header-actions">
            <button
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="icon-action theme-action"
              onClick={() => setIsDark((current) => !current)}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              type="button"
            >
              <span aria-hidden="true">{isDark ? "☀" : "◐"}</span>
            </button>
            <button
              aria-pressed={showFavorites}
              className={`icon-action saved-action${showFavorites ? " active" : ""}`}
              onClick={() => {
                setShowFavorites((current) => !current);
                scrollToProducts();
              }}
              type="button"
            >
              <Icon name="heart" size={19} />
              <span className="action-label">Saved</span>
              {favorites.length > 0 && (
                <span className="action-count">{favorites.length}</span>
              )}
            </button>
            <button
              className="icon-action cart-action"
              onClick={() => setIsCartOpen(true)}
              type="button"
            >
              <span className="cart-icon-wrap">
                <Icon name="bag" size={20} />
                <span className="cart-count">{totalItems}</span>
              </span>
              <span className="action-label">Cart</span>
            </button>
          </div>
        </div>

        <nav aria-label="Product categories" className="category-nav">
          {CATEGORIES.map((category) => (
            <button
              aria-current={
                selectedCategory === category.name ? "page" : undefined
              }
              className={
                selectedCategory === category.name ? "category-link active" : "category-link"
              }
              key={category.name}
              onClick={() => {
                setSelectedCategory(category.name);
                setShowFavorites(false);
                scrollToProducts();
              }}
              type="button"
            >
              <span aria-hidden="true">{category.mark}</span>
              {category.name === "All" ? "Shop all" : category.name}
            </button>
          ))}
          <span className="nav-note">Discover something good today</span>
        </nav>
      </header>

      <main id="top">
        <section aria-label="Featured collection" className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow"><span /> THE EVERYDAY EDIT</span>
            <h1>Good things.<br />Better everyday.</h1>
            <p>
              Find your next favorite from a considered collection of things
              made to be used, loved, and lived with.
            </p>
            <button className="hero-button" onClick={scrollToProducts} type="button">
              Explore the collection <span aria-hidden="true">→</span>
            </button>
            <div className="hero-footnote">
              <span className="hero-dots"><i /><i /><i /></span>
              Curated picks, always worth a closer look
            </div>
          </div>
          <div aria-hidden="true" className="hero-art">
            <div className="hero-image hero-image-large">
              <img
                alt=""
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85"
              />
            </div>
            <div className="hero-image hero-image-small">
              <img
                alt=""
                src="https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=500&q=85"
              />
            </div>
            <div className="hero-note">
              <span className="hero-note-star">✳</span>
              <span><strong>Picked for you</strong><small>Little upgrades, big joy</small></span>
            </div>
            <span className="hero-orbit orbit-one" />
            <span className="hero-orbit orbit-two" />
          </div>
          <span aria-hidden="true" className="hero-decoration">E</span>
        </section>

        <section aria-label="Shopping benefits" className="benefit-strip">
          <div className="benefit-item">
            <span className="benefit-icon"><Icon name="truck" size={20} /></span>
            <span><strong>Free delivery</strong><small>On orders over $75</small></span>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon"><Icon name="refresh" size={20} /></span>
            <span><strong>Easy returns</strong><small>30-day return window</small></span>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon"><Icon name="shield" size={20} /></span>
            <span><strong>Secure checkout</strong><small>Your details stay safe</small></span>
          </div>
          <div className="benefit-item benefit-note">
            <span>Small joys,</span> delivered to your door.
          </div>
        </section>

        <section aria-label="Shop by category" className="category-feature">
          <div className="section-heading">
            <div>
              <span className="section-kicker">A GOOD PLACE TO START</span>
              <h2>Find your kind of good</h2>
            </div>
            <button className="text-link" onClick={scrollToProducts} type="button">
              Browse everything <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="category-cards">
            {CATEGORIES.slice(1).map((category, index) => (
              <button
                className={`category-card category-card-${index + 1}`}
                key={category.name}
                onClick={() => {
                  setSelectedCategory(category.name);
                  setShowFavorites(false);
                  scrollToProducts();
                }}
                type="button"
              >
                <span aria-hidden="true" className="category-card-mark">{category.mark}</span>
                <span className="category-card-text">
                  <strong>{category.name}</strong>
                  <small>
                    {INITIAL_PRODUCTS.filter((item) => item.category === category.name).length} finds to explore
                  </small>
                </span>
                <span aria-hidden="true" className="category-card-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="product-section" id="products">
          <div className="section-heading products-heading">
            <div>
              <span className="section-kicker">
                {showFavorites ? "YOUR LITTLE WISH LIST" : "THE GOOD STUFF"}
              </span>
              <h2>
                {showFavorites
                  ? "Saved for later"
                  : selectedCategory === "All"
                    ? "A few of our favorites"
                    : `Shop ${selectedCategory.toLowerCase()}`}
              </h2>
              <p className="products-subtitle">
                {filteredProducts.length} {filteredProducts.length === 1 ? "thoughtful find" : "thoughtful finds"} to explore
              </p>
            </div>
            <div className="sort-control">
              <label htmlFor="sort-products">Sort by</label>
              <select
                id="sort-products"
                onChange={(event) => setSortBy(event.target.value)}
                value={sortBy}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
              <Icon name="chevron" size={16} />
            </div>
          </div>

          <div className="shop-layout">
            <aside aria-label="Product filters" className="filter-panel">
              <div className="filter-heading">
                <strong>Refine your finds</strong>
                <button onClick={resetFilters} type="button">Reset</button>
              </div>
              <div className="filter-group">
                <h3>Category</h3>
                {CATEGORIES.map((category) => (
                  <button
                    className={`filter-category${selectedCategory === category.name ? " selected" : ""}`}
                    key={category.name}
                    onClick={() => {
                      setSelectedCategory(category.name);
                      setShowFavorites(false);
                    }}
                    type="button"
                  >
                    <span>{category.name}</span>
                    <span>{category.name === "All" ? INITIAL_PRODUCTS.length : INITIAL_PRODUCTS.filter((item) => item.category === category.name).length}</span>
                  </button>
                ))}
              </div>
              <div className="filter-group">
                <label htmlFor="price-filter">Price range</label>
                <select
                  id="price-filter"
                  onChange={(event) => setMaxPrice(event.target.value)}
                  value={maxPrice}
                >
                  <option value="any">Any price</option>
                  <option value="50">Up to $50</option>
                  <option value="100">Up to $100</option>
                  <option value="250">Up to $250</option>
                </select>
              </div>
              <div className="filter-group">
                <label htmlFor="rating-filter">Customer rating</label>
                <select
                  id="rating-filter"
                  onChange={(event) => setMinRating(event.target.value)}
                  value={minRating}
                >
                  <option value="any">Any rating</option>
                  <option value="4">4★ &amp; above</option>
                  <option value="4.5">4.5★ &amp; above</option>
                  <option value="4.8">4.8★ &amp; above</option>
                </select>
              </div>
              <div className="filter-promise">
                <span aria-hidden="true">✦</span>
                <strong>Good things, thoughtfully picked.</strong>
                <small>Explore unique finds for all the little moments.</small>
              </div>
            </aside>

            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <span aria-hidden="true" className="empty-icon">⌕</span>
                <h3>No finds just yet</h3>
                <p>Try changing your search or clearing a filter to see more.</p>
                <button className="add-button" onClick={resetFilters} type="button">
                  Clear filters
                </button>
              </div>
            ) : (
              <div aria-live="polite" className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    isFavorite={favorites.includes(product.id)}
                    key={product.id}
                    onAdd={addToCart}
                    onFavorite={toggleFavorite}
                    product={product}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <section aria-label="Newsletter" className="newsletter">
          <div>
            <span className="section-kicker">A LITTLE NOTE FROM US</span>
            <h2>Good things in your inbox.</h2>
            <p>Get fresh finds, thoughtful picks, and a little inspiration.</p>
          </div>
          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault();
              event.currentTarget.reset();
              window.alert("Thanks for subscribing to the E-Mart newsletter!");
            }}
          >
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input
              autoComplete="email"
              id="newsletter-email"
              placeholder="Your email address"
              required
              type="email"
            />
            <button type="submit">Count me in <span aria-hidden="true">→</span></button>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a aria-label="E-Mart home" className="brand footer-brand" href="#top">
          <span className="brand-mark">e</span>
          <span className="brand-copy"><strong>e-mart</strong><small>good finds, made easy</small></span>
        </a>
        <p>Thoughtful finds for the everyday.</p>
        <span>© {new Date().getFullYear()} E-Mart. Made for Shopping from Home Demo.</span>
      </footer>

      {isCartOpen && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsCartOpen(false);
          }}
        >
          <aside aria-label="Shopping cart" aria-modal="true" className="cart-drawer" role="dialog">
            <div className="drawer-header">
              <div>
                <span className="section-kicker">YOUR GOOD FINDS</span>
                <h2>Your cart <span>({totalItems})</span></h2>
              </div>
              <button
                aria-label="Close cart"
                className="close-button"
                onClick={() => setIsCartOpen(false)}
                type="button"
              >×</button>
            </div>
            {cart.length > 0 && (
              <div className="shipping-progress">
                <p>
                  {remainingForFreeShipping > 0
                    ? `You’re ${currency.format(remainingForFreeShipping)} away from free delivery`
                    : "You’ve unlocked free delivery!"}
                </p>
                <div className="progress-track">
                  <span
                    style={{
                      width: `${Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <span aria-hidden="true">♡</span>
                  <h3>Your cart is taking a little break</h3>
                  <p>Add a thoughtful find and it’ll show up here.</p>
                  <button
                    className="add-button"
                    onClick={() => setIsCartOpen(false)}
                    type="button"
                  >Keep exploring</button>
                </div>
              ) : (
                cart.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <img alt={item.name} src={item.image} />
                    <div className="cart-item-info">
                      <span className="product-category">{item.category}</span>
                      <h3>{item.name}</h3>
                      <strong>{currency.format(item.price)}</strong>
                      <div className="quantity-control">
                        <button
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => updateQty(item.id, -1)}
                          type="button"
                        >−</button>
                        <span>{item.qty}</span>
                        <button
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => updateQty(item.id, 1)}
                          type="button"
                        >+</button>
                      </div>
                    </div>
                    <span className="cart-line-total">
                      {currency.format(item.price * item.qty)}
                    </span>
                  </article>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-summary">
                <div className="summary-row"><span>Subtotal</span><span>{currency.format(subtotal)}</span></div>
                <div className="summary-row">
                  <span>Delivery</span>
                  <span>{shipping === 0 ? "Free" : currency.format(shipping)}</span>
                </div>
                <div className="summary-row summary-total">
                  <strong>Total</strong><strong>{currency.format(subtotal + shipping)}</strong>
                </div>
                <button
                  className="checkout-button"
                  onClick={() => {
                    setIsCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                  type="button"
                >Continue to checkout <span aria-hidden="true">→</span></button>
                <p className="secure-note"><Icon name="shield" size={15} /> Secure demo checkout</p>
              </div>
            )}
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <div className="overlay checkout-overlay">
          <section aria-labelledby="checkout-title" aria-modal="true" className="checkout-modal" role="dialog">
            <div className="drawer-header">
              <div>
                <span className="section-kicker">ALMOST YOURS</span>
                <h2 id="checkout-title">{orderPlaced ? "Order confirmed" : "Demo checkout"}</h2>
              </div>
              {!orderPlaced && (
                <button
                  aria-label="Close checkout"
                  className="close-button"
                  onClick={() => setCheckoutOpen(false)}
                  type="button"
                >×</button>
              )}
            </div>
            {orderPlaced ? (
              <div className="order-success">
                <span aria-hidden="true">✓</span>
                <h3>Thanks for your order!</h3>
                <p>Your demo order has been placed. No payment was collected.</p>
                <button
                  className="checkout-button"
                  onClick={() => {
                    setCheckoutOpen(false);
                    setOrderPlaced(false);
                  }}
                  type="button"
                >Back to shopping</button>
              </div>
            ) : (
              <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
                <p className="checkout-intro">Just a few details to complete your demo order.</p>
                <label>
                  Full name
                  <input autoComplete="name" placeholder="Mohit Joshi" required />
                </label>
                <label>
                  Email address
                  <input autoComplete="email" placeholder="mohit@example.com" required type="email" />
                </label>
                <label>
                  Shipping address
                  <input autoComplete="street-address" placeholder="Drivertole Market" required />
                </label>
                <label>
                  City and ZIP code
                  <input autoComplete="postal-code" placeholder="Butwal,23423" required />
                </label>
                <div className="checkout-total">
                  <span>Total due</span>
                  <strong>{currency.format(subtotal + shipping)}</strong>
                </div>
                <p className="demo-payment-note">Demo only — no real payment will be taken.</p>
                <button className="checkout-button" type="submit">Place demo order</button>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
