import { CATEGORIES, INITIAL_PRODUCTS } from "../../data/products";
import { currency } from "../../utils/formatters";
import Icon from "../common/Icon";
import ProductCard from "./ProductCard";

export default function ProductSection({
  selectedCategory,
  setSelectedCategory,
  showFavorites,
  setShowFavorites,
  filteredProducts,
  sortBy,
  setSortBy,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  favorites,
  onAddToCart,
  onToggleFavorite,
  onResetFilters,
}) {
  return (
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
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1
              ? "thoughtful find"
              : "thoughtful finds"}{" "}
            to explore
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
            <button onClick={onResetFilters} type="button">Reset</button>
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
                <span>
                  {category.name === "All"
                    ? INITIAL_PRODUCTS.length
                    : INITIAL_PRODUCTS.filter(
                        (item) => item.category === category.name,
                      ).length}
                </span>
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
            <button
              className="add-button"
              onClick={onResetFilters}
              type="button"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div aria-live="polite" className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                isFavorite={favorites.includes(product.id)}
                key={product.id}
                onAdd={onAddToCart}
                onFavorite={onToggleFavorite}
                product={product}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
