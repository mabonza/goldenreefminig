import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for could not be found." />
      <section className="not-found">
        <div className="container">
          <p className="not-found__code">404</p>
          <h1>We couldn't find that page</h1>
          <p className="lede">
            The page you're looking for may have been moved or no longer exists. Here are a few
            places to start instead.
          </p>
          <div className="hero__actions" style={{ marginTop: "var(--space-md)" }}>
            <Link to="/" className="btn btn--primary">
              Back to Home
            </Link>
            <Link to="/contact/" className="btn btn--outline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
