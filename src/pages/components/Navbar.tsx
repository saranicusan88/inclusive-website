
import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "../../styles/Navbar.css";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    const updateNavbar = () => {
      setIsScrolled(window.scrollY > 24);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });

    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  return (

    <header className="site-header">
      <nav ref={navRef} className={`navbar${isScrolled ? " navbar-scrolled" : ""}`} aria-label="Navigare principală">
        <a href="#main-content" className="skip-link">
          Sari la conținutul principal
        </a>

        <NavLink to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          ASST<span>Vest</span>
        </NavLink>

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
