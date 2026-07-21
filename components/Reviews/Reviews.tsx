"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";
import styles from "./Reviews.module.css";

const reviews = [
  {
    name: "Lena Kaestner",
    date: "vor 2 Wochen",
    text: "Ich war heute zum ersten Mal hier und bin total begeistert! Anny ist unglaublich freundlich und nimmt sich viel Zeit für eine individuelle Beratung.",
  },
  {
    name: "Lea Moschella",
    date: "vor einem Monat",
    text: "Sehr liebe und freundliche junge Dame. Sie arbeitet sehr fachlich und man kann sich während der Behandlung wunderbar mit ihr unterhalten.",
  },
  {
    name: "Ardiana Durmishaj",
    date: "vor 2 Monaten",
    text: "Wunderschönes Studio mit einer total angenehmen Atmosphäre. Die Arbeit ist sehr sauber und professionell. Man merkt direkt, wie viel Mühe und Liebe dahintersteckt.",
  },
  {
    name: "Atdhedona Zuka",
    date: "vor einem Monat",
    text: "Wunderschöne Arbeit! Unglaublich freundlich und herzlich. Die Arbeit ist sehr hygienisch und professionell. Ich bin jedes Mal mehr als zufrieden.",
  },
  {
    name: "Reignheiður Ericsdottir",
    date: "vor einem Monat",
    text: "Bin begeistert! Die Pediküre und Maniküre waren perfekt. Sehr nette Chefin und ein sehr ansprechendes Studio. Vielen Dank, ich komme wieder.",
  },
  {
    name: "Bettina Müller",
    date: "vor 2 Monaten",
    text: "Sehr empfehlenswerte Neueröffnung in Gauting. Anny ist sehr freundlich und die Atmosphäre warm und einladend. Auch die Nägel sind top.",
  },
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === 0 ? reviews.length - 1 : current - 1,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === reviews.length - 1 ? 0 : current + 1,
    );
  }, []);

  useEffect(() => {
    if (paused) {
      return;
    }

    const interval = window.setInterval(() => {
      showNext();
    }, 10000);

    return () => {
      window.clearInterval(interval);
    };
  }, [paused, showNext]);

  const previousIndex =
    activeIndex === 0 ? reviews.length - 1 : activeIndex - 1;

  const nextIndex =
    activeIndex === reviews.length - 1 ? 0 : activeIndex + 1;

  return (
    <section id="bewertungen" className={styles.section}>
      <div className={styles.glowOne} aria-hidden="true" />
      <div className={styles.glowTwo} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.heading}>
          <div className={styles.headingCopy}>
            <span className={styles.eyebrow}>
              Stimmen unserer Kundinnen
            </span>

            <h2>
              Erfahrungen, die
              <span>für sich sprechen.</span>
            </h2>
          </div>

          <div className={styles.rating}>
            <strong>5,0</strong>

            <div>
              <span aria-label="5 von 5 Sternen">
                ★★★★★
              </span>

              <p>Basierend auf Google Rezensionen</p>
            </div>
          </div>
        </div>

        <div
          className={styles.slider}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <article className={`${styles.card} ${styles.sideCard}`}>
            <div className={styles.cardTop}>
              <div className={styles.avatar}>
                {reviews[previousIndex].name.charAt(0)}
              </div>

              <div className={styles.person}>
                <strong>{reviews[previousIndex].name}</strong>
                <span>{reviews[previousIndex].date}</span>
              </div>
            </div>

            <div
              className={styles.stars}
              aria-label="5 von 5 Sternen"
            >
              ★★★★★
            </div>

            <p>{reviews[previousIndex].text}</p>
          </article>

          <article className={`${styles.card} ${styles.activeCard}`}>
            <div className={styles.quote} aria-hidden="true">
              “
            </div>

            <div className={styles.cardTop}>
              <div className={styles.avatar}>
                {reviews[activeIndex].name.charAt(0)}
              </div>

              <div className={styles.person}>
                <strong>{reviews[activeIndex].name}</strong>
                <span>{reviews[activeIndex].date}</span>
              </div>

              <span className={styles.google}>Google</span>
            </div>

            <div
              className={styles.stars}
              aria-label="5 von 5 Sternen"
            >
              ★★★★★
            </div>

            <p>{reviews[activeIndex].text}</p>

            <div className={styles.verified}>
              <span aria-hidden="true">✓</span>
              Öffentliche Google Rezension
            </div>
          </article>

          <article className={`${styles.card} ${styles.sideCard}`}>
            <div className={styles.cardTop}>
              <div className={styles.avatar}>
                {reviews[nextIndex].name.charAt(0)}
              </div>

              <div className={styles.person}>
                <strong>{reviews[nextIndex].name}</strong>
                <span>{reviews[nextIndex].date}</span>
              </div>
            </div>

            <div
              className={styles.stars}
              aria-label="5 von 5 Sternen"
            >
              ★★★★★
            </div>

            <p>{reviews[nextIndex].text}</p>
          </article>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Vorherige Bewertung"
          >
            <span aria-hidden="true">←</span>
          </button>

          <div className={styles.dots}>
            {reviews.map((review, index) => (
              <button
                type="button"
                key={review.name}
                className={
                  index === activeIndex
                    ? styles.activeDot
                    : undefined
                }
                onClick={() => setActiveIndex(index)}
                aria-label={`Bewertung ${index + 1} anzeigen`}
                aria-current={
                  index === activeIndex ? "true" : undefined
                }
              />
            ))}
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Nächste Bewertung"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className={styles.bottomBar}>
          <div className={styles.bottomRating}>
            <span className={styles.bottomNumber}>5,0</span>

            <div>
              <span aria-label="5 von 5 Sternen">
                ★★★★★
              </span>
              <small>Google Bewertung</small>
            </div>
          </div>

          <p>
            Vielen Dank an alle Kundinnen und Kunden, die ihre
            Erfahrungen mit GLOW NAILSTUDIO teilen.
          </p>

          <a
            href="https://www.google.com/search?q=GLOW+NAILSTUDIO+Gauting"
            target="_blank"
            rel="noreferrer"
          >
            Alle Bewertungen ansehen
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}