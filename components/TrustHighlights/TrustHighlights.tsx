import styles from "./TrustHighlights.module.css";

const highlights = [
  {
    number: "01",
    symbol: "✦",
    title: "Persönliche Beratung",
    text: "Behandlung, Form und Design werden individuell abgestimmt.",
  },
  {
    number: "02",
    symbol: "◇",
    title: "Sorgfältige Arbeit",
    text: "Jeder Schritt erfolgt ruhig, präzise und mit Liebe zum Detail.",
  },
  {
    number: "03",
    symbol: "◌",
    title: "Individuelle Designs",
    text: "Von klassisch und dezent bis modern und ausdrucksstark.",
  },
  {
    number: "04",
    symbol: "G",
    title: "Entspannte Atmosphäre",
    text: "Eine persönliche Auszeit in einem stilvollen Studioambiente.",
  },
];

export default function TrustHighlights() {
  return (
    <section
      className={styles.section}
      aria-label="Vorteile des GLOW NAILSTUDIOS"
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.headerLabel}>
            GLOW NAILSTUDIO
          </span>

          <span className={styles.headerLine} />

          <p>
            Persönlich. Sorgfältig. Individuell.
          </p>
        </div>

        <div className={styles.grid}>
          {highlights.map((highlight) => (
            <article
              className={styles.card}
              key={highlight.number}
            >
              <div className={styles.cardTop}>
                <span className={styles.number}>
                  {highlight.number}
                </span>

                <span
                  className={styles.symbol}
                  aria-hidden="true"
                >
                  {highlight.symbol}
                </span>
              </div>

              <div className={styles.cardContent}>
                <h2>{highlight.title}</h2>
                <p>{highlight.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.mobileNote}>
          <span aria-hidden="true">✦</span>

          <p>
            Dein Termin wird persönlich auf deine Wünsche
            und deine Nägel abgestimmt.
          </p>
        </div>
      </div>
    </section>
  );
}