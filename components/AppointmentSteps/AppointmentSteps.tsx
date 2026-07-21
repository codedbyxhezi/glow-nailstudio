import styles from "./AppointmentSteps.module.css";

const steps = [
  {
    number: "01",
    title: "Termin anfragen",
    text: "Kontaktiere uns über das Formular oder telefonisch und nenne uns deinen gewünschten Termin.",
    symbol: "◇",
  },
  {
    number: "02",
    title: "Wünsche besprechen",
    text: "Gemeinsam wählen wir Behandlung, Farbe, Form und Design passend zu deinem Stil aus.",
    symbol: "✦",
  },
  {
    number: "03",
    title: "Behandlung genießen",
    text: "Lehne dich zurück und genieße deine persönliche Auszeit in entspannter Studioatmosphäre.",
    symbol: "◌",
  },
  {
    number: "04",
    title: "Mit Glow nach Hause",
    text: "Verlasse das Studio mit gepflegten Nägeln und einem Ergebnis, das perfekt zu dir passt.",
    symbol: "→",
  },
];

export default function AppointmentSteps() {
  return (
    <section
      className={styles.section}
      aria-labelledby="appointment-steps-title"
    >
      <div
        className={styles.backgroundDecoration}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <header className={styles.heading}>
          <div className={styles.headingTitle}>
            <span className={styles.eyebrow}>
              Dein Besuch bei uns
            </span>

            <h2 id="appointment-steps-title">
              Dein Weg zu
              <span>perfekten Nägeln.</span>
            </h2>
          </div>

          <div className={styles.headingContent}>
            <p>
              Von der ersten Anfrage bis zum fertigen
              Ergebnis begleiten wir dich persönlich,
              unkompliziert und mit viel Liebe zum Detail.
            </p>

            <a href="/termin">
              Termin vereinbaren
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </header>

        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li
              className={styles.step}
              key={step.number}
            >
              <div className={styles.stepTop}>
                <span className={styles.stepNumber}>
                  {step.number}
                </span>

                <span
                  className={styles.stepSymbol}
                  aria-hidden="true"
                >
                  {step.symbol}
                </span>
              </div>

              <div className={styles.stepContent}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>

              {index < steps.length - 1 && (
                <span
                  className={styles.connector}
                  aria-hidden="true"
                >
                  <i />
                  <b>→</b>
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className={styles.bottomCard}>
          <div className={styles.bottomIcon}>
            <span aria-hidden="true">G</span>
          </div>

          <div className={styles.bottomText}>
            <span>Persönliche Beratung</span>

            <h3>
              Noch unsicher, welche Behandlung zu dir
              passt?
            </h3>

            <p>
              Wir beraten dich gerne und finden gemeinsam
              die passende Behandlung für deine Nägel.
            </p>
          </div>

          <a href="/termin">
            Beratung anfragen
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}