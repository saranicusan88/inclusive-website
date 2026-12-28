import { NavLink } from "react-router-dom";
import "../../styles/Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <nav className="footer-links" aria-label="Navigare în subsol">
        <NavLink to="/">Acasă</NavLink>
        <NavLink to="/features">Funcționalități</NavLink>
        <NavLink to="/technology">Detalii tehnice</NavLink>
        <NavLink to="/about">Despre noi</NavLink>
        <NavLink to="/feedback">Păreri</NavLink>
      </nav>
    </footer>
  );
}

export default Footer;