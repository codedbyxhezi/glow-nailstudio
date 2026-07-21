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
import styles from "./Services.module.css";

function formatPrice(price: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(price);
}

export default function Services() {
  const [services, setServices] = useState<
    StudioService[]
  >(getDefaultServices);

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
      "storage",
      handleStorage,
    );

    window.addEventListener(
      SERVICES_UPDATED_EVENT,
      synchronizeServices,
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage,
      );

      window.removeEventListener(
        SERVICES_UPDATED_EVENT,
        synchronizeServices,
      );
    };
  }, []);

  const visibleServices = useMemo(() => {
    return services
      .filter((service) => service.active)
      .sort((first, second) => {
        if (
          first.featured === second.featured
        ) {
          return first.id - second.id;
        }

        return first.featured ? -1 : 1;
      });
  }, [services]);

  return (
    <section
      className={styles.section}
      id="leistungen"
    >
      <div
        className={styles.backgroundGlow}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <header className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>
              Leistungen & Preise
            </span>

            <h2>
              Schönheit bis in
              <span>die Fingerspitzen.</span>
            </h2>
          </div>

          <div className={styles.headingText}>
            <p>
              Entdecke unsere Behandlungen für
              gepflegte Hände, schöne Nägel und
              individuelle Designs.
            </p>

            <a href="/termin">
              Termin anfragen
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </header>

        {visibleServices.length > 0 ? (
          <div className={styles.grid}>
            {visibleServices.map(
              (service, index) => (
                <article
                  className={`${styles.card} ${
                    service.featured
                      ? styles.featuredCard
                      : ""
                  }`}
                  key={service.id}
                >
                  <div className={styles.cardTop}>
                    <span
                      className={styles.number}
                    >
                      {String(index + 1).padStart(
                        2,
                        "0",
                      )}
                    </span>

                    <div className={styles.badges}>
                      {service.featured && (
                        <span
                          className={
                            styles.highlightBadge
                          }
                        >
                          ✦ Highlight
                        </span>
                      )}

                      <span
                        className={
                          styles.category
                        }
                      >
                        {service.category}
                      </span>
                    </div>
                  </div>

                  <div className={styles.cardContent}>
                    <h3>{service.name}</h3>

                    <p>
                      {service.description ||
                        "Weitere Informationen erhältst du bei der persönlichen Beratung."}
                    </p>
                  </div>

                  <div className={styles.cardBottom}>
                    <div className={styles.duration}>
                      <small>Dauer</small>

                      <strong>
                        ca. {service.duration} Min.
                      </strong>
                    </div>

                    <div className={styles.price}>
                      <small>Preis</small>

                      <strong>
                        {formatPrice(
                          service.price,
                        )}
                      </strong>
                    </div>
                  </div>

                  <a
                    className={styles.cardLink}
                    href="/termin"
                    aria-label={`${service.name} anfragen`}
                  >
                    Termin anfragen
                    <span aria-hidden="true">→</span>
                  </a>
                </article>
              ),
            )}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <span aria-hidden="true">✦</span>

            <h3>
              Leistungen werden aktualisiert
            </h3>

            <p>
              Momentan sind keine öffentlichen
              Leistungen freigeschaltet.
            </p>

            <a href="/termin">
              Persönlich anfragen
            </a>
          </div>
        )}

        <div className={styles.notice}>
          <span aria-hidden="true">i</span>

          <p>
            Die Preise können je nach Aufwand,
            Nagellänge und gewünschtem Design
            variieren. Den endgültigen Preis stimmen
            wir vor der Behandlung persönlich ab.
          </p>
        </div>
      </div>
    </section>
  );
}