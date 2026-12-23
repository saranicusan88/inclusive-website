
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import "../../styles/Navbar.css";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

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
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <nav className={`navbar${isScrolled ? " navbar-scrolled" : ""}`} aria-label="Main navigation">
        <NavLink  to="/" className="navbar-logo">
          ASST<span>Vest</span>
        </NavLink>

        <div className="navbar-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/features">Features</NavLink>
          <NavLink to="/technology">Technical Background</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/feedback">Feedback</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
