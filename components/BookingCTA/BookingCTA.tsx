import styles from "./BookingCTA.module.css";

const benefits = [
  "Persönliche Beratung",
  "Individuelle Designs",
  "Entspannte Atmosphäre",
];

export default function BookingCTA() {
  return (
    <section
      className={styles.section}
      aria-labelledby="booking-cta-title"
    >
      <div
        className={styles.backgroundGlow}
        aria-hidden="true"
      />

      <div
        className={styles.backgroundLines}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <div className={styles.card}>
          <div
            className={styles.decorativeCircle}
            aria-hidden="true"
          >
            <span>G</span>
          </div>

          <div className={styles.content}>
            <span className={styles.eyebrow}>
              Deine persönliche Auszeit
            </span>

            <h2 id="booking-cta-title">
              Bereit für deinen
              <span>nächsten Glow?</span>
            </h2>

            <p>
              Sichere dir deinen Wunschtermin und freue
              dich auf gepflegte Nägel, individuelle
              Beratung und ein Ergebnis, das zu dir passt.
            </p>

            <div className={styles.actions}>
              <a
                className={styles.primaryButton}
                href="/termin"
              >
                Termin anfragen

                <span aria-hidden="true">→</span>
              </a>

              <a
                className={styles.secondaryButton}
                href="#leistungen"
              >
                Leistungen ansehen
              </a>
            </div>
          </div>

          <div className={styles.sideContent}>
            <div className={styles.symbol}>
              <span aria-hidden="true">✦</span>
            </div>

            <ul className={styles.benefits}>
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <span aria-hidden="true">✓</span>
                  {benefit}
                </li>
              ))}
            </ul>

            <div className={styles.note}>
              <span aria-hidden="true">◇</span>

              <p>
                Termine werden persönlich abgestimmt und
                nach Verfügbarkeit bestätigt.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.mobileCard}>
          <span className={styles.mobileLabel}>
            GLOW NAILSTUDIO
          </span>

          <p>
            Schöne Nägel beginnen mit einer persönlichen
            Beratung.
          </p>

          <a href="/termin">
            Jetzt anfragen
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}