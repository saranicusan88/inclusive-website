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

          <nav className="footer-links" aria-label="Footer navigation">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/features">Features</NavLink>
            <NavLink to="/technology">Technical Background</NavLink>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/feedback">Feedback</NavLink>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>ASST Vest - Assistive Technology Project</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;