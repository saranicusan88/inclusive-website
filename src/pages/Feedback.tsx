
import { useState } from "react";
import "../styles/Feedback.css";

// Formspree
const FORM_ENDPOINT = "https://formspree.io/f/xwlbwqgq";

function Feedback() {
  // Status trimitere
  const [status, setStatus] = useState("idle");

  // Trimitere formular
  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!FORM_ENDPOINT) {
      setStatus("not-configured");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Trimiterea mesajului a eșuat");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="feedback-page">
      <div className="feedback-container">

        {/* Introducere */}
        <div className="feedback-intro">
          <span className="feedback-eyebrow">
            PĂREREA TA CONTEAZĂ
          </span>

          <h1>Ajută-ne să îmbunătățim <span>ASST Vest.</span></h1>

          <p>
            ASST Vest este un prototip în dezvoltare.
            Opinia ta ne poate ajuta să îl îmbunătățim
            și să îl facem mai accesibil.
          </p>
        </div>

        {/* Formular */}
        <form
          className="feedback-form"
          onSubmit={handleSubmit}
          aria-labelledby="feedback-form-title"
        >
          <h2 id="feedback-form-title">
            Spune-ne ce crezi
          </h2>

          <p className="feedback-hint">
            Câmpurile marcate cu * sunt obligatorii.
          </p>

          {/* Nume */}
          <div className="feedback-field">
            <label htmlFor="feedback-name">
              Nume (opțional)
            </label>

            <input
              id="feedback-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Numele tău"
            />
          </div>

          {/* Email */}
          <div className="feedback-field">
            <label htmlFor="feedback-email">
              E-mail (opțional)
            </label>

            <input
              id="feedback-email"
              name="email"
              type="email"
              autoComplete="email"
              aria-describedby="email-help"
              placeholder="exemplu@email.com"
            />

            <small id="email-help">
              Completează doar dacă dorești să te contactăm.
            </small>
          </div>

          {/* Categorie */}
          <div className="feedback-field">
            <label htmlFor="feedback-type">
              Categoria mesajului *
            </label>

            <select
              id="feedback-type"
              name="category"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Selectează o categorie
              </option>

              <option value="accessibility">
                Accesibilitatea site-ului
              </option>

              <option value="prototype">
                Funcționalitatea vestei
              </option>

              <option value="suggestion">
                Sugestii și îmbunătățiri
              </option>

              <option value="other">
                Altceva
              </option>
            </select>
          </div>

          {/* Mesaj */}
          <div className="feedback-field">
            <label htmlFor="feedback-message">
              Mesajul tău *
            </label>

            <textarea
              id="feedback-message"
              name="message"
              rows="6"
              minLength="10"
              required
              aria-describedby="message-help"
              placeholder="Spune-ne ce părere ai..."
            />

            <small id="message-help">
              Minimum 10 caractere. Nu include date sensibile.
            </small>
          </div>

          {/* Confidentialitate */}
          <div className="feedback-privacy">

            <h3>Protecția datelor personale</h3>

            <p>
              Folosim categoria și mesajul trimis pentru
              a analiza sugestiile și pentru a îmbunătăți
              prototipul ASST Vest.
            </p>

            <p>
              Numele și adresa de e-mail sunt opționale.
              Dacă le completezi, le putem folosi pentru
              a-ți răspunde. Mesajele sunt procesate
              prin serviciul Formspree.
            </p>

            {/* Detalii GDPR */}
            <details className="privacy-details">
              <summary>
                Mai multe informații despre datele personale
              </summary>

              <div className="privacy-content">

                <p>
                  <strong>Responsabil pentru date:</strong>{" "}
                  Nicușan Sara
                </p>

                <p>
                  <strong>Contact:</strong>{" "}
                  nicusansara887@gmail.com
                </p>

                <p>
                  <strong>Date colectate:</strong>{" "}
                  categoria mesajului, mesajul și,
                  opțional, numele și adresa de e-mail.
                </p>

                <p>
                  <strong>Scop:</strong>{" "}
                  analizarea sugestiilor, îmbunătățirea
                  proiectului ASST Vest și, dacă este
                  cazul, transmiterea unui răspuns.
                </p>

                <p>
                  <strong>Furnizor:</strong>{" "}
                  Formspree, un serviciu extern
                  utilizat pentru primirea și
                  stocarea mesajelor.
                  Acesta utilizează infrastructură
                  găzduită în Statele Unite.
                </p>

                <p>
                  <strong>Drepturile tale:</strong>{" "}
                  În condițiile Regulamentului general privind protecția datelor (RGPD), poți solicita
                  accesul la date, rectificarea,
                  ștergerea sau restricționarea
                  prelucrării și poți exercita
                  celelalte drepturi aplicabile.
                  Ai și dreptul de a depune o plângere
                  la autoritatea competentă.
                </p>

                <p>
                  Informații despre aceste drepturi
                  sunt disponibile pe{" "}
                  <a
                    href="https://www.dataprotection.ro/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    site-ul ANSPDCP
                  </a>.
                </p>

              </div>
            </details>
          </div>

          {/* Buton trimitere */}
          <button
            className="feedback-submit"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending"
              ? "Se trimite..."
              : "Trimite mesajul"}
          </button>

          {/* Mesaje status */}
          {status === "success" && (
            <p className="feedback-status success" role="status">
              Mesajul a fost trimis cu succes!
              Îți mulțumim pentru contribuție.
            </p>
          )}

          {status === "error" && (
            <p className="feedback-status error" role="alert">
              A apărut o problemă la trimitere.
              Încearcă din nou.
            </p>
          )}

          {status === "not-configured" && (
            <p className="feedback-status error" role="alert">
              Formularul nu este încă conectat la
              un serviciu de colectare.
              Mesajul nu a fost trimis.
            </p>
          )}
        </form>

      </div>
    </section>
  );
}

export default Feedback;
