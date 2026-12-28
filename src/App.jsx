
import { useEffect, useRef } from "react";
import {
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Navbar from "./pages/components/Navbar";
import Footer from "./pages/components/Footer";

import Home from "./pages/Home";
import Features from "./pages/Features";
import Technology from "./pages/Technology";
import About from "./pages/About";
import Feedback from "./pages/Feedback";

import "./styles/App.css";

// Titles for each page
const pageTitles = {
  "/": "Acasă",
  "/features": "Funcționalități",
  "/technology": "Detalii tehnice",
  "/about": "Despre noi",
  "/feedback": "Recenzii"
};

function App() {

  // Get the current URL
  const location = useLocation();

  // Reference to the main element
  const mainRef = useRef(null);

  // Remember the previous page
  const previousPath = useRef(location.pathname);

  const currentTitle =
    pageTitles[location.pathname] || "Pagină";

  useEffect(() => {
    document.title = `${currentTitle} | ASST Vest`;

    const pageChanged = previousPath.current !== location.pathname;
    previousPath.current = location.pathname;

    const main = mainRef.current;
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && main?.contains(target)) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    if (!pageChanged) return;

    const heading = main?.querySelector("h1");
    heading?.setAttribute("tabindex", "-1");

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const focusTarget = heading ?? main;
    focusTarget?.focus({ preventScroll: true });
    focusTarget?.scrollIntoView({ block: "nearest", behavior: "instant" });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const transition = main?.animate?.(
      [{ opacity: 0.9 }, { opacity: 1 }],
      { duration: 140, easing: "ease-out" }
    );

    return () => transition?.cancel();
  }, [location, currentTitle]);

  return (
    <>
      <Navbar />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        aria-label={`Conținut principal: ${currentTitle}`}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/about" element={<About />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
