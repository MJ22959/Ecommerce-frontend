export default function HeroSection({ onExplore }) {
  return (
    <section aria-label="Featured collection" className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow"><span /> THE EVERYDAY EDIT</span>
        <h1>Good things.<br />Better everyday.</h1>
        <p>
          Find your next favorite from a considered collection of things made
          to be used, loved, and lived with.
        </p>
        <button className="hero-button" onClick={onExplore} type="button">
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
          <span>
            <strong>Picked for you</strong>
            <small>Little upgrades, big joy</small>
          </span>
        </div>
        <span className="hero-orbit orbit-one" />
        <span className="hero-orbit orbit-two" />
      </div>
      <span aria-hidden="true" className="hero-decoration">E</span>
    </section>
  );
}
