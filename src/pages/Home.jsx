
import { Link } from "react-router-dom";
import "../styles/Home.css";
import vestImage from "../assets/vest.jpeg";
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
              Un prototip,
              <span> dornic sa fie dezvoltat.</span>
            </h1>

            <h2 className="hero-subtitle">
              Ce este ASST Vest?
            </h2>

            <div className="hero-description">
              <p>
                ASST Vest este o vesta conceputa pentru persoanele cu dificultati de vedere pentru a evita mai bine obstacolele.
              </p>
              <br></br>
              <p>
                Senzorii detecteaza obstacolele din jur si transmit informatii despre acestea prin vibratii.
              </p>

            </div>

            <div className="hero-buttons">
              <Link to="/features" className="home-btn btn-primary">
                Explore the Vest
              </Link>

              <a href="#demo" className="home-btn btn-outline">
                Watch Demo
              </a>
            </div>
          </div>

          {/* Right column - product image */}
          
          {/* Product image with accessible description */}

      <figure className="hero-visual">

        <div className="hero-image-placeholder">
          <img
            src={vestImage}
            alt="Prototipul vestei asistive ASST Vest."
          />
        </div>

        <figcaption className="hero-visual-description">
          <span>DESCRIEREA IMAGINII</span>

          <p>
            Fotografia prezintă prototipul ASST Vest,
            cu senzorii și componentele electronice
            vizibile pe suprafața vestei.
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
            Descopera in doua minute cum functioneaza vesta noastra.
          </p>

          <div className="video-placeholder">
            <video
              src={demoVideo}
              title="ASST Vest Product Demonstration"
              controls
              playsInline
              preload="metadata"
            >
              Your browser does not support the video tag.
            </video>
          </div>

          <p className="video-caption">
            Pentru mai multe detalii accesati paginile urmatoare.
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

            <h2>Functionalitatiile principale</h2>

          </div>

          <div className="features-grid">
            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                ◎
              </div>

              <h3>Detectarea Obstacolelor</h3>

              <p>
                Senzorii integrati detecteaza atat obiectele din jurul utilizatorului cat si gropiile sau scarile.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                ≋
              </div>

              <h3>Feedback haptic</h3>

              <p>
                Motorasele care vibreaza transmit semnale delicate in parti diferite ale vestei, in functie de obstacolul detectat si tipul acestuia.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                ◈
              </div>

              <h3>Design purtabil in functie de sezon</h3>

              <p>
               Prototipul a fost conceput sub forma a doua straturi care permit imbracarea altui articol vestimentar intre.
              </p>
            </article>
          </div>

          <div className="features-action">
            <Link to="/features" className="home-btn btn-primary">
              Discover All Features
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
