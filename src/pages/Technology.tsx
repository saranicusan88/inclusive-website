
import "../styles/Technology.css";
import schemaCircuit from "../assets/schema-circuit.png";
import LoadingImage from "./components/LoadingImage";
import hcSro4Image from "../assets/hc.jpg";
import vl53l5cxImage from "../assets/vl.jpg";
import imuImage from "../assets/imu.jpg";
import raspberryPiImage from "../assets/raspberry.jpg";
import driverImage from "../assets/driver.jpg";
import motorImage from "../assets/motor.jpg";

// Completeaza acest link când publici codul.
const GITHUB_URL = "https://github.com/saranicusan88/Smart-Assistive-Vest.git";

const componente = [
  {
    id: "ultrasonici",
    numar: 1,
    categorie: "MĂSURAREA DISTANȚELOR",
    titlu: "Senzorii ultrasonici HC-SR04",
    descriere:
      "Patru senzori ultrasonici măsoară distanțele " +
      "față de obiectele aflate în zonele monitorizate.",
    functionare:
      "Fiecare senzor emite un impuls ultrasonic și " +
      "măsoară timpul necesar întoarcerii ecoului. " +
      "Pe baza acestuia se calculează distanță.",
    rezultat:
      "Raspberry Pi primește câte o măsurătoare " +
      "de distanță de la fiecare senzor.",
    nume: "HC-SR04",
    imagine: hcSro4Image,
    specificatii: [
      ["Număr", "4 senzori"],
      ["Tehnologie", "Ultrasunete"],
      ["Alimentare", "5 V"],
      ["Semnale", "TRIG / ECHO"],
    ],
  },
  {
    id: "tof",
    numar: 2,
    categorie: "DETECTARE SPAȚIALĂ",
    titlu: "Senzorul VL53L5CX",
    descriere:
      "Acest senzor măsoară timpul de propagare a luminii pentru a determina " +
      "distanțele în mai multe zone simultan.",
    functionare:
      "În modul 8×8, senzorul furnizează o matrice " +
      "de 64 de zone. Informațiile pot fi analizate " +
      "pentru identificarea unor posibile schimbări " +
      "de nivel sau a unor obstacole.",
    rezultat:
      "Datele sunt transmise către Raspberry Pi " +
      "prin interfața I2C și necesită procesare " +
      "și calibrare pentru interpretare.",
    nume: "VL53L5CX",
    imagine: vl53l5cxImage,
    specificatii: [
      ["Tehnologie", "Timpul de propagare a luminii"],
      ["Rezoluție", "8 × 8 zone"],
      ["Interfață", "I2C"],
      ["Adresă I2C", "0x29"],
    ],
  },
  {
    id: "imu",
    numar: 3,
    categorie: "ORIENTARE ȘI MIȘCARE",
    titlu: "Modulul IMU GY-9255",
    descriere:
      "Modulul IMU furnizează informații " +
      "despre mișcarea și orientarea sistemului.",
    functionare:
      "Senzorii inerțiali pot măsura accelerația " +
      "și viteza unghiulară. Aceste date pot contribui " +
      "la interpretarea mișcării vestei.",
    rezultat:
      "Raspberry Pi poate utiliza aceste măsurători " +
      "ca informații suplimentare. Rolul exact " +
      "depinde de implementarea programului.",
    nume: "GY-9255",
    imagine: imuImage,
    specificatii: [
      ["Tip", "Modul IMU"],
      ["Măsurători", "Accelerație / rotație"],
      ["Interfață", "I2C"],
      ["Adresă uzuală", "0x68"],
    ],
  },
  {
    id: "raspberry",
    numar: 4,
    categorie: "PROCESAREA DATELOR",
    titlu: "Raspberry Pi 4",
    descriere:
      "Raspberry Pi 4 reprezintă unitatea " +
      "centrală de procesare a prototipului.",
    functionare:
      "Primește datele senzorilor și execută " +
      "algoritmii implementați în Python. " +
      "Pe baza măsurătorilor, sistemul decide " +
      "dacă trebuie generată o avertizare.",
    rezultat:
      "Trimite comenzile de control către " +
      "driverele motoarelor haptice.",
    nume: "Raspberry Pi 4",
    imagine: raspberryPiImage,
    specificatii: [
      ["Rol", "Procesare centrală"],
      ["Sistem", "Linux"],
      ["Limbaj utilizat", "Python"],
      ["Interfețe", "GPIO / I2C"],
    ],
  },
  {
    id: "drivere",
    numar: 5,
    categorie: "CONTROLUL MOTOARELOR",
    titlu: "Driverele DRV8833",
    descriere:
      "Driverele primesc comenzile de la Raspberry Pi " +
      "și controlează alimentarea motoarelor.",
    functionare:
      "Un DRV8833 are două punți H și poate comanda " +
      "două motoare de curent continuu. Pentru șase motoare sunt " +
      "prevăzute trei module.",
    rezultat:
      "Semnalele de control sunt transformate " +
      "în comenzi electrice pentru motoarele haptice.",
    nume: "DRV8833",
    imagine: driverImage,
    specificatii: [
      ["Tip", "Circuit de comandă cu două punți H"],
      ["Număr prevăzut", "3 module"],
      ["Motoare / modul", "2"],
      ["Alimentare cip", "2,7–10,8 V"],
    ],
  },
  {
    id: "motoare",
    numar: 6,
    categorie: "SEMNALE TACTILE",
    titlu: "Cele șase motoare haptice",
    descriere:
      "Motoarele de vibrație reprezintă " +
      "legătura directă dintre sistemul electronic " +
      "și utilizator.",
    functionare:
      "Când este generată o avertizare, " +
      "motoarele corespunzătoare pot produce vibrații. " +
      "Poziția și tiparul semnalului ajută " +
      "la interpretarea avertizării.",
    rezultat:
      "Utilizatorul percepe informația prin atingere, " +
      "fără să fie necesar un ecran.",
    nume: "Motoare haptice",
    imagine: motorImage,
    specificatii: [
      ["Număr", "6"],
      ["Tip", "Motoare de vibrație"],
      ["Control", "Prin drivere"],
      ["Rol", "Semnal tactil"],
    ],
  },
];

