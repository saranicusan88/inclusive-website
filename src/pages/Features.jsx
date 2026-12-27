
import { Link } from "react-router-dom";
import motorsImage from "../assets/vesta_motoare.png";
import LoadingImage from "./components/LoadingImage";
import layersImage from "../assets/vesta_straturi.png";
import "../styles/Features.css";

// Pozițiile sunt din perspectiva persoanei care poartă vesta.
const zoneMotoare = [
  {
    zona: "Umeri",
    dreapta: "M2",
    stanga: "M1",
    descriere:
      "Două motoare sunt poziționate în partea superioară a vestei, câte unul pe fiecare umăr.",
  },
  {
    zona: "Piept",
    dreapta: "M4",
    stanga: "M3",
    descriere:
      "Două motoare sunt amplasate în zona centrală a vestei, pe partea dreaptă și pe partea stângă.",
  },
  {
    zona: "Partea inferioară",
    dreapta: "M6",
    stanga: "M5",
    descriere:
      "Ultimele două motoare sunt amplasate în partea inferioară a vestei.",
  },
];

const scenarii = [
  {
    id: "treapta",
    numar: "01",
    titlu: "Detectarea unei trepte",
    descriere:
      "O treaptă reprezintă o schimbare a nivelului suprafeței pe care se deplasează utilizatorul.",
    detectare:
      "Sistemul experimental analizează informațiile senzorilor pentru a identifica posibile diferențe de nivel.",
    avertizare:
      "Dacă situația este recunoscută, sistemul poate genera un avertisment haptic. Tiparul exact trebuie confirmat prin testare.",
    reactie:
      "Utilizatorul încetinește și verifică suprafața înainte de a continua.",
    imagine: "Imagine cu o treaptă",
  },
  {
    id: "groapa",
    numar: "02",
    titlu: "Detectarea unei gropi",
    descriere:
      "O groapă sau o coborâre neașteptată poate reprezenta un pericol pe traseul de deplasare.",
    detectare:
      "Algoritmul poate analiza modificările măsurătorilor pentru a identifica o posibilă coborâre.",
    avertizare:
      "Dacă este identificată o situație de risc, sistemul poate transmite un semnal tactil, în funcție de implementarea validată.",
    reactie:
      "Utilizatorul se oprește și verifică zona din fața sa.",
    imagine: "Imagine cu o groapă",
  },
  {
    id: "obstacol-cap",
    numar: "03",
    titlu: "Obstacol la nivelul capului",
    descriere:
      "Unele obstacole suspendate pot fi dificil de identificat cu mijloacele obișnuite de deplasare.",
    detectare:
      "Detectarea depinde de orientarea și de zona acoperită de senzorii montați pe vestă.",
    avertizare:
      "Dacă senzorii detectează obstacolul și algoritmul îl recunoaște, utilizatorul poate primi un avertisment haptic.",
    reactie:
      "Utilizatorul verifică spațiul din fața și de deasupra traseului.",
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
            DESCOPERĂ FUNCȚIONALITĂȚILE
          </span>

          <h1>
            Cum funcționează ASST Vest?
            <span> Pas cu pas.</span>
          </h1>

          <p>
            Află cum sunt amplasate motoarele haptice,
            cum funcționează avertizările prin vibrații
            și cum poate reacționa prototipul în
            diferite situații.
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
          <a href="#pasul-1">1. Poziționarea motoarelor</a>
          <a href="#pasul-2">2. Semnificația vibrațiilor</a>
          <a href="#pasul-3">3. Interpretarea semnalelor</a>
        </nav>

          <div className="features-guide-layout">

            {/* COLOANA Stânga */}
            <div className="features-guide-text">

              {/* PASUL 1 */}
              <section
                id="pasul-1"
                className="features-guide-part"
              >
                <span className="features-step-number">
                  1. POZIȚIONARE
                </span>

                <h3>
                  Unde sunt cele 6 motoare?
                </h3>

                <p>
                  ASST Vest include șase motoare haptice,
                  distribuite în trei zone ale vestei.
                  Poziționarea lor permite transmiterea
                  informațiilor prin vibrații.
                </p>

                <ol className="features-motors-list">
                  {zoneMotoare.map((zona) => (
                    <li key={zona.zona}>
                      <h4>{zona.zona}</h4>

                      <p className="features-motor-labels">
                        Dreapta: {zona.dreapta}
                        <span aria-hidden="true"> | </span>
                        Stânga: {zona.stanga}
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
                  2. SEMNALE TACTILE
                </span>

                <h3>
                  Ce înseamnă vibrațiile?
                </h3>

                <p>
                  Atunci când senzorii identifică un
                  obstacol conform regulilor sistemului,
                  informația poate fi transformată
                  într-un semnal de vibrație.
                </p>

                <p>
                  Motorul care vibrează indică zona
                  asociată senzorului care a generat
                  avertizarea. Astfel, utilizatorul
                  poate primi informații fără să
                  privească un ecran.
                </p>

                <p>
                  Semnalele haptice trebuie învățate
                  și interpretate corect. O vibrație
                  este un avertisment, nu o confirmare
                  că deplasarea este sigură.
                </p>
              </section>

       
             {/* PASUL 3 */}
              <section
                id="pasul-3"
                className="features-guide-part"
              >
                <span className="features-step-number">
                  3. INTERPRETAREA SEMNALELOR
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

                <div className="features-vest-image">
                  <LoadingImage width={1122} height={1402} src={motorsImage} alt="Diagramă cu poziția senzorilor și a celor șase motoare haptice pe vestă." />
                </div>

                <figcaption>
                  Ilustrația arată un exemplu în care motorul M4 din partea dreaptă
                  a pieptului pulsează la 20%, iar celelalte motoare sunt inactive.
                  În modulul de diagnostic, H1 comandă M2 și M3, H2 comandă M1 și M2,
                  H3 comandă M5 și M6, iar H4 comandă M4 și M5.
                </figcaption>
              </figure>
            </aside>

          </div>
        </section>

        {/* STRUCTURA VESTEI */}
        <section
          className="features-wearable"
          aria-labelledby="features-wearable-title"
        >
          <div className="features-wearable-content">
            <span className="features-eyebrow">
              STRUCTURA VESTEI
            </span>

            <h2 id="features-wearable-title">
              Tehnologie integrată
              <span> într-o vestă.</span>
            </h2>

            <p>
              ASST Vest este un prototip purtabil
              conceput pentru a integra senzorii,
              componentele electronice și sistemul
              de avertizare prin vibrații într-un singur
              ansamblu.
            </p>

            <p>
              Vestă îi permite utilizatorului
              să primească informații despre mediul
              înconjurător fără să fie nevoit
              să țină un dispozitiv în mână.
            </p>

            <ul className="features-wearable-list">
              <li>
                Integrarea senzorilor în structura vestei.
              </li>

              <li>
                Distribuirea motoarelor haptice
                în șase puncte.
              </li>

              <li>
                Integrarea unității de procesare
                și a conexiunilor electronice.
              </li>

              <li>
                Posibilitatea îmbunătățirii
                confortului și a modului de fixare.
              </li>
            </ul>

            <Link
              to="/technology"
              className="features-button"
            >
              Descoperă tehnologia
            </Link>
          </div>

          {/* Spațiu PENTRU IMAGINEA STRATURILOR */}
          <figure className="features-layers-figure">
            <div className="features-layers-image">
              <LoadingImage width={1435} height={1096} src={layersImage} alt="Vesta văzută din față și din spate, cu geaca ilustrată separat." />
            </div>

            <figcaption>
              Stratul frontal conține senzorii, iar stratul posterior conține
              motoarele haptice. O curelușă reglabilă cu cataramă fixează
              cele două straturi peste geacă.
            </figcaption>
          </figure>
        </section>

        {/* NOTA FINALA */}
        <section
          className="features-final-note"
          aria-labelledby="features-final-title"
        >
          <h2 id="features-final-title">
            Un prototip în dezvoltare.
          </h2>

          <p>
            ASST Vest este un proiect experimental.
            Funcționalitățile necesită testare
            și îmbunătățiri suplimentare.
            Vestă nu înlocuiește bastonul alb
            sau alte mijloace consacrate de mobilitate.
          </p>
        </section>

      </div>
    </div>
  );
}

export default Features;
