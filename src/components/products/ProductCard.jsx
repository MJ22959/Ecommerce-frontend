import Icon from "../common/Icon";
import { currency } from "../../utils/formatters";

export default function ProductCard({ product, isFavorite, onAdd, onFavorite }) {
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
