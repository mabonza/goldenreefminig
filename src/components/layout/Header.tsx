import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { PRIMARY_NAV_ITEMS, MORE_NAV_ITEMS } from "../../data/navigation";

export default function Header() {
  const [isSolid, setIsSolid] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const location = useLocation();
  const moreRef = useRef<HTMLLIElement | null>(null);

  // Compare paths without trailing slashes, so /media and /media/ count as the same page.
  const trimSlash = (path: string) => path.replace(/\/+$/, "") || "/";
  const isMoreActive = MORE_NAV_ITEMS.some((item) => trimSlash(item.path) === trimSlash(location.pathname));

  useEffect(() => {
    const onScroll = () => setIsSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setIsMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen && !isMoreOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsMoreOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, isMoreOpen]);

  useEffect(() => {
    if (!isMoreOpen) return;
    const onClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [isMoreOpen]);

  return (
    <header className={`site-header ${isSolid ? "is-solid" : ""} ${isOpen ? "is-open" : ""}`.trim()}>
      <div className="site-header__inner">
        <NavLink to="/" className="brand">
          <img
            src={isSolid ? "/logo-full2.png" : "/logo-full1.png"}
            alt="Golden Reef Mining — gold arc, tree and geological strata mark"
          />
        </NavLink>

        <nav className="primary-nav" id="primary-navigation" aria-label="Primary">
          <ul className="primary-nav__list">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `primary-nav__link ${isActive ? "is-active" : ""}`.trim()}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-more" ref={moreRef}>
              <button
                type="button"
                className={`primary-nav__link nav-more__trigger ${isMoreActive ? "is-active" : ""}`.trim()}
                aria-haspopup="true"
                aria-expanded={isMoreOpen}
                onClick={() => setIsMoreOpen((value) => !value)}
              >
                More
                <span className={`nav-more__chevron ${isMoreOpen ? "is-open" : ""}`.trim()} aria-hidden="true" />
              </button>
              <ul className={`nav-more__panel ${isMoreOpen ? "is-open" : ""}`.trim()} role="menu">
                {MORE_NAV_ITEMS.map((item) => (
                  <li key={item.path} role="none">
                    <NavLink
                      to={item.path}
                      role="menuitem"
                      className={({ isActive }) => `nav-more__link ${isActive ? "is-active" : ""}`.trim()}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <div className="header-actions">
            <NavLink to="/contact/" className="btn btn--primary">
              Contact
            </NavLink>
          </div>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="menu-toggle__bars">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
    </header>
  );
}
