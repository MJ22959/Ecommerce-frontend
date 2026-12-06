import Icon from "../common/Icon";

export default function BenefitsStrip() {
  return (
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
  );
}
