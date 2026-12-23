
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
  "/": "Home",
  "/features": "Features",
  "/technology": "Technical Background",
  "/about": "About Us",
  "/feedback": "Feedback"
};

function App() {

  // Get the current URL
  const location = useLocation();

  // Reference to the main element
  const mainRef = useRef(null);

  // Remember the previous page
  const previousPath = useRef(location.pathname);

  const currentTitle =
    pageTitles[location.pathname] || "Page";

  // Run when the page changes
  useEffect(() => {

    // Update browser tab title
    document.title = `${currentTitle} | ASST Vest`;

    // Check whether navigation occurred
    if (previousPath.current !== location.pathname) {

      const heading = mainRef.current?.querySelector("h1");

      if (heading) {
        // Allow programmatic focus on the heading
        heading.setAttribute("tabindex", "-1");
        heading.focus();
      } else {
        // Fallback when no h1 exists
        mainRef.current?.focus();
      }

      previousPath.current = location.pathname;
    }

  }, [location.pathname, currentTitle]);

  return (
    <>
      {/* Accessible skip link */}
      <a href="#main-content" className="skip-link">
        Sari la conținutul principal
      </a>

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
