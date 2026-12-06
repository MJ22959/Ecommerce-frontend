export default function Footer() {
  return (
    <footer className="site-footer">
      <a aria-label="E-Mart home" className="brand footer-brand" href="#top">
        <span className="brand-mark">e</span>
        <span className="brand-copy">
          <strong>e-mart</strong>
          <small>good finds, made easy</small>
        </span>
      </a>
      <p>Thoughtful finds for the everyday.</p>
      <span>
        © {new Date().getFullYear()} E-Mart. Made for Shopping from Home Demo.
      </span>
    </footer>
  );
}
