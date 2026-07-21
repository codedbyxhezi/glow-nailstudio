"use client";

import Link from "next/link";
import {
  type FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  getDefaultServices,
  loadServicesFromStorage,
  SERVICES_STORAGE_KEY,
  SERVICES_UPDATED_EVENT,
  type StudioService,
} from "@/lib/services-data";
import styles from "./BookingPage.module.css";

type ContactMethod = "Telefon" | "E-Mail";

type BookingFormState = {
  name: string;
  email: string;
  phone: string;
  serviceId: string;
  date: string;
  time: string;
  contactMethod: ContactMethod;
  message: string;
  consent: boolean;
};

type BookingConfirmation = {
  reference: string;
  name: string;
  service: string;
  date: string;
  time: string;
  contactMethod: ContactMethod;
};

const initialForm: BookingFormState = {
  name: "",
  email: "",
  phone: "",
  serviceId: "",
  date: "",
  time: "",
  contactMethod: "Telefon",
  message: "",
  consent: false,
};

const timeOptions = [
  "Vormittags · 09:00–12:00 Uhr",
  "Mittags · 12:00–15:00 Uhr",
  "Nachmittags · 15:00–18:00 Uhr",
  "Abends · ab 18:00 Uhr",
  "Zeitlich flexibel",
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(price);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

function createReference() {
  const randomNumber = Math.floor(
    1000 + Math.random() * 9000,
  );

  return `GLOW-${randomNumber}`;
}

export default function BookingPage() {
  const [services, setServices] = useState<
    StudioService[]
  >(getDefaultServices);

  const [form, setForm] =
    useState<BookingFormState>(initialForm);

  const [minimumDate, setMinimumDate] =
    useState("");

  const [message, setMessage] = useState("");

  const [confirmation, setConfirmation] =
    useState<BookingConfirmation | null>(null);

  const queryWasRead = useRef(false);

  useEffect(() => {
    const currentDate = new Date();

    const year = currentDate.getFullYear();
    const month = String(
      currentDate.getMonth() + 1,
    ).padStart(2, "0");

    const day = String(
      currentDate.getDate(),
    ).padStart(2, "0");

    setMinimumDate(`${year}-${month}-${day}`);
  }, []);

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

  const activeServices = useMemo(() => {
    return services
      .filter((service) => service.active)
      .sort((first, second) => {
        if (first.featured !== second.featured) {
          return first.featured ? -1 : 1;
        }

        return first.name.localeCompare(
          second.name,
          "de",
        );
      });
  }, [services]);

  useEffect(() => {
    if (
      queryWasRead.current ||
      activeServices.length === 0
    ) {
      return;
    }

    queryWasRead.current = true;

    const searchParameters =
      new URLSearchParams(window.location.search);

    const requestedService =
      searchParameters.get("service");

    if (!requestedService) {
      return;
    }

    const serviceExists = activeServices.some(
      (service) =>
        String(service.id) === requestedService,
    );

    if (serviceExists) {
      setForm((current) => ({
        ...current,
        serviceId: requestedService,
      }));
    }
  }, [activeServices]);

  const selectedService = useMemo(() => {
    return activeServices.find(
      (service) =>
        String(service.id) === form.serviceId,
    );
  }, [activeServices, form.serviceId]);

  const updateForm = <
    Field extends keyof BookingFormState,
  >(
    field: Field,
    value: BookingFormState[Field],
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.date ||
      !form.time
    ) {
      setMessage(
        "Bitte fülle alle markierten Pflichtfelder aus.",
      );

      return;
    }

    if (!form.consent) {
      setMessage(
        "Bitte bestätige die Verwendung deiner Angaben zur Bearbeitung der Anfrage.",
      );

      return;
    }

    setConfirmation({
      reference: createReference(),
      name: form.name.trim(),
      service:
        selectedService?.name ??
        "Persönliche Beratung",
      date: formatDate(form.date),
      time: form.time,
      contactMethod: form.contactMethod,
    });

    setForm(initialForm);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const createAnotherRequest = () => {
    setConfirmation(null);
    setMessage("");
  };

  return (
    <section
      className={styles.page}
      aria-labelledby="booking-page-title"
    >
      <div
        className={styles.backgroundCircle}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <div className={styles.topNavigation}>
          <Link href="/" className={styles.backLink}>
            <span aria-hidden="true">←</span>
            Zurück zur Startseite
          </Link>

          <span className={styles.secureNote}>
            <i aria-hidden="true" />
            Unverbindliche Terminanfrage
          </span>
        </div>

        <header className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>
              Online-Terminanfrage
            </span>

            <h1 id="booking-page-title">
              Dein Wunschtermin
              <span>beginnt hier.</span>
            </h1>
          </div>

          <div className={styles.headingText}>
            <p>
              Wähle deine gewünschte Behandlung und
              teile uns mit, wann du Zeit hast. Wir
              prüfen die Verfügbarkeit und melden uns
              persönlich bei dir.
            </p>

            <div className={styles.headingNotice}>
              <span aria-hidden="true">i</span>

              <p>
                Die Anfrage ist noch keine verbindliche
                Terminbestätigung.
              </p>
            </div>
          </div>
        </header>

        <div className={styles.layout}>
          <aside className={styles.information}>
            <div className={styles.informationHeader}>
              <span>GLOW NAILSTUDIO</span>

              <div aria-hidden="true">G</div>
            </div>

            <div className={styles.informationIntro}>
              <span>Deine persönliche Auszeit</span>

              <h2>
                Wir nehmen uns Zeit für deine Wünsche.
              </h2>

              <p>
                Behandlung, Form, Farbe und Design
                werden persönlich auf deine Nägel und
                deinen Stil abgestimmt.
              </p>
            </div>

            <div className={styles.steps}>
              <article>
                <span>01</span>

                <div>
                  <strong>Anfrage ausfüllen</strong>
                  <p>
                    Behandlung und Wunschtermin
                    auswählen.
                  </p>
                </div>
              </article>

              <article>
                <span>02</span>

                <div>
                  <strong>Rückmeldung erhalten</strong>
                  <p>
                    Wir prüfen den Termin und melden
                    uns persönlich.
                  </p>
                </div>
              </article>

              <article>
                <span>03</span>

                <div>
                  <strong>Termin genießen</strong>
                  <p>
                    Entspannen und mit deinem neuen
                    Glow nach Hause gehen.
                  </p>
                </div>
              </article>
            </div>

            <div className={styles.studioNote}>
              <span aria-hidden="true">◇</span>

              <div>
                <small>GLOW NAILSTUDIO</small>
                <strong>Gauting</strong>
                <p>
                  Die genaue Uhrzeit wird nach der
                  Anfrage persönlich bestätigt.
                </p>
              </div>
            </div>
          </aside>

          <div className={styles.formCard}>
            {confirmation ? (
              <div
                className={styles.confirmation}
                role="status"
                aria-live="polite"
              >
                <div
                  className={styles.successIcon}
                  aria-hidden="true"
                >
                  ✓
                </div>

                <span className={styles.successLabel}>
                  Anfrage aufgenommen
                </span>

                <h2>
                  Vielen Dank, {confirmation.name}.
                </h2>

                <p>
                  Deine Anfrage wurde für die
                  Präsentation erfolgreich erfasst.
                </p>

                <div
                  className={
                    styles.confirmationDetails
                  }
                >
                  <div>
                    <small>Anfragenummer</small>
                    <strong>
                      {confirmation.reference}
                    </strong>
                  </div>

                  <div>
                    <small>Behandlung</small>
                    <strong>
                      {confirmation.service}
                    </strong>
                  </div>

                  <div>
                    <small>Wunschtermin</small>
                    <strong>
                      {confirmation.date}
                    </strong>
                  </div>

                  <div>
                    <small>Zeitraum</small>
                    <strong>
                      {confirmation.time}
                    </strong>
                  </div>

                  <div>
                    <small>Rückmeldung</small>
                    <strong>
                      {confirmation.contactMethod}
                    </strong>
                  </div>
                </div>

                <div className={styles.demoMessage}>
                  <span aria-hidden="true">i</span>

                  <p>
                    In der Frontend-Präsentation wird
                    noch keine echte Nachricht
                    verschickt.
                  </p>
                </div>

                <button
                  type="button"
                  className={styles.anotherButton}
                  onClick={createAnotherRequest}
                >
                  Weitere Anfrage erstellen
                  <span aria-hidden="true">→</span>
                </button>

                <Link
                  href="/"
                  className={styles.homeLink}
                >
                  Zur Startseite
                </Link>
              </div>
            ) : (
              <>
                <div className={styles.formHeader}>
                  <div>
                    <span>Terminanfrage</span>
                    <h2>
                      Wie dürfen wir dir helfen?
                    </h2>
                  </div>

                  <span
                    className={styles.formSymbol}
                    aria-hidden="true"
                  >
                    ✦
                  </span>
                </div>

                <form
                  className={styles.form}
                  onSubmit={handleSubmit}
                >
                  <div className={styles.formGrid}>
                    <label className={styles.field}>
                      <span>
                        Vor- und Nachname
                        <b>*</b>
                      </span>

                      <input
                        type="text"
                        autoComplete="name"
                        placeholder="Dein Name"
                        value={form.name}
                        onChange={(event) =>
                          updateForm(
                            "name",
                            event.target.value,
                          )
                        }
                        required
                      />
                    </label>

                    <label className={styles.field}>
                      <span>
                        Telefonnummer
                        <b>*</b>
                      </span>

                      <input
                        type="tel"
                        autoComplete="tel"
                        placeholder="+49 ..."
                        value={form.phone}
                        onChange={(event) =>
                          updateForm(
                            "phone",
                            event.target.value,
                          )
                        }
                        required
                      />
                    </label>
                  </div>

                  <label className={styles.field}>
                    <span>
                      E-Mail-Adresse
                      <b>*</b>
                    </span>

                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="name@beispiel.de"
                      value={form.email}
                      onChange={(event) =>
                        updateForm(
                          "email",
                          event.target.value,
                        )
                      }
                      required
                    />
                  </label>

                  <label className={styles.field}>
                    <span>
                      Gewünschte Behandlung
                    </span>

                    <select
                      value={form.serviceId}
                      onChange={(event) =>
                        updateForm(
                          "serviceId",
                          event.target.value,
                        )
                      }
                    >
                      <option value="">
                        Persönliche Beratung
                      </option>

                      {activeServices.map(
                        (service) => (
                          <option
                            value={String(
                              service.id,
                            )}
                            key={service.id}
                          >
                            {service.name} –{" "}
                            {formatPrice(
                              service.price,
                            )}
                          </option>
                        ),
                      )}
                    </select>
                  </label>

                  {selectedService && (
                    <div
                      className={
                        styles.servicePreview
                      }
                    >
                      <span aria-hidden="true">
                        ✦
                      </span>

                      <div>
                        <strong>
                          {selectedService.name}
                        </strong>

                        <p>
                          ca.{" "}
                          {selectedService.duration}{" "}
                          Minuten ·{" "}
                          {formatPrice(
                            selectedService.price,
                          )}
                        </p>
                      </div>

                      {selectedService.featured && (
                        <small>Highlight</small>
                      )}
                    </div>
                  )}

                  <div className={styles.formGrid}>
                    <label className={styles.field}>
                      <span>
                        Wunschdatum
                        <b>*</b>
                      </span>

                      <input
                        type="date"
                        min={minimumDate}
                        value={form.date}
                        onChange={(event) =>
                          updateForm(
                            "date",
                            event.target.value,
                          )
                        }
                        required
                      />
                    </label>

                    <label className={styles.field}>
                      <span>
                        Bevorzugte Uhrzeit
                        <b>*</b>
                      </span>

                      <select
                        value={form.time}
                        onChange={(event) =>
                          updateForm(
                            "time",
                            event.target.value,
                          )
                        }
                        required
                      >
                        <option value="">
                          Zeitraum auswählen
                        </option>

                        {timeOptions.map((time) => (
                          <option
                            value={time}
                            key={time}
                          >
                            {time}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <fieldset
                    className={styles.contactMethod}
                  >
                    <legend>
                      Wie dürfen wir uns melden?
                    </legend>

                    <div>
                      <label>
                        <input
                          type="radio"
                          name="contactMethod"
                          checked={
                            form.contactMethod ===
                            "Telefon"
                          }
                          onChange={() =>
                            updateForm(
                              "contactMethod",
                              "Telefon",
                            )
                          }
                        />

                        <span aria-hidden="true" />

                        <div>
                          <strong>Telefon</strong>
                          <small>
                            Persönlicher Rückruf
                          </small>
                        </div>
                      </label>

                      <label>
                        <input
                          type="radio"
                          name="contactMethod"
                          checked={
                            form.contactMethod ===
                            "E-Mail"
                          }
                          onChange={() =>
                            updateForm(
                              "contactMethod",
                              "E-Mail",
                            )
                          }
                        />

                        <span aria-hidden="true" />

                        <div>
                          <strong>E-Mail</strong>
                          <small>
                            Schriftliche Rückmeldung
                          </small>
                        </div>
                      </label>
                    </div>
                  </fieldset>

                  <label className={styles.field}>
                    <span>
                      Wünsche oder Nachricht
                    </span>

                    <textarea
                      rows={5}
                      maxLength={500}
                      placeholder="Erzähle uns etwas über dein gewünschtes Design, deine Nagellänge oder besondere Wünsche."
                      value={form.message}
                      onChange={(event) =>
                        updateForm(
                          "message",
                          event.target.value,
                        )
                      }
                    />

                    <small
                      className={
                        styles.characterCount
                      }
                    >
                      {form.message.length}/500
                      Zeichen
                    </small>
                  </label>

                  <label className={styles.consent}>
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(event) =>
                        updateForm(
                          "consent",
                          event.target.checked,
                        )
                      }
                    />

                    <span
                      className={styles.checkbox}
                      aria-hidden="true"
                    >
                      ✓
                    </span>

                    <p>
                      Ich stimme zu, dass meine Angaben
                      zur Bearbeitung der
                      Terminanfrage verwendet werden.
                    </p>
                  </label>

                  {message && (
                    <p
                      className={styles.formMessage}
                      role="alert"
                    >
                      <span aria-hidden="true">!</span>
                      {message}
                    </p>
                  )}

                  <button
                    className={styles.submitButton}
                    type="submit"
                  >
                    <span>
                      <small>
                        Unverbindliche Anfrage
                      </small>

                      Termin anfragen
                    </span>

                    <span aria-hidden="true">→</span>
                  </button>

                  <p className={styles.formNote}>
                    Mit dem Absenden wird noch kein
                    verbindlicher Termin gebucht.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}