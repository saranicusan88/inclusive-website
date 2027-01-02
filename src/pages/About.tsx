
import { Link } from "react-router-dom";
import "../styles/About.css";
import teamPhoto from "../assets/poza_grup.jpeg";
import LoadingImage from "./components/LoadingImage";
import alinPhoto from "../assets/alin.jpg";
import soniaPhoto from "../assets/sonia.jpeg";
import saraPhoto from "../assets/sara.jpg";
import tudorPhoto from "../assets/tudor.jpg";


const membri = [
  {
    id: "alin",
    nume: "Alin Mureșan",
    rol: "Dezvoltarea componentelor electronice și proiectarea circuitului",
    descriere:
      "A contribuit la asamblarea componentelor electronice, " +
      "realizarea conexiunilor prin lipire electronică și " +
      "dezvoltarea și prelucrarea schemei circuitului electronic al prototipului.",
    fotografie: alinPhoto,
    email: "alinmuresan841@gmail.com",
    linkedin: "https://www.linkedin.com/in/muresan-alin-64465a363/",
  },
  {
    id: "sonia",
    nume: "Sonia Suciu",
    rol: "Asamblarea componentelor și proiectarea vestei",
    descriere:
      "A participat la asamblarea și lipirea componentelor electronice, " +
      "precum și la adaptarea și stilizarea vestei pentru integrarea " +
      "sistemului electronic într-un dispozitiv purtabil.",
    fotografie: soniaPhoto,
    email: "suciusoniamaria12@yahoo.com",
    linkedin: "https://www.linkedin.com/in/suciu-sonia-maria-b8ba66358/",
  },
  {
    id: "sara",
    nume: "Sara Nicușan",
    rol: "Integrarea sistemului și dezvoltarea interfeței digitale",
    descriere:
      "A contribuit la dezvoltarea și prelucrarea schemei electronice, " +
      "instalarea și configurarea sistemelor Raspberry Pi și adaptarea " +
      "designului vestei. De asemenea, a realizat interfața grafică, " +
      "materialul video de prezentare și site-ul proiectului.",
    fotografie: saraPhoto,
    email: "nicusansara887@gmail.com",
    linkedin: "https://www.linkedin.com/in/sara-nicusan/",
  },
  {
    id: "tudor",
    nume: "Tudor Antoniade",
    rol: "Cercetare, logistică și integrarea componentelor",
    descriere:
      "A contribuit la documentarea și cercetarea soluțiilor tehnice, " +
      "organizarea resurselor și a logisticii proiectului, precum și " +
      "la montarea și integrarea componentelor electronice ale prototipului.",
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
            DESPRE NOI / ECHIPA ASST VEST
          </span>

          <h1>
            În spatele
            <span> tehnologiei.</span>
          </h1>

          <p>
            Un proiect dezvoltat prin colaborare,
            creativitate și dorința de a face
            tehnologia mai accesibilă.
          </p>
        </header>

        {/* POVESTEA PROIECTULUI */}
        <section
          className="about-story"
          aria-labelledby="about-story-title"
        >
          <figure className="about-story-photo">
            <LoadingImage
              src={teamPhoto}
              alt="Fotografie de grup."
              className="about-team-image"
            />
            <figcaption>
              Echipa ASST Vest în timpul dezvoltării prototipului.
            </figcaption>
          </figure>

          <div className="about-story-text">
            <div className="about-story-heading">
              <span className="about-eyebrow">
                1. POVESTEA NOASTRĂ
              </span>

              <h2 id="about-story-title">
                Cum a început totul?
              </h2>
            </div>

            <div className="about-story-content">
              <p>
                ASST Vest a pornit de la ideea
                de a folosi tehnologia pentru
                a sprijini persoanele cu dificultăți
                de vedere în identificarea
                obstacolelor din jur.
              </p>

              <p>
                Prin colaborare și experimentare,
                am dezvoltat un prototip care
                combină senzori, procesare
                electronică și motoare haptice,
                transformând informațiile despre
                mediu în semnale tactile.
              </p>

              <p>
                Proiectul reprezintă un punct
                de plecare pentru dezvoltarea
                unor soluții asistive mai
                accesibile și mai ușor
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
              2. CUNOAȘTE ECHIPA
            </span>

            <h2 id="about-members-title">
              Oamenii din spatele proiectului.
            </h2>

            <p>
              Cunoaște echipa care a contribuit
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
                    <LoadingImage
                      src={membru.fotografie}
                      alt=""
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="about-member-placeholder"
                      aria-hidden="true"
                    >
                      <span>
                        FOTOGRAFIE
                      </span>
                      <p>{membru.nume}</p>
                    </div>
                  )}
                </div>

                {/* Informațiile MEMBRULUI */}
                <div className="about-member-info">
                  <span className="about-member-number">
                    2.{index + 1}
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
                        aria-label={`Trimite un e-mail către ${membru.nume}`}
                      >
                        <span aria-hidden="true">✉</span>
                        E-mail
                      </a>
                    ) : null}

                    {membru.linkedin ? (
                      <a
                        href={membru.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Profilul LinkedIn al lui ${membru.nume}, se deschide într-o filă nouă`}
                      >
                        <span aria-hidden="true">in</span>
                        LinkedIn
                      </a>
                    ) : null}

                    {!membru.email && !membru.linkedin && (
                      <p className="about-contact-placeholder">
                        Datele de contact vor fi adăugate.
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
            3. CONTACT
          </span>

          <h2 id="about-contact-title">
            Vrei să afli mai multe despre
            <span> ASST Vest?</span>
          </h2>

          <p>
            Dacă ai o întrebare, o sugestie
            sau dorești să ne transmiți
            părerea ta despre proiect,
            ne poți scrie.
          </p>

          <Link
            to="/feedback"
            className="about-contact-button"
          >
            Ajuta-ne cu o parere
          </Link>
        </section>

      </div>
    </div>
  );
}

export default About;
