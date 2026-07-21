import styles from "./StudioIntro.module.css";

const highlights = [
  {
    number: "01",
    title: "Persönlich",
    text: "Individuelle Beratung passend zu deinem Stil und deinen Wünschen.",
  },
  {
    number: "02",
    title: "Hygienisch",
    text: "Saubere Arbeitsweise und sorgfältig vorbereitete Instrumente.",
  },
  {
    number: "03",
    title: "Präzise",
    text: "Professionelle Ergebnisse mit viel Ruhe und Liebe zum Detail.",
  },
];

export default function StudioIntro() {
  return (
    <section id="studio" className={styles.section}>
      <div className={styles.backgroundGlow} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Willkommen bei GLOW</span>

          <h2>
            Ein Ort für Ruhe,
            <span>Schönheit und Details.</span>
          </h2>

          <p>
            Bei GLOW NAILSTUDIO erwartet dich eine entspannte Atmosphäre,
            persönliche Betreuung und professionelle Nagelpflege mitten in
            Gauting.
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.visual}>
            <div className={styles.image} role="img" aria-label="GLOW Nailstudio" />

            <div className={styles.imageBadge}>
              <span>GLOW</span>
              <small>NAILSTUDIO · GAUTING</small>
            </div>

            <div className={styles.ratingCard}>
              <strong>5,0</strong>

              <div>
                <span aria-label="5 von 5 Sternen">★★★★★</span>
                <small>Google Bewertungen</small>
              </div>
            </div>
          </div>

          <div className={styles.contentCard}>
            <span className={styles.cardLabel}>Unser Studio</span>

            <h3>
              Dein persönlicher
              <span>Beauty-Moment.</span>
            </h3>

            <p className={styles.description}>
              Im GLOW NAILSTUDIO steht nicht nur das Ergebnis im Mittelpunkt,
              sondern auch dein gesamtes Erlebnis. Von der persönlichen
              Beratung bis zum letzten Detail nehmen wir uns Zeit für dich.
            </p>

            <div className={styles.highlights}>
              {highlights.map((highlight) => (
                <article className={styles.highlight} key={highlight.number}>
                  <span className={styles.number}>{highlight.number}</span>

                  <div>
                    <h4>{highlight.title}</h4>
                    <p>{highlight.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <a className={styles.button} href="#leistungen">
              Leistungen entdecken
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <div>
            <strong>Maniküre</strong>
            <span>Gepflegte Hände und elegante Nägel</span>
          </div>

          <div>
            <strong>Pediküre</strong>
            <span>Entspannung und professionelle Pflege</span>
          </div>

          <div>
            <strong>Nail Design</strong>
            <span>Individuell, modern und präzise</span>
          </div>
        </div>
      </div>
    </section>
  );
}