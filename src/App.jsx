
import { Routes, Route } from "react-router-dom";

import Navbar from "./pages/components/Navbar";
import Footer from "./pages/components/Footer";

import Home from "./pages/Home";
import Features from "./pages/Features";
import Technology from "./pages/Technology";
import About from "./pages/About";
import Feedback from "./pages/Feedback";

import "./styles/App.css";

function App() {
  return (
    <>
      <Navbar />

      <main id="main-content">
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
