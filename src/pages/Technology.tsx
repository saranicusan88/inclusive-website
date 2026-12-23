
import "../styles/Technology.css";
import schemaCircuit from "../assets/schema-circuit.png";
import hcSro4Image from "../assets/hc.jpg";
import vl53l5cxImage from "../assets/vl.jpg";
import imuImage from "../assets/imu.jpg";
import raspberryPiImage from "../assets/raspberry.jpg";
import driverImage from "../assets/driver.jpg";
import motorImage from "../assets/motor.jpg";

// Completeaza acest link cand publici codul.
const GITHUB_URL = "https://github.com/saranicusan88/Smart-Assistive-Vest.git";

const componente = [
  {
    id: "ultrasonici",
    numar: "01",
    categorie: "CAPTAREA DISTANTELOR",
    titlu: "Senzorii ultrasonici HC-SR04",
    descriere:
      "Patru senzori ultrasonici masoara distantele " +
      "fata de obiectele aflate in zonele monitorizate.",
    functionare:
      "Fiecare senzor emite un impuls ultrasonic si " +
      "masoara timpul necesar intoarcerii ecoului. " +
      "Pe baza acestuia se calculeaza distanta.",
    rezultat:
      "Raspberry Pi primeste cate o masuratoare " +
      "de distanta de la fiecare senzor.",
    nume: "HC-SR04",
    imagine: hcSro4Image,
    specificatii: [
      ["Numar", "4 senzori"],
      ["Tehnologie", "Ultrasunete"],
      ["Alimentare", "5 V"],
      ["Semnale", "TRIG / ECHO"],
    ],
  },
  {
    id: "tof",
    numar: "02",
    categorie: "DETECTARE SPATIALA",
    titlu: "Senzorul VL53L5CX",
    descriere:
      "Acest senzor Time-of-Flight poate masura " +
      "distantele in mai multe zone simultan.",
    functionare:
      "In modul 8×8, senzorul furnizeaza o matrice " +
      "de 64 de zone. Informatiile pot fi analizate " +
      "pentru identificarea unor posibile schimbari " +
      "de nivel sau a unor obstacole.",
    rezultat:
      "Datele sunt transmise catre Raspberry Pi " +
      "prin interfata I2C si necesita procesare " +
      "si calibrare pentru interpretare.",
    nume: "VL53L5CX",
    imagine: vl53l5cxImage,
    specificatii: [
      ["Tehnologie", "Time-of-Flight"],
      ["Rezolutie", "8 × 8 zone"],
      ["Interfata", "I2C"],
      ["Adresa I2C", "0x29"],
    ],
  },
  {
    id: "imu",
    numar: "03",
    categorie: "ORIENTARE SI MISCARE",
    titlu: "Modulul IMU GY-9255",
    descriere:
      "Modulul IMU furnizeaza informatii " +
      "despre miscarea si orientarea sistemului.",
    functionare:
      "Senzorii inertiali pot masura acceleratia " +
      "si viteza unghiulara. Aceste date pot contribui " +
      "la interpretarea miscarii vestei.",
    rezultat:
      "Raspberry Pi poate utiliza aceste masuratori " +
      "ca informatii suplimentare. Rolul exact " +
      "depinde de implementarea software.",
    nume: "GY-9255",
    imagine: imuImage,
    specificatii: [
      ["Tip", "Modul IMU"],
      ["Masuratori", "Acceleratie / rotatie"],
      ["Interfata", "I2C"],
      ["Adresa uzuala", "0x68"],
    ],
  },
  {
    id: "raspberry",
    numar: "04",
    categorie: "PROCESAREA DATELOR",
    titlu: "Raspberry Pi 4",
    descriere:
      "Raspberry Pi 4 reprezinta unitatea " +
      "centrala de procesare a prototipului.",
    functionare:
      "Primeste datele senzorilor si executa " +
      "algoritmii implementati in Python. " +
      "Pe baza masuratorilor, sistemul decide " +
      "daca trebuie generata o avertizare.",
    rezultat:
      "Trimite comenzile de control catre " +
      "driverele motoarelor haptice.",
    nume: "Raspberry Pi 4",
    imagine: raspberryPiImage,
    specificatii: [
      ["Rol", "Procesare centrala"],
      ["Sistem", "Linux"],
      ["Limbaj utilizat", "Python"],
      ["Interfete", "GPIO / I2C"],
    ],
  },
  {
    id: "drivere",
    numar: "05",
    categorie: "CONTROLUL MOTOARELOR",
    titlu: "Driverele DRV8833",
    descriere:
      "Driverele primesc comenzile de la Raspberry Pi " +
      "si controleaza alimentarea motoarelor.",
    functionare:
      "Un DRV8833 are doua punti H si poate comanda " +
      "doua motoare DC. Pentru sase motoare sunt " +
      "prevazute trei module.",
    rezultat:
      "Semnalele de control sunt transformate " +
      "in comenzi electrice pentru motoarele haptice.",
    nume: "DRV8833",
    imagine: driverImage,
    specificatii: [
      ["Tip", "Driver dual H-bridge"],
      ["Numar prevazut", "3 module"],
      ["Motoare / modul", "2"],
      ["Alimentare cip", "2,7–10,8 V"],
    ],
  },
  {
    id: "motoare",
    numar: "06",
    categorie: "FEEDBACK HAPTIC",
    titlu: "Cele sase motoare haptice",
    descriere:
      "Motoarele de vibratie reprezinta " +
      "legatura directa dintre sistemul electronic " +
      "si utilizator.",
    functionare:
      "Cand este generata o avertizare, " +
      "motoarele corespunzatoare pot produce vibratii. " +
      "Pozitia si tiparul semnalului ajuta " +
      "la interpretarea avertizarii.",
    rezultat:
      "Utilizatorul percepe informatia prin atingere, " +
      "fara sa fie necesar un ecran.",
    nume: "Motoare haptice",
    imagine: motorImage,
    specificatii: [
      ["Numar", "6"],
      ["Tip", "Motoare de vibratie"],
      ["Control", "Prin drivere"],
      ["Rol", "Feedback tactil"],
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
    motoare: "M1 si M2",
  },
  {
    nume: "DRV8833 - 2",
    a: "GPIO18 / pin 12",
    b: "GPIO19 / pin 35",
    motoare: "M3 si M4",
  },
  {
    nume: "DRV8833 - 3",
    a: "GPIO20 / pin 38",
    b: "GPIO21 / pin 40",
    motoare: "M5 si M6",
  },
];

function Technology() {
  return (
    <div className="technology-page">
      <div className="technology-container">

        {/* INTRODUCERE */}
        <header className="technology-hero">
          <span className="technology-eyebrow">
            TECHNICAL BACKGROUND
          </span>

          <h1>
            Tehnologia din spatele
            <span> ASST Vest.</span>
          </h1>

          <p>
            Descopera arhitectura electronica,
            componentele hardware si modul in care
            informatiile colectate de senzori
            sunt transformate in feedback haptic.
          </p>
        </header>

        {/* SCHEMA CIRCUITULUI */}
        <section
          className="technology-circuit"
          aria-labelledby="circuit-title"
        >
          <div className="technology-heading">
            <span className="technology-eyebrow">
              01 / ARHITECTURA HARDWARE
            </span>

            <h2 id="circuit-title">
              Schema electronica
            </h2>

            <p>
              Schema prezinta conexiunile dintre
              Raspberry Pi, senzori si motoarele
              haptice ale prototipului.
            </p>
          </div>

         
          {/* IMAGINEA SCHEMEI ELECTRONICE */}

          <figure className="technology-circuit-figure">
            <a
              href={schemaCircuit}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Deschide imaginea schemei electronice la dimensiune completă"
            >
              <img
                src={schemaCircuit}
                alt="Schema electronică a prototipului ASST Vest, cu Raspberry Pi 4, senzori și driverele motoarelor haptice."
                loading="lazy"
                decoding="async"
              />
            </a>

          </figure>


          <p className="technology-caption">
            Schema poate fi explorata interactiv
            sau deschisa separat in Cirkit Designer.
          </p>

          <a
            href="https://app.cirkitdesigner.com/project/6d179b0b-0f0c-4ede-8f1a-53333d54a82f"
            target="_blank"
            rel="noopener noreferrer"
            className="technology-text-link"
          >
            Deschide schema in Cirkit Designer
          </a>

          {/* CONEXIUNI EXTENSIBILE */}
          <details className="technology-connections">
            <summary>
              Vezi pinii si conexiunile componentelor
            </summary>

            <div className="technology-connections-content">

              <h3>1. Senzorii ultrasonici HC-SR04</h3>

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
                Fiecare iesire ECHO necesita
                adaptare de nivel de la 5 V la 3,3 V,
                de exemplu printr-un divizor
                rezistiv adecvat.
              </p>

              <h3>2. VL53L5CX si GY-9255</h3>

              <div
                className="technology-table-wrap"
                role="region"
                aria-label="Conexiuni magistrala I2C"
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
                      <td>VL53L5CX si IMU</td>
                    </tr>
                    <tr>
                      <td>SCL</td>
                      <td>GPIO3 / pin 5</td>
                      <td>VL53L5CX si IMU</td>
                    </tr>
                    <tr>
                      <td>GND</td>
                      <td>GND comun</td>
                      <td>Ambele module</td>
                    </tr>
                    <tr>
                      <td>VCC / VIN</td>
                      <td>Conform modulului</td>
                      <td>Verifica alimentarea</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="technology-connection-note">
                Adrese I2C uzuale: 0x29 pentru VL53L5CX
                si 0x68 pentru IMU. Alimentarea depinde
                de placa breakout folosita; nu toate
                modulele accepta aceeasi tensiune.
              </p>

              <h3>3. Driverele DRV8833</h3>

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
                Propunerea presupune AIN2 si BIN2
                conectate la GND pentru control
                intr-un singur sens, fiecare motor
                fiind conectat intre cele doua iesiri
                ale canalului sau.
              </p>

              <p className="technology-connection-note">
                Fiecare driver are nevoie de alimentare
                VM corespunzatoare motoarelor, GND comun
                si configurarea corecta a semnalului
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
              03 / COMPONENTELE SISTEMULUI
            </span>

            <h2 id="components-title">
              Cum functioneaza fiecare componenta?
            </h2>
          </div>

          {componente.map((componenta) => (
            <article
              className="technology-component"
              key={componenta.id}
              aria-labelledby={`component-${componenta.id}`}
            >
              {/* TEXT - STANGA */}
              <div className="technology-component-text">
                <span className="technology-component-number">
                  {componenta.numar} / {componenta.categorie}
                </span>

                <h3 id={`component-${componenta.id}`}>
                  {componenta.titlu}
                </h3>

                <p>{componenta.descriere}</p>

                <h4>Cum functioneaza?</h4>
                <p>{componenta.functionare}</p>

                <h4>Ce informatie transmite?</h4>
                <p>{componenta.rezultat}</p>
              </div>

              {/* IMAGINE + SPECIFICATII - DREAPTA */}
              <div className="technology-component-aside">
                <figure className="technology-component-figure">
                  {componenta.imagine ? (
                    <img
                      src={componenta.imagine}
                      alt={`Componenta ${componenta.nume}`}
                    />
                  ) : (
                    <div
                      className="technology-image-placeholder"
                      aria-hidden="true"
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
            04 / CODUL SURSA
          </span>

          <h2 id="github-title">
            Exploreaza implementarea software.
          </h2>

          <p>
            Codul sursa contine logica de citire
            a senzorilor, procesarea datelor
            si controlul feedback-ului haptic.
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
              Linkul catre repository va fi adaugat
              dupa publicarea codului.
            </p>
          )}
        </section>

      </div>
    </div>
  );
}

export default Technology;
