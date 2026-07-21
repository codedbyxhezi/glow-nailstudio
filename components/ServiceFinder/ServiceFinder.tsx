"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getDefaultServices,
  loadServicesFromStorage,
  SERVICES_STORAGE_KEY,
  SERVICES_UPDATED_EVENT,
  type StudioService,
} from "@/lib/services-data";
import styles from "./ServiceFinder.module.css";

type PreferenceId =
  | "natural"
  | "lasting"
  | "modellage"
  | "design";

type Preference = {
  id: PreferenceId;
  number: string;
  symbol: string;
  title: string;
  text: string;
};

const preferences: Preference[] = [
  {
    id: "natural",
    number: "01",
    symbol: "◇",
    title: "Natürlich & gepflegt",
    text: "Dezente Pflege und ein elegantes, natürliches Ergebnis.",
  },
  {
    id: "lasting",
    number: "02",
    symbol: "◌",
    title: "Langanhaltende Farbe",
    text: "Glänzende Farbe, die deinen Alltag zuverlässig begleitet.",
  },
  {
    id: "modellage",
    number: "03",
    symbol: "✦",
    title: "Stabilität & Länge",
    text: "Mehr Stabilität, eine schöne Form oder zusätzliche Länge.",
  },
  {
    id: "design",
    number: "04",
    symbol: "G",
    title: "Kreatives Design",
    text: "Individuelle Details, Muster, Glitzer oder besondere Akzente.",
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(price);
}

function getMatchScore(
  service: StudioService,
  preference: PreferenceId,
) {
  const searchableText = [
    service.name,
    service.category,
    service.description,
  ]
    .join(" ")
    .toLowerCase();

  let score = service.featured ? 2 : 0;

  if (preference === "natural") {
    if (service.category === "Maniküre") {
      score += 7;
    }

    if (
      searchableText.includes("klassisch") ||
      searchableText.includes("natur") ||
      searchableText.includes("pflege")
    ) {
      score += 5;
    }

    if (
      searchableText.includes("design") ||
      searchableText.includes("modellage")
    ) {
      score -= 2;
    }
  }

  if (preference === "lasting") {
    if (
      searchableText.includes("shellac") ||
      searchableText.includes("gel")
    ) {
      score += 8;
    }

    if (
      searchableText.includes("langanhalt") ||
      searchableText.includes("farbe")
    ) {
      score += 5;
    }
  }

  if (preference === "modellage") {
    if (service.category === "Gel & Modellage") {
      score += 9;
    }

    if (
      searchableText.includes("modellage") ||
      searchableText.includes("verstärkung") ||
      searchableText.includes("stabil")
    ) {
      score += 5;
    }
  }

  if (preference === "design") {
    if (service.category === "Nail Design") {
      score += 10;
    }

    if (
      searchableText.includes("design") ||
      searchableText.includes("glitzer") ||
      searchableText.includes("verzierung")
    ) {
      score += 6;
    }
  }

  return score;
}

function findRecommendation(
  services: StudioService[],
  preference: PreferenceId,
) {
  const activeServices = services.filter(
    (service) => service.active,
  );

  if (activeServices.length === 0) {
    return null;
  }

  return [...activeServices].sort(
    (first, second) => {
      const scoreDifference =
        getMatchScore(second, preference) -
        getMatchScore(first, preference);

      if (scoreDifference !== 0) {
        return scoreDifference;
      }

      if (first.featured !== second.featured) {
        return first.featured ? -1 : 1;
      }

      return first.price - second.price;
    },
  )[0];
}

export default function ServiceFinder() {
  const [services, setServices] = useState<
    StudioService[]
  >(getDefaultServices);

  const [selectedPreference, setSelectedPreference] =
    useState<PreferenceId>("natural");

  useEffect(() => {
    const synchronizeServices = () => {
      setServices(loadServicesFromStorage());
    };

    const handleStorage = (
      event: StorageEvent,
    ) => {
      if (
        event.key === SERVICES_STORAGE_KEY ||
        event.key === null
      ) {
        synchronizeServices();
      }
    };

    synchronizeServices();

    window.addEventListener(
      SERVICES_UPDATED_EVENT,
      synchronizeServices,
    );

    window.addEventListener(
      "storage",
      handleStorage,
    );

    return () => {
      window.removeEventListener(
        SERVICES_UPDATED_EVENT,
        synchronizeServices,
      );

      window.removeEventListener(
        "storage",
        handleStorage,
      );
    };
  }, []);

  const recommendation = useMemo(
    () =>
      findRecommendation(
        services,
        selectedPreference,
      ),
    [selectedPreference, services],
  );

  const selectedOption = preferences.find(
    (preference) =>
      preference.id === selectedPreference,
  );

  return (
    <section
      className={styles.section}
      aria-labelledby="service-finder-title"
    >
      <div
        className={styles.backgroundCircle}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <header className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>
              Behandlungsfinder
            </span>

            <h2 id="service-finder-title">
              Was passt zu
              <span>deinen Nägeln?</span>
            </h2>
          </div>

          <p>
            Wähle aus, was dir besonders wichtig ist.
            Wir zeigen dir eine passende Behandlung aus
            unserem aktuellen Studioangebot.
          </p>
        </header>

        <div className={styles.finder}>
          <div
            className={styles.preferences}
            aria-label="Gewünschtes Behandlungsergebnis"
          >
            {preferences.map((preference) => {
              const isSelected =
                preference.id ===
                selectedPreference;

              return (
                <button
                  type="button"
                  className={`${styles.preference} ${
                    isSelected
                      ? styles.selectedPreference
                      : ""
                  }`}
                  key={preference.id}
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedPreference(
                      preference.id,
                    )
                  }
                >
                  <span
                    className={styles.preferenceNumber}
                  >
                    {preference.number}
                  </span>

                  <span
                    className={styles.preferenceSymbol}
                    aria-hidden="true"
                  >
                    {preference.symbol}
                  </span>

                  <span
                    className={styles.preferenceContent}
                  >
                    <strong>{preference.title}</strong>
                    <small>{preference.text}</small>
                  </span>

                  <span
                    className={styles.selectionMark}
                    aria-hidden="true"
                  >
                    {isSelected ? "✓" : "→"}
                  </span>
                </button>
              );
            })}
          </div>

          <aside
            className={styles.result}
            aria-live="polite"
          >
            {recommendation ? (
              <>
                <div className={styles.resultTop}>
                  <div>
                    <span>Unsere Empfehlung</span>

                    <p>
                      Passend zu „
                      {selectedOption?.title}“
                    </p>
                  </div>

                  <span
                    className={styles.resultSymbol}
                    aria-hidden="true"
                  >
                    ✦
                  </span>
                </div>

                <div className={styles.resultContent}>
                  <span className={styles.category}>
                    {recommendation.category}
                  </span>

                  <h3>{recommendation.name}</h3>

                  <p>
                    {recommendation.description ||
                      "Wir beraten dich persönlich und stimmen die Behandlung auf deine Nägel ab."}
                  </p>
                </div>

                <div className={styles.resultDetails}>
                  <div>
                    <small>Dauer</small>
                    <strong>
                      ca. {recommendation.duration} Min.
                    </strong>
                  </div>

                  <div>
                    <small>Preis</small>
                    <strong>
                      {formatPrice(
                        recommendation.price,
                      )}
                    </strong>
                  </div>
                </div>

                <div className={styles.actions}>
                  <a
                    className={styles.primaryButton}
                    href="/termin"
                  >
                    Behandlung anfragen
                    <span aria-hidden="true">→</span>
                  </a>

                  <a
                    className={styles.secondaryButton}
                    href="#leistungen"
                  >
                    Alle Leistungen
                  </a>
                </div>

                <p className={styles.resultNote}>
                  Die endgültige Behandlung stimmen wir
                  beim Termin persönlich mit dir ab.
                </p>
              </>
            ) : (
              <div className={styles.emptyResult}>
                <span aria-hidden="true">◇</span>

                <h3>
                  Persönliche Beratung erforderlich
                </h3>

                <p>
                  Momentan ist keine öffentliche
                  Behandlung verfügbar. Kontaktiere uns
                  gerne für eine individuelle Beratung.
                </p>

                <a href="/termin">
                  Beratung anfragen
                </a>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}