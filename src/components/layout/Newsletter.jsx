export default function Newsletter() {
  return (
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
  );
}
