import { CATEGORIES } from "../../data/products";
import Icon from "../common/Icon";

export default function Navbar({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  showFavorites,
  onToggleFavorites,
  favoritesCount,
  isDark,
  onToggleTheme,
  cartCount,
  onOpenCart,
  onResetFilters,
  onScrollToProducts,
}) {
  return (
    <header className="site-header">
      <div className="header-main">
        <a
          aria-label="E-Mart home"
          className="brand"
          href="#top"
          onClick={onResetFilters}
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
            onScrollToProducts();
          }}
          role="search"
        >
          <Icon name="search" size={20} />
          <input
            aria-label="Search products"
            onChange={(event) => onSearchChange(event.target.value)}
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
            onClick={onToggleTheme}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            type="button"
          >
            <span aria-hidden="true">{isDark ? "☀" : "◐"}</span>
          </button>
          <button
            aria-pressed={showFavorites}
            className={`icon-action saved-action${showFavorites ? " active" : ""}`}
            onClick={() => {
              onToggleFavorites();
              onScrollToProducts();
            }}
            type="button"
          >
            <Icon name="heart" size={19} />
            <span className="action-label">Saved</span>
            {favoritesCount > 0 && (
              <span className="action-count">{favoritesCount}</span>
            )}
          </button>
          <button
            className="icon-action cart-action"
            onClick={onOpenCart}
            type="button"
          >
            <span className="cart-icon-wrap">
              <Icon name="bag" size={20} />
              <span className="cart-count">{cartCount}</span>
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
              selectedCategory === category.name
                ? "category-link active"
                : "category-link"
            }
            key={category.name}
            onClick={() => {
              onSelectCategory(category.name);
              onScrollToProducts();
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
  );
}
