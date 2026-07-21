import styles from "./Footer.module.css";

const navigation = [
  { label: "Studio", href: "#studio" },
  { label: "Leistungen", href: "#leistungen" },
  { label: "Galerie", href: "#galerie" },
  { label: "Bewertungen", href: "#bewertungen" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.brand}>
            <a
              className={styles.logo}
              href="#top"
              aria-label="GLOW NAILSTUDIO Startseite"
            >
              <span className={styles.logoMark}>G</span>

              <span className={styles.logoText}>
                <strong>GLOW</strong>
                <small>NAILSTUDIO</small>
              </span>
            </a>

            <p>
              Professionelle Nagelpflege, persönliche Beratung und
              entspannte Beauty-Momente im Herzen von Gauting.
            </p>

            <a className={styles.appointmentButton} href="/termin">
              Termin vereinbaren
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className={styles.column}>
            <span className={styles.columnLabel}>Navigation</span>

            <nav aria-label="Footer Navigation">
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>

          <div className={styles.column}>
            <span className={styles.columnLabel}>Kontakt</span>

            <div className={styles.contactList}>
              <div>
                <small>Adresse</small>
                <strong>Pippinplatz 3</strong>
                <span>82131 Gauting</span>
              </div>

              <div>
                <small>Telefon</small>

                <a href="tel:+498945357520">
                  089 45357520
                </a>
              </div>

              <div>
                <small>Termine</small>
                <span>Nach Vereinbarung</span>
              </div>
            </div>
          </div>

          <div className={styles.highlightCard}>
            <span className={styles.highlightLabel}>
              Dein Glow-Moment
            </span>

            <h3>
              Zeit für schöne
              <span>Nägel.</span>
            </h3>

            <p>
              Wir nehmen uns Zeit für deine Wünsche und beraten dich
              persönlich.
            </p>

            <a href="/termin">
              Kontakt aufnehmen
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <p>
            © {currentYear} GLOW NAILSTUDIO. Alle Rechte vorbehalten.
          </p>

          <div className={styles.legal}>
            <a href="/impressum">Impressum</a>
            <a href="/datenschutz">Datenschutz</a>
            <a href="/admin/login">Login</a>
          </div>

        </div>
      </div>
    </footer>
  );
}