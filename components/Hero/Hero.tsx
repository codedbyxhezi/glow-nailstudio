import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div
        className={styles.overlay}
        aria-hidden="true"
      />

      <div className={styles.content}>
        <span className={styles.eyebrow}>
          GLOW NAILSTUDIO · GAUTING
        </span>

        <h1>
          Dein Moment.
          <span>Dein Glow.</span>
        </h1>

        <p>
          Maniküre und Pediküre in Gauting.
        </p>

        <div className={styles.actions}>
          <Link
            className={styles.primaryButton}
            href="/termin"
          >
            Termin vereinbaren
          </Link>

          <Link
            className={styles.secondaryButton}
            href="/#galerie"
          >
            Galerie ansehen
          </Link>
        </div>
      </div>

      <Link
        className={styles.scrollHint}
        href="/#studio"
        aria-label="Weiter zum Studio scrollen"
      >
        <span aria-hidden="true" />
      </Link>
    </section>
  );
}