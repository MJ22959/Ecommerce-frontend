import { CATEGORIES } from "../../data/products";

export default function CategoryFeature({
  products,
  onSelectCategory,
  onBrowse,
}) {
  return (
    <section aria-label="Shop by category" className="category-feature">
      <div className="section-heading">
        <div>
          <span className="section-kicker">A GOOD PLACE TO START</span>
          <h2>Find your kind of good</h2>
        </div>
        <button className="text-link" onClick={onBrowse} type="button">
          Browse everything <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="category-cards">
        {CATEGORIES.slice(1).map((category, index) => (
          <button
            className={`category-card category-card-${index + 1}`}
            key={category.name}
            onClick={() => onSelectCategory(category.name)}
            type="button"
          >
            <span aria-hidden="true" className="category-card-mark">
              {category.mark}
            </span>
            <span className="category-card-text">
              <strong>{category.name}</strong>
              <small>
                {products.filter((item) => item.category === category.name).length}{" "}
                finds to explore
              </small>
            </span>
            <span aria-hidden="true" className="category-card-arrow">↗</span>
          </button>
        ))}
      </div>
    </section>
  );
}
