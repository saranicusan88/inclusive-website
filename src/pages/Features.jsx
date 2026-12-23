
import { Link } from "react-router-dom";
import "../styles/Features.css";

// Pozitiile sunt din perspectiva persoanei care poarta vesta.
const zoneMotoare = [
  {
    zona: "Umeri",
    dreapta: "M2",
    stanga: "M1",
    descriere:
      "Doua motoare sunt pozitionate in partea superioara a vestei, cate unul pe fiecare umar.",
  },
  {
    zona: "Piept",
    dreapta: "M4",
    stanga: "M3",
    descriere:
      "Doua motoare sunt amplasate in zona centrala a vestei, pe partea dreapta si pe partea stanga.",
  },
  {
    zona: "Partea inferioara",
    dreapta: "M6",
    stanga: "M5",
    descriere:
      "Ultimele doua motoare sunt amplasate in partea inferioara a vestei.",
  },
];

const scenarii = [
  {
    id: "treapta",
    numar: "01",
    titlu: "Detectarea unei trepte",
    descriere:
      "O treapta reprezinta o schimbare a nivelului suprafetei pe care se deplaseaza utilizatorul.",
    detectare:
      "Sistemul experimental analizeaza informatiile senzorilor pentru a identifica posibile diferente de nivel.",
    avertizare:
      "Daca situatia este recunoscuta, sistemul poate genera un avertisment haptic. Tiparul exact trebuie confirmat prin testare.",
    reactie:
      "Utilizatorul incetineste si verifica suprafata inainte de a continua.",
    imagine: "Imagine cu o treapta",
  },
  {
    id: "groapa",
    numar: "02",
    titlu: "Detectarea unei gropi",
    descriere:
      "O groapa sau o coborare neasteptata poate reprezenta un pericol pe traseul de deplasare.",
    detectare:
      "Algoritmul poate analiza modificarile masuratorilor pentru a identifica o posibila coborare.",
    avertizare:
      "Daca este identificata o situatie de risc, sistemul poate transmite un semnal tactil, in functie de implementarea validata.",
    reactie:
      "Utilizatorul se opreste si verifica zona din fata sa.",
    imagine: "Imagine cu o groapa",
  },
  {
    id: "obstacol-cap",
    numar: "03",
    titlu: "Obstacol la nivelul capului",
    descriere:
      "Unele obstacole suspendate pot fi dificil de identificat cu mijloacele obisnuite de deplasare.",
    detectare:
      "Detectarea depinde de orientarea si de zona acoperita de senzorii montati pe vesta.",
    avertizare:
      "Daca senzorii detecteaza obstacolul si algoritmul il recunoaste, utilizatorul poate primi un avertisment haptic.",
    reactie:
      "Utilizatorul verifica spatiul din fata si de deasupra traseului.",
    imagine: "Imagine cu un obstacol la nivelul capului",
  },
];

