
import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "../../styles/Navbar.css";

function Navbar() {
  // State si referinte
  const [isHidden, setIsHidden] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Inchidere meniu mobil
  useEffect(() => {
    if (!isOpen) return;

    const compact = window.matchMedia("(max-width: 1100px)");
    const close = () => setIsOpen(false);
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
    };

    compact.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      compact.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  // Ascundere navbar la scroll
  useEffect(() => {
    let previousY = window.scrollY;
    const updateNavbar = () => {
      const y = Math.max(0, window.scrollY);
      if (y > 24 && Math.abs(y - previousY) < 6) return;

      const hide = y > 24 && y > previousY;
      previousY = y;
      setIsHidden(hide);
      if (hide) setIsOpen(false);
    };

    window.addEventListener("scroll", updateNavbar, { passive: true });

    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  return (
    <header
      className={isHidden ? "site-header is-hidden" : "site-header"}
      onFocus={() => setIsHidden(false)}
    >
      <nav ref={navRef} className="navbar" aria-label="Navigare principală">

        {/* Logo */}
        <NavLink to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          ASST<span>Vest</span>
        </NavLink>

        {/* Meniu mobil */}
        <button
          ref={toggleRef}
          type="button"
          className="navbar-toggle"
          aria-label={isOpen ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={isOpen}
          aria-controls="navbar-links"
          onClick={() => setIsOpen(open => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Linkuri */}
        <div id="navbar-links" className="navbar-links" onClick={() => setIsOpen(false)}>
          <NavLink to="/" end>Acasă</NavLink>
          <NavLink to="/features">Funcționalități</NavLink>
          <NavLink to="/technology">Detalii tehnice</NavLink>
          <NavLink to="/about">Despre noi</NavLink>
          <NavLink to="/feedback">Recenzii</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
