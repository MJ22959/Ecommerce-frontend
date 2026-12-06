import { currency } from "../../utils/formatters";

export default function CheckoutModal({
  orderPlaced,
  total,
  onClose,
  onSubmit,
  onReturnToShopping,
}) {
  return (
    <div className="overlay checkout-overlay">
      <section
        aria-labelledby="checkout-title"
        aria-modal="true"
        className="checkout-modal"
        role="dialog"
      >
        <div className="drawer-header">
          <div>
            <span className="section-kicker">ALMOST YOURS</span>
            <h2 id="checkout-title">
              {orderPlaced ? "Order confirmed" : "Demo checkout"}
            </h2>
          </div>
          {!orderPlaced && (
            <button
              aria-label="Close checkout"
              className="close-button"
              onClick={onClose}
              type="button"
            >
              ×
            </button>
          )}
        </div>
        {orderPlaced ? (
          <div className="order-success">
            <span aria-hidden="true">✓</span>
            <h3>Thanks for your order!</h3>
            <p>Your demo order has been placed. No payment was collected.</p>
            <button
              className="checkout-button"
              onClick={onReturnToShopping}
              type="button"
            >
              Back to shopping
            </button>
          </div>
        ) : (
          <form className="checkout-form" onSubmit={onSubmit}>
            <p className="checkout-intro">
              Just a few details to complete your demo order.
            </p>
            <label>
              Full name
              <input autoComplete="name" placeholder="Mohit Joshi" required />
            </label>
            <label>
              Email address
              <input
                autoComplete="email"
                placeholder="mohit@example.com"
                required
                type="email"
              />
            </label>
            <label>
              Shipping address
              <input
                autoComplete="street-address"
                placeholder="Drivertole Market"
                required
              />
            </label>
            <label>
              City and ZIP code
              <input
                autoComplete="postal-code"
                placeholder="Butwal,23423"
                required
              />
            </label>
            <div className="checkout-total">
              <span>Total due</span>
              <strong>{currency.format(total)}</strong>
            </div>
            <p className="demo-payment-note">
              Demo only — no real payment will be taken.
            </p>
            <button className="checkout-button" type="submit">
              Place demo order
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
