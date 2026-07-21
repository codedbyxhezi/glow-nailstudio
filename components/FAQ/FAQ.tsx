"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";

type FAQItem = {
  question: string;
  answer: string;
};

const faqItems: FAQItem[] = [
  {
    question:
      "Muss ich mich bereits vor dem Termin für ein Design entscheiden?",
    answer:
      "Nein. Du kannst gerne Inspirationen oder Fotos mitbringen. Vor der Behandlung besprechen wir gemeinsam Farbe, Form, Länge und Design und finden eine Variante, die zu deinem Stil und deinen Nägeln passt.",
  },
  {
    question:
      "Wie lange hält eine Shellac- oder Gelbehandlung?",
    answer:
      "Die Haltbarkeit hängt unter anderem vom natürlichen Nagelwachstum, der täglichen Belastung und der richtigen Pflege ab. Bei deinem Termin erklären wir dir, welche Behandlung für deine Nägel besonders geeignet ist.",
  },
  {
    question:
      "Wie früh sollte ich einen Termin vereinbaren?",
    answer:
      "Für deinen Wunschtermin empfiehlt sich eine möglichst frühzeitige Anfrage. Kurzfristige Termine können je nach Auslastung ebenfalls möglich sein.",
  },
  {
    question:
      "Was passiert, wenn ich mich zu meinem Termin verspäte?",
    answer:
      "Bitte gib uns so früh wie möglich Bescheid. Bei einer größeren Verspätung kann es notwendig sein, die Behandlung anzupassen oder einen neuen Termin zu vereinbaren, damit nachfolgende Termine pünktlich beginnen können.",
  },
  {
    question:
      "Kann ich meinen Termin verschieben oder absagen?",
    answer:
      "Ja. Bitte melde dich möglichst frühzeitig telefonisch oder über die angegebenen Kontaktmöglichkeiten. So kann der Termin gegebenenfalls noch neu vergeben werden.",
  },
  {
    question:
      "Kann ich Bilder als Vorlage mitbringen?",
    answer:
      "Sehr gerne. Bilder helfen dabei, deinen gewünschten Stil besser einzuordnen. Je nach Nagelform, Länge und Beschaffenheit passen wir das Design gemeinsam an.",
  },
  {
    question:
      "Welche Behandlung passt zu meinen Nägeln?",
    answer:
      "Das klären wir in einer persönlichen Beratung. Dabei berücksichtigen wir den Zustand deiner Naturnägel, deinen Alltag, deine gewünschte Länge und das gewünschte Ergebnis.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] =
    useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index,
    );
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="faq-title"
    >
      <div
        className={styles.backgroundShape}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <div className={styles.layout}>
          <header className={styles.intro}>
            <span className={styles.eyebrow}>
              Häufige Fragen
            </span>

            <h2 id="faq-title">
              Gut vorbereitet
              <span>zum Termin.</span>
            </h2>

            <p>
              Hier findest du Antworten auf häufige
              Fragen rund um Termin, Behandlung und
              deinen Besuch im GLOW NAILSTUDIO.
            </p>

            <div className={styles.contactCard}>
              <span
                className={styles.contactIcon}
                aria-hidden="true"
              >
                ?
              </span>

              <div>
                <strong>
                  Deine Frage ist nicht dabei?
                </strong>

                <p>
                  Schreib uns gerne und wir helfen dir
                  persönlich weiter.
                </p>
              </div>

              <a href="/termin">
                Frage stellen
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </header>

          <div
            className={styles.faqList}
            aria-label="Häufig gestellte Fragen"
          >
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <article
                  className={`${styles.faqItem} ${
                    isOpen ? styles.openItem : ""
                  }`}
                  key={item.question}
                >
                  <button
                    id={buttonId}
                    className={styles.question}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleItem(index)}
                  >
                    <span className={styles.questionNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className={styles.questionText}>
                      {item.question}
                    </span>

                    <span
                      className={styles.toggleIcon}
                      aria-hidden="true"
                    >
                      <i />
                      <i />
                    </span>
                  </button>

                  <div
                    id={answerId}
                    className={styles.answerWrapper}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles.answer}>
                      <span aria-hidden="true">✦</span>

                      <p>{item.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className={styles.bottomNote}>
          <div>
            <span aria-hidden="true">G</span>
          </div>

          <p>
            Jede Behandlung wird individuell auf deine
            Nägel und deine Wünsche abgestimmt.
          </p>

          <a href="/termin">
            Persönlich beraten lassen
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}