import { NavLink } from "react-router-dom";
import "../../styles/Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <NavLink to="/" className="footer-logo">
              ASST<span>Vest</span>
            </NavLink>
            <p>Tehnologie asistivă concepută pentru independență și siguranță.</p>
          </div>

          <nav className="footer-links" aria-label="Navigare în subsol">
            <NavLink to="/">Acasă</NavLink>
            <NavLink to="/features">Funcționalități</NavLink>
            <NavLink to="/technology">Detalii tehnice</NavLink>
            <NavLink to="/about">Despre noi</NavLink>
            <NavLink to="/feedback">Păreri</NavLink>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>ASST Vest - Proiect de tehnologie asistivă</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;