// Propunere de pini, neconfirmata pe circuitul real.
const ultrasonici = [
  {
    nume: "H1",
    trig: "GPIO17 / pin 11",
    echo: "GPIO27 / pin 13",
  },
  {
    nume: "H2",
    trig: "GPIO22 / pin 15",
    echo: "GPIO23 / pin 16",
  },
  {
    nume: "H3",
    trig: "GPIO24 / pin 18",
    echo: "GPIO25 / pin 22",
  },
  {
    nume: "H4",
    trig: "GPIO5 / pin 29",
    echo: "GPIO6 / pin 31",
  },
];

const drivere = [
  {
    nume: "DRV8833 - 1",
    a: "GPIO12 / pin 32",
    b: "GPIO13 / pin 33",
    motoare: "M1 și M2",
  },
  {
    nume: "DRV8833 - 2",
    a: "GPIO18 / pin 12",
    b: "GPIO19 / pin 35",
    motoare: "M3 și M4",
  },
  {
    nume: "DRV8833 - 3",
    a: "GPIO20 / pin 38",
    b: "GPIO21 / pin 40",
    motoare: "M5 și M6",
  },
];

function Technology() {
  return (
    <div className="technology-page">
      <div className="technology-container">

        {/* INTRODUCERE */}
        <header className="technology-hero">
          <span className="technology-eyebrow">
            DETALII TEHNICE
          </span>

          <h1>
            Tehnologia din spatele
            <span> ASST Vest.</span>
          </h1>

          <p>
            Descoperă arhitectura electronică,
            componentele fizice și modul în care
            informațiile colectate de senzori
            sunt transformate în semnale tactile.
          </p>
        </header>

        {/* SCHEMA CIRCUITULUI */}
        <section
          className="technology-circuit"
          aria-labelledby="circuit-title"
        >
          <div className="technology-heading">
            <span className="technology-eyebrow">
              1. ARHITECTURA ELECTRONICĂ
            </span>

            <h2 id="circuit-title">
              Schema electronică
            </h2>

            <p>
              Schema prezintă conexiunile dintre
              Raspberry Pi, senzori și motoarele
              haptice ale prototipului.
            </p>
          </div>

         
          {/* IMAGINEA SCHEMEI ELECTRONICE */}

          <figure className="technology-circuit-figure">
            <a
              href={schemaCircuit}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Deschide schema electronică la dimensiune completă într-o filă nouă"
            >
              <LoadingImage
                width={5785}
                height={2967}
                src={schemaCircuit}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </a>

            <figcaption className="technology-caption">
              Pentru configurația propusă, consultă tabelele de alimentare și de
              semnale din secțiunea „Vezi pinii și conexiunile componentelor”.
            </figcaption>
          </figure>

          <a
            href="https://app.cirkitdesigner.com/project/6d179b0b-0f0c-4ede-8f1a-53333d54a82f"
            target="_blank"
            rel="noopener noreferrer"
            className="technology-text-link"
          >
            Deschide schema în Cirkit Designer
          </a>

          {/* CONEXIUNI EXTENSIBILE */}
          <details className="technology-connections">
            <summary>
              Vezi pinii și conexiunile componentelor
            </summary>

            <div className="technology-connections-content">

              <h3>1.1 Senzorii ultrasonici HC-SR04</h3>

              <div
                className="technology-table-wrap"
                role="region"
                aria-label="Conexiuni senzori ultrasonici"
                tabIndex={0}
              >
                <table>
                  <thead>
                    <tr>
                      <th>Senzor</th>
                      <th>TRIG</th>
                      <th>ECHO</th>
                      <th>Alimentare</th>
                    </tr>
                  </thead>

                  <tbody>
                    {ultrasonici.map((senzor) => (
                      <tr key={senzor.nume}>
                        <td>{senzor.nume}</td>
                        <td>{senzor.trig}</td>
                        <td>{senzor.echo}</td>
                        <td>5 V / GND</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="technology-connection-note">
                Fiecare ieșire ECHO necesită
                adaptare de nivel de la 5 V la 3,3 V,
                de exemplu printr-un divizor
                rezistiv adecvat.
              </p>

              <h3>1.2 VL53L5CX și GY-9255</h3>

              <div
                className="technology-table-wrap"
                role="region"
                aria-label="Conexiuni pe magistrala I2C"
                tabIndex={0}
              >
                <table>
                  <thead>
                    <tr>
                      <th>Semnal</th>
                      <th>Raspberry Pi 4</th>
                      <th>Componente</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>SDA</td>
                      <td>GPIO2 / pin 3</td>
                      <td>VL53L5CX și IMU</td>
                    </tr>
                    <tr>
                      <td>SCL</td>
                      <td>GPIO3 / pin 5</td>
                      <td>VL53L5CX și IMU</td>
                    </tr>
                    <tr>
                      <td>GND</td>
                      <td>GND comun</td>
                      <td>Ambele module</td>
                    </tr>
                    <tr>
                      <td>VCC / VIN</td>
                      <td>Conform modulului</td>
                      <td>Verifică alimentarea</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="technology-connection-note">
                Adrese I2C uzuale: 0x29 pentru VL53L5CX
                și 0x68 pentru IMU. Alimentarea depinde
                de placa de adaptare folosită. Nu toate
                modulele acceptă aceeași tensiune.
              </p>

              <h3>1.3 Driverele DRV8833</h3>

              <div
                className="technology-table-wrap"
                role="region"
                aria-label="Conexiuni drivere motoare"
                tabIndex={0}
              >
                <table>
                  <thead>
                    <tr>
                      <th>Driver</th>
                      <th>AIN1</th>
                      <th>BIN1</th>
                      <th>Motoare</th>
                    </tr>
                  </thead>

                  <tbody>
                    {drivere.map((driver) => (
                      <tr key={driver.nume}>
                        <td>{driver.nume}</td>
                        <td>{driver.a}</td>
                        <td>{driver.b}</td>
                        <td>{driver.motoare}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="technology-connection-note">
                Propunerea presupune AIN2 și BIN2
                conectate la GND pentru control
                într-un singur sens, fiecare motor
                fiind conectat între cele două ieșiri
                ale canalului său.
              </p>

              <p className="technology-connection-note">
                Fiecare driver are nevoie de alimentare
                VM corespunzătoare motoarelor, GND comun
                și configurarea corectă a semnalului
                nSLEEP. Nu alimenta motoarele direct
                din GPIO.
              </p>
            </div>
          </details>
        </section>

        {/* FLUXUL GENERAL */}
    


        {/* COMPONENTE INDIVIDUALE */}
        <section
          className="technology-components"
          aria-labelledby="components-title"
        >
          <div className="technology-heading">
            <span className="technology-eyebrow">
              2. COMPONENTELE SISTEMULUI
            </span>

            <h2 id="components-title">
              Cum funcționează fiecare componentă?
            </h2>
          </div>

          {componente.map((componenta) => (
            <article
              className="technology-component"
              key={componenta.id}
              aria-labelledby={`component-${componenta.id}`}
            >
              {/* TEXT - Stânga */}
              <div className="technology-component-text">
                <span className="technology-component-number">
                  2.{componenta.numar} {componenta.categorie}
                </span>

                <h3 id={`component-${componenta.id}`}>
                  {componenta.titlu}
                </h3>

                <p>{componenta.descriere}</p>

                <h4>Cum funcționează?</h4>
                <p>{componenta.functionare}</p>

                <h4>Ce informație transmite?</h4>
                <p>{componenta.rezultat}</p>
              </div>

              {/* IMAGINE + SPECIFICATII - DREAPTA */}
              <div className="technology-component-aside">
                <figure className="technology-component-figure" aria-hidden="true">
                  {componenta.imagine ? (
                    <LoadingImage
                      style={{ aspectRatio: "1 / 1" }}
                      src={componenta.imagine}
                      alt=""
                    />
                  ) : (
                    <div
                      className="technology-image-placeholder"
                    >
                      <span>
                        Imagine: {componenta.nume}
                      </span>
                    </div>
                  )}
                </figure>

                <div className="technology-specifications">
                  <h4>{componenta.nume}</h4>

                  <dl>
                    {componenta.specificatii.map(
                      ([eticheta, valoare]) => (
                        <div key={eticheta}>
                          <dt>{eticheta}</dt>
                          <dd>{valoare}</dd>
                        </div>
                      )
                    )}
                  </dl>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* GITHUB */}
        <section
          className="technology-github"
          aria-labelledby="github-title"
        >
          <span className="technology-eyebrow">
            3. CODUL SURSĂ
          </span>

          <h2 id="github-title">
            Explorează implementarea programului.
          </h2>

          <p>
            Codul sursă conține logica de citire
            a senzorilor, procesarea datelor
            și controlul vibrațiilor.
          </p>

          {GITHUB_URL ? (
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="technology-github-button"
            >
              Vezi proiectul pe GitHub
            </a>
          ) : (
            <p className="technology-github-note">
              Legătura către codul sursă va fi adăugată
              după publicarea codului.
            </p>
          )}
        </section>

      </div>
    </div>
  );
}

export default Technology;
