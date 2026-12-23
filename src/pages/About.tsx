
import { Link } from "react-router-dom";
import "../styles/About.css";
import teamPhoto from "../assets/poza_grup.jpeg";
import alinPhoto from "../assets/alin.jpg";
import soniaPhoto from "../assets/sonia.jpeg";
import saraPhoto from "../assets/sara.jpg";
import tudorPhoto from "../assets/tudor.jpg";


const membri = [
  {
    id: "alin",
    nume: "Alin Mureșan",
    rol: "Hardware Development & Circuit Design",
    descriere:
      "A contribuit la asamblarea componentelor hardware, " +
      "realizarea conexiunilor prin lipire electronică și " +
      "dezvoltarea și prelucrarea schemei circuitului electronic al prototipului.",
    fotografie: alinPhoto,
    email: "alinmuresan841@gmail.com",
    linkedin: "https://www.linkedin.com/in/muresan-alin-64465a363/",
  },
  {
    id: "sonia",
    nume: "Sonia Suciu",
    rol: "Hardware Assembly & Wearable Design",
    descriere:
      "A participat la asamblarea și lipirea componentelor electronice, " +
      "precum și la adaptarea și stilizarea vestei pentru integrarea " +
      "sistemului hardware într-un dispozitiv purtabil.",
    fotografie: soniaPhoto,
    email: "suciusoniamaria12@yahoo.com",
    linkedin: "https://www.linkedin.com/in/suciu-sonia-maria-b8ba66358/",
  },
  {
    id: "sara",
    nume: "Sara Nicușan",
    rol: "System Integration & Digital Experience",
    descriere:
      "A contribuit la dezvoltarea și prelucrarea schemei electronice, " +
      "instalarea și configurarea sistemelor Raspberry Pi și adaptarea " +
      "designului vestei. De asemenea, a realizat interfața grafică, " +
      "materialul video de prezentare și website-ul proiectului.",
    fotografie: saraPhoto,
    email: "nicusansara887@gmail.com",
    linkedin: "https://www.linkedin.com/in/sara-nicusan/",
  },
  {
    id: "tudor",
    nume: "Tudor Antoniade",
    rol: "Research, Logistics & Hardware Integration",
    descriere:
      "A contribuit la documentarea și cercetarea soluțiilor tehnice, " +
      "organizarea resurselor și a logisticii proiectului, precum și " +
      "la montarea și integrarea componentelor hardware ale prototipului.",
    fotografie: tudorPhoto,
    email: "tudorant31@gmail.com",
    linkedin: "",
  },
];


function About() {
  return (
    <div className="about-page">
      <div className="about-container">

        {/* HERO */}
        <header className="about-hero">
          <span className="about-eyebrow">
            ABOUT US / ECHIPA ASST VEST
          </span>

          <h1>
            Behind the
            <span> technology.</span>
          </h1>

          <p>
            Un proiect dezvoltat prin colaborare,
            creativitate si dorinta de a face
            tehnologia mai accesibila.
          </p>
        </header>

        {/* POVESTEA PROIECTULUI */}
        <section
          className="about-story"
          aria-labelledby="about-story-title"
        >
          <figure className="about-story-photo">
            <img
              src={teamPhoto}
              alt="Echipa ASST Vest lucrand impreuna la dezvoltarea prototipului."
              className="about-team-image"
            />
            <figcaption>
              Echipa ASST Vest in timpul dezvoltarii prototipului.
            </figcaption>
          </figure>

          <div className="about-story-text">
            <div className="about-story-heading">
              <span className="about-eyebrow">
                01 / OUR STORY
              </span>

              <h2 id="about-story-title">
                Cum a inceput totul?
              </h2>
            </div>

            <div className="about-story-content">
              <p>
                ASST Vest a pornit de la ideea
                de a folosi tehnologia pentru
                a sprijini persoanele cu dificultati
                de vedere in identificarea
                obstacolelor din jur.
              </p>

              <p>
                Prin colaborare si experimentare,
                am dezvoltat un prototip care
                combina senzori, procesare
                electronica si feedback haptic,
                transformand informatiile despre
                mediu in semnale tactile.
              </p>

              <p>
                Proiectul reprezinta un punct
                de plecare pentru dezvoltarea
                unor solutii asistive mai
                accesibile si mai usor
                de utilizat.
              </p>
            </div>
          </div>
        </section>

        {/* MEMBRII ECHIPEI */}
        <section
          className="about-members"
          aria-labelledby="about-members-title"
        >
          <div className="about-section-heading">
            <span className="about-eyebrow">
              02 / MEET THE TEAM
            </span>

            <h2 id="about-members-title">
              Oamenii din spatele proiectului.
            </h2>

            <p>
              Cunoaste echipa care a contribuit
              la dezvoltarea prototipului ASST Vest.
            </p>
          </div>

          <div className="about-members-list">
            {membri.map((membru, index) => (
              <article
                className="about-member"
                key={membru.id}
                aria-labelledby={`member-${membru.id}`}
              >
                {/* FOTOGRAFIA */}
                <div className="about-member-photo">
                  {membru.fotografie ? (
                    <img
                      src={membru.fotografie}
                      alt={`Portretul lui ${membru.nume}`}
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="about-member-placeholder"
                      role="img"
                      aria-label={`Spatiu rezervat fotografiei pentru ${membru.nume}`}
                    >
                      <span>
                        FOTOGRAFIE
                      </span>
                      <p>{membru.nume}</p>
                    </div>
                  )}
                </div>

                {/* INFORMATIILE MEMBRULUI */}
                <div className="about-member-info">
                  <span className="about-member-number">
                    MEMBRU {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 id={`member-${membru.id}`}>
                    {membru.nume}
                  </h3>

                  <p className="about-member-role">
                    {membru.rol}
                  </p>

                  <p className="about-member-description">
                    {membru.descriere}
                  </p>

                  <div className="about-member-contact">
                    {membru.email ? (
                      <a
                        href={`mailto:${membru.email}`}
                        aria-label={`Trimite un email catre ${membru.nume}`}
                      >
                        <span aria-hidden="true">✉</span>
                        Email
                      </a>
                    ) : null}

                    {membru.linkedin ? (
                      <a
                        href={membru.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Profilul LinkedIn al lui ${membru.nume}, se deschide intr-un tab nou`}
                      >
                        <span aria-hidden="true">in</span>
                        LinkedIn
                      </a>
                    ) : null}

                    {!membru.email && !membru.linkedin && (
                      <p className="about-contact-placeholder">
                        Datele de contact vor fi adaugate.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT FINAL */}
        <section
          className="about-contact-section"
          aria-labelledby="about-contact-title"
        >
          <span className="about-eyebrow">
            03 / GET IN TOUCH
          </span>

          <h2 id="about-contact-title">
            Vrei sa afli mai multe despre
            <span> ASST Vest?</span>
          </h2>

          <p>
            Daca ai o intrebare, o sugestie
            sau doresti sa ne transmiti
            feedback despre proiect,
            ne poti scrie.
          </p>

          <Link
            to="/feedback"
            className="about-contact-button"
          >
            Contacteaza echipa
          </Link>
        </section>

      </div>
    </div>
  );
}

export default About;
