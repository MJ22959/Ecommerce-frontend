import { FREE_SHIPPING_THRESHOLD } from "../../data/products";
import { currency } from "../../utils/formatters";
import Icon from "../common/Icon";

export default function CartDrawer({
  cart,
  totalItems,
  subtotal,
  shipping,
  remainingForFreeShipping,
  onClose,
  onUpdateQuantity,
  onCheckout,
}) {
  return (
    <div
      className="overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        aria-label="Shopping cart"
        aria-modal="true"
        className="cart-drawer"
        role="dialog"
      >
        <div className="drawer-header">
          <div>
            <span className="section-kicker">YOUR GOOD FINDS</span>
            <h2>Your cart <span>({totalItems})</span></h2>
          </div>
          <button
            aria-label="Close cart"
            className="close-button"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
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
                onClick={onClose}
                type="button"
              >
                Keep exploring
              </button>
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
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      type="button"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      type="button"
                    >
                      +
                    </button>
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
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{currency.format(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>{shipping === 0 ? "Free" : currency.format(shipping)}</span>
            </div>
            <div className="summary-row summary-total">
              <strong>Total</strong>
              <strong>{currency.format(subtotal + shipping)}</strong>
            </div>
            <button className="checkout-button" onClick={onCheckout} type="button">
              Continue to checkout <span aria-hidden="true">→</span>
            </button>
            <p className="secure-note">
              <Icon name="shield" size={15} /> Secure demo checkout
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
