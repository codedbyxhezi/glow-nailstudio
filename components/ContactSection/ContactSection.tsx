"use client";

import { useState } from "react";
import styles from "./ContactSection.module.css";

const address = "Pippinplatz 3, 82131 Gauting";

const contactDetails = [
  {
    number: "01",
    label: "Adresse",
    title: "Pippinplatz 3",
    text: "82131 Gauting",
  },
  {
    number: "02",
    label: "Telefon",
    title: "089 45357520",
    text: "Für Termine und persönliche Fragen",
  },
  {
    number: "03",
    label: "Termine",
    title: "Nach Vereinbarung",
    text: "Persönlich, entspannt und ohne Zeitdruck",
  },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="kontakt" className={styles.section}>
      <div className={styles.glowOne} aria-hidden="true" />
      <div className={styles.glowTwo} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            Kontakt & Anfahrt
          </span>

          <h2>
            Dein nächster
            <span>Glow-Moment.</span>
          </h2>

          <p>
            Vereinbare deinen persönlichen Termin im GLOW
            NAILSTUDIO in Gauting. Wir freuen uns darauf, dich
            kennenzulernen.
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.contactColumn}>
            <div className={styles.introCard}>
              <span className={styles.cardLabel}>
                GLOW NAILSTUDIO
              </span>

              <h3>
                Zeit für dich.
                <span>Zeit für schöne Nägel.</span>
              </h3>

              <p>
                Bei uns stehen persönliche Beratung, sorgfältige
                Arbeit und eine entspannte Atmosphäre im Mittelpunkt.
                Ruf uns an und vereinbare deinen individuellen Termin.
              </p>

              <a
                className={styles.primaryButton}
                href="tel:+498945357520"
              >
                Termin vereinbaren
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className={styles.contactList}>
              {contactDetails.map((detail) => (
                <article
                  className={styles.contactCard}
                  key={detail.number}
                >
                  <span className={styles.number}>
                    {detail.number}
                  </span>

                  <div className={styles.contactContent}>
                    <span className={styles.label}>
                      {detail.label}
                    </span>

                    <strong>{detail.title}</strong>
                    <p>{detail.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.locationColumn}>
            <div className={styles.locationCard}>
              <div className={styles.locationTop}>
                <div>
                  <span className={styles.statusDot} />
                  <span>Unser Studio in Gauting</span>
                </div>

                <span className={styles.locationNumber}>01</span>
              </div>

              <div className={styles.locationVisual}>
                <div className={styles.decorativeCircle}>
                  <span>G</span>
                </div>

                <div className={styles.addressBlock}>
                  <span>GLOW NAILSTUDIO</span>

                  <h3>
                    Pippinplatz 3
                    <small>82131 Gauting</small>
                  </h3>

                  <p>
                    Zentral in Gauting gelegen und bequem erreichbar.
                    Die genaue Adresse kannst du direkt kopieren und in
                    deiner bevorzugten Navigations-App verwenden.
                  </p>
                </div>

                <div
                  className={styles.locationLines}
                  aria-hidden="true"
                >
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className={styles.locationBottom}>
                <div>
                  <span>Adresse</span>
                  <strong>{address}</strong>
                </div>

                <button
                  type="button"
                  className={styles.copyButton}
                  onClick={copyAddress}
                >
                  {copied ? "Adresse kopiert" : "Adresse kopieren"}
                  <span aria-hidden="true">
                    {copied ? "✓" : "↗"}
                  </span>
                </button>
              </div>
            </div>

            <div className={styles.hoursCard}>
              <div className={styles.hoursHeading}>
                <span>Öffnungszeiten</span>
                <strong>Termine nach Vereinbarung</strong>
              </div>

              <div className={styles.hours}>
                <div>
                  <span>Mittwoch</span>
                  <strong>ab 09:00 Uhr</strong>
                </div>

                <div>
                  <span>Weitere Termine</span>
                  <strong>nach Absprache</strong>
                </div>
              </div>

              <p>
                Bitte vereinbare deinen Termin vorab, damit wir uns
                ausreichend Zeit für dich nehmen können.
              </p>
            </div>

            <div className={styles.noteCard}>
              <span className={styles.noteIcon} aria-hidden="true">
                ✦
              </span>

              <div>
                <span>Persönliche Betreuung</span>

                <p>
                  Bei Fragen zu Leistungen, Farben oder Designs beraten
                  wir dich gerne vor deinem Termin.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.appointmentBar}>
          <div>
            <span>Bereit für deinen Termin?</span>

            <h3>
              Wir nehmen uns Zeit für dich und deine Wünsche.
            </h3>
          </div>

          <div className={styles.appointmentActions}>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={copyAddress}
            >
              {copied ? "Adresse kopiert" : "Adresse kopieren"}
            </button>

            <a
              className={styles.appointmentButton}
              href="tel:+498945357520"
            >
              Termin vereinbaren
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}