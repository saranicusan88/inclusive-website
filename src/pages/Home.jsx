
import { Link } from "react-router-dom";
import "../styles/Home.css";
import vestImage from "../assets/vest.jpg";
import LoadingImage from "./components/LoadingImage";
import demoVideo from "../assets/video.mp4";

function Home() {
  return (
    <>
    
      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="home-container hero-layout">

          {/* Left column */}
          <div className="hero-content">
         

            <h1>
              Un prototip
              <span> în dezvoltare.</span>
            </h1>

            <h2 className="hero-subtitle">
              Ce este ASST Vest?
            </h2>

            <div className="hero-description">
              <p>
                ASST Vest este o vestă care ajută persoanele cu dificultăți de vedere să evite obstacolele.
              </p>
              <br></br>
              <p>
                Senzorii detectează obstacolele din jur și transmit informații despre acestea prin vibrații.
              </p>

            </div>

            <div className="hero-buttons">
              <Link to="/features" className="home-btn btn-primary">
                Descoperă vesta
              </Link>

              <a href="#demo" className="home-btn btn-outline">
                Vezi demonstrația
              </a>
            </div>
          </div>

          {/* Right column - product image */}
          
          {/* Product image with accessible description */}

      <figure className="hero-visual">

        <div className="hero-image-placeholder">
          <LoadingImage
            width={1024}
            height={683}
            src={vestImage}
            alt="Vestă neagră întinsă pe o masă albă."
          />
        </div>

        <figcaption className="hero-visual-description">
          <span>PROTOTIPUL ASST VEST</span>

          <p>
            Senzorii sunt montați pe partea din față, iar placa
            electronică și cablurile sunt vizibile în partea de jos.
          </p>
        </figcaption>

      </figure>

        </div>
      </section>


      {/* VIDEO SECTION */}
      <section className="home-demo" id="demo">
        <div className="home-container demo-content">
          <span className="section-eyebrow">
            MATERIAL VIDEO
          </span>

          <h2>Prezentarea prototipului</h2>

          <p className="section-description">
            Descoperă în două minute cum funcționează vesta noastră.
          </p>

          <div className="video-placeholder">
            <video
              src={demoVideo}
              title="Demonstrație video a vestei ASST Vest"
              controls
              playsInline
              preload="metadata"
            >
              Browserul tău nu poate reda acest videoclip.
            </video>
          </div>

          <p className="video-caption">
            Află mai multe în paginile următoare.
          </p>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="home-features">
        <div className="home-container">
          <div className="features-heading">
            <span className="section-eyebrow">
              PRIN CE SE DISTINGE
            </span>

            <h2>Funcționalitățile principale</h2>

          </div>

          <div className="features-grid">
            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                ◎
              </div>

              <h3>Detectarea obstacolelor</h3>

              <p>
                Senzorii integrați detectează obiectele din jurul utilizatorului, precum și gropile sau scările.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                ≋
              </div>

              <h3>Semnale prin vibrații</h3>

              <p>
                Motoarele produc vibrații în diferite zone ale vestei, în funcție de poziția și tipul obstacolului detectat.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                ◈
              </div>

              <h3>Vestă adaptabilă anotimpului</h3>

              <p>
               Vesta are două straturi între care poți purta un alt articol de îmbrăcăminte.
              </p>
            </article>
          </div>

          <div className="features-action">
            <Link to="/features" className="home-btn btn-primary">
              Vezi toate funcționalitățile
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