function Features() {
  return (
    <div className="features-page">
      <div className="features-container">

        {/* HERO */}
        <header className="features-hero">
          <span className="features-eyebrow">
            DESCOPERA FUNCTIONALITATILE
          </span>

          <h1>
            Intelege ASST Vest.
            <span> Pas cu pas.</span>
          </h1>

          <p>
            Afla cum sunt amplasate motoarele haptice,
            cum functioneaza avertizarile prin vibratii
            si cum poate reactiona prototipul in
            diferite situatii.
          </p>
        </header>

        {/* MANUAL DE UTILIZARE */}
        <section
          className="features-guide"
          aria-label="Manual de utilizare"
        >
          
        <nav
          className="features-step-nav"
          aria-label="Navigare prin manualul de utilizare"
        >
          <a href="#pasul-1">01. Poziționarea motoarelor</a>
          <a href="#pasul-2">02. Semnificația vibrațiilor</a>
          <a href="#pasul-3">03. Interpretarea semnalelor</a>
        </nav>

          <div className="features-guide-layout">

            {/* COLOANA STANGA */}
            <div className="features-guide-text">

              {/* PASUL 1 */}
              <section
                id="pasul-1"
                className="features-guide-part"
              >
                <span className="features-step-number">
                  01 / POZITIONARE
                </span>

                <h3>
                  Unde sunt cele 6 motoare?
                </h3>

                <p>
                  ASST Vest include sase motoare haptice,
                  distribuite in trei zone ale vestei.
                  Pozitionarea lor permite transmiterea
                  informatiilor prin vibratii.
                </p>

                <ol className="features-motors-list">
                  {zoneMotoare.map((zona) => (
                    <li key={zona.zona}>
                      <h4>{zona.zona}</h4>

                      <p className="features-motor-labels">
                        Dreapta: {zona.dreapta}
                        <span aria-hidden="true"> | </span>
                        Stanga: {zona.stanga}
                      </p>

                      <p>{zona.descriere}</p>
                    </li>
                  ))}
                </ol>

              </section>

              {/* PASUL 2 */}
              <section
                id="pasul-2"
                className="features-guide-part"
              >
                <span className="features-step-number">
                  02 / FEEDBACK HAPTIC
                </span>

                <h3>
                  Ce inseamna vibratiile?
                </h3>

                <p>
                  Atunci cand senzorii identifica un
                  obstacol conform regulilor sistemului,
                  informatia poate fi transformata
                  intr-un semnal de vibratie.
                </p>

                <p>
                  Motorul care vibreaza indica zona
                  asociata senzorului care a generat
                  avertizarea. Astfel, utilizatorul
                  poate primi informatii fara sa
                  priveasca un ecran.
                </p>

                <p>
                  Semnalele haptice trebuie invatate
                  si interpretate corect. O vibratie
                  este un avertisment, nu o confirmare
                  ca deplasarea este sigura.
                </p>
              </section>

       
             {/* PASUL 3 */}
              <section
                id="pasul-3"
                className="features-guide-part"
              >
                <span className="features-step-number">
                  03 / INTERPRETAREA SEMNALELOR
                </span>

                <h3>Cum interpretezi vibrațiile?</h3>

                <p>
                  Poziția motorului care vibrează indică zona
                  în care a fost detectat un posibil obstacol.
                </p>

                <div className="features-vibration-guide">

                  <div>
                    <strong>Vibrație pe umărul stâng</strong>
                    <p>Obstacol în partea stângă, la înălțime.</p>
                  </div>

                  <div>
                    <strong>Vibrație pe umărul drept</strong>
                    <p>Obstacol în partea dreaptă, la înălțime.</p>
                  </div>

                  <div>
                    <strong>Vibrație pe ambii umeri</strong>
                    <p>Posibil obstacol deasupra capului.</p>
                  </div>

                  <div>
                    <strong>Vibrație în partea stângă a pieptului</strong>
                    <p>Obstacol în partea stângă a traseului.</p>
                  </div>

                  <div>
                    <strong>Vibrație în partea dreaptă a pieptului</strong>
                    <p>Obstacol în partea dreaptă a traseului.</p>
                  </div>

                  <div>
                    <strong>Vibrație în ambele părți ale pieptului</strong>
                    <p>Posibil obstacol în fața utilizatorului.</p>
                  </div>

                  <div>
                    <strong>Motoarele din partea inferioară</strong>
                    <p>
                      Rezervate pentru avertizări privind
                      diferențele de nivel, după calibrare.
                    </p>
                  </div>

                </div>
              </section>


            </div>

            {/* COLOANA DREAPTA - IMAGINE STICKY */}
            <aside className="features-guide-aside">
              <figure className="features-vest-figure">

                {/* SPATIU PENTRU FOTOGRAFIA VESTEI */}
                <div
                  className="features-vest-image"
                  aria-hidden="true"
                >
                 <img src="\src\assets\vesta_motoare.png" alt="Imagine animata cu cele 6 motoare ale vestei" />
                </div>

                <figcaption>
                  Imagine animata cu cele 6 motorase care vibreaza in interiorul vestei.
                </figcaption>
              </figure>
            </aside>

          </div>
        </section>

        {/* DESIGN PURTABIL */}
        <section
          className="features-wearable"
          aria-labelledby="features-wearable-title"
        >
          <div className="features-wearable-content">
            <span className="features-eyebrow">
              DESIGN PURTABIL
            </span>

            <h2 id="features-wearable-title">
              Tehnologie integrata
              <span> intr-o vesta.</span>
            </h2>

            <p>
              ASST Vest este un prototip purtabil
              conceput pentru a integra senzorii,
              componentele electronice si sistemul
              de feedback haptic intr-un singur
              ansamblu.
            </p>

            <p>
              Scopul designului este ca utilizatorul
              sa primeasca informatii despre mediul
              inconjurator fara sa fie nevoit
              sa tina un dispozitiv in mana.
            </p>

            <ul className="features-wearable-list">
              <li>
                Integrarea senzorilor in structura vestei.
              </li>

              <li>
                Distribuirea motoarelor haptice
                in sase puncte.
              </li>

              <li>
                Integrarea unitatii de procesare
                si a conexiunilor electronice.
              </li>

              <li>
                Posibilitatea imbunatatirii
                confortului si a modului de fixare.
              </li>
            </ul>

            <Link
              to="/technology"
              className="features-button"
            >
              Descopera tehnologia
            </Link>
          </div>

          {/* SPATIU PENTRU IMAGINEA STRATURILOR */}
          <figure className="features-layers-figure">
            <div
              className="features-layers-image"
              aria-hidden="true"
            >
             <img src="\src\assets\vesta_straturi.png" alt="Imagine animata cu straturile si componentele integrate in vesta" />
            </div>

            <figcaption>
              Reprezentarea structurii si a
              componentelor integrate in ASST Vest.
            </figcaption>
          </figure>
        </section>

        {/* NOTA FINALA */}
        <section
          className="features-final-note"
          aria-labelledby="features-final-title"
        >
          <h2 id="features-final-title">
            Un prototip in dezvoltare.
          </h2>

          <p>
            ASST Vest este un proiect experimental.
            Functionalitatile necesita testare
            si imbunatatiri suplimentare.
            Vesta nu inlocuieste bastonul alb
            sau alte mijloace consacrate de mobilitate.
          </p>
        </section>

      </div>
    </div>
  );
}

export default Features;
