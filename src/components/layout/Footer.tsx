import { Link } from "react-router-dom";
import { PRIMARY_NAV_ITEMS, MORE_NAV_ITEMS } from "../../data/navigation";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="footer-brand">
              <img src="/logo-full.png" alt="Golden Reef Mining — gold arc, tree and geological strata mark" />
            </Link>
            <p className="footer-tagline">
              A Zimbabwe-domiciled minerals exploration and mining company building a pan-African
              business with Zimbabwean roots.
            </p>
            <div className="footer-social">
              <a
                href="https://www.linkedin.com/in/golden-reef-mining-zim"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Golden Reef Mining on LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.25h4.5V23H.24V8.25zM8.34 8.25h4.32v2.02h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V23h-4.5v-6.65c0-1.59-.03-3.63-2.21-3.63-2.22 0-2.56 1.73-2.56 3.51V23h-4.5V8.25z" />
                </svg>
              </a>
              {/* TODO: add Instagram link when provided */}
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Golden Reef Mining on Instagram">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.02-3.58.07-4.85c.15-3.23 1.67-4.77 4.92-4.92 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm6.41-10.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z" />
                </svg>
              </a>
              {/* TODO: add Facebook link when provided */}
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Golden Reef Mining on Facebook">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>More</h4>
            <ul>
              {MORE_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Enquiries</h4>
            <ul>
              <li>
                <Link to="/contact/?interest=investment">Investor enquiries</Link>
              </li>
              <li>
                <Link to="/contact/?interest=careers">Careers enquiries</Link>
              </li>
              <li>
                <Link to="/contact/?interest=suppliers">Supplier enquiries</Link>
              </li>
              <li>
                <Link to="/contact/?interest=media">Media enquiries</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <Link to="/contact/">General enquiry form</Link>
              </li>
              <li>
                <a href="https://maps.google.com/?q=-17.745758,31.034504" target="_blank" rel="noopener noreferrer">
                  View on Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} Golden Reef Mining. All rights reserved.</span>
          <span>Established 2007 &middot; Zimbabwe</span>
        </div>
      </div>
    </footer>
  );
}
