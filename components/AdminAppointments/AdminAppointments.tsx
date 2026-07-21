"use client";

import Link from "next/link";
import {
  FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";
import styles from "./AdminAppointments.module.css";

type AppointmentStatus =
  | "Bestätigt"
  | "Angefragt"
  | "Abgesagt";

type Appointment = {
  id: number;
  date: string;
  time: string;
  customer: string;
  phone: string;
  service: string;
  duration: number;
  status: AppointmentStatus;
  notes: string;
};

type AppointmentForm = {
  date: string;
  time: string;
  customer: string;
  phone: string;
  service: string;
  duration: string;
  notes: string;
};

const services = [
  "Maniküre",
  "Shellac",
  "Gelmodellage",
  "Naturnagelverstärkung",
  "Nail Design",
  "Pediküre",
  "Auffüllen",
];

const initialAppointments: Appointment[] = [
  {
    id: 1,
    date: "2026-07-22",
    time: "09:00",
    customer: "Lena Kaestner",
    phone: "0176 12345678",
    service: "Maniküre & Shellac",
    duration: 60,
    status: "Bestätigt",
    notes: "Nude-Ton mit feinem Glitzer.",
  },
  {
    id: 2,
    date: "2026-07-22",
    time: "10:30",
    customer: "Lea Moschella",
    phone: "0152 23456789",
    service: "Gelmodellage",
    duration: 90,
    status: "Bestätigt",
    notes: "",
  },
  {
    id: 3,
    date: "2026-07-22",
    time: "13:00",
    customer: "Bettina Müller",
    phone: "0171 34567890",
    service: "Pediküre",
    duration: 60,
    status: "Angefragt",
    notes: "Erster Termin im Studio.",
  },
  {
    id: 4,
    date: "2026-07-22",
    time: "15:30",
    customer: "Annika O.",
    phone: "0160 45678901",
    service: "Nail Design",
    duration: 75,
    status: "Bestätigt",
    notes: "Foto als Vorlage vorhanden.",
  },
  {
    id: 5,
    date: "2026-07-23",
    time: "11:00",
    customer: "Sarah Klein",
    phone: "0175 56789012",
    service: "Auffüllen",
    duration: 75,
    status: "Angefragt",
    notes: "",
  },
];

function getTodayValue() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function createInitialForm(): AppointmentForm {
  return {
    date: getTodayValue(),
    time: "09:00",
    customer: "",
    phone: "",
    service: services[0],
    duration: "60",
    notes: "",
  };
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export default function AdminAppointments() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);

  const [selectedDate, setSelectedDate] = useState(
    getTodayValue(),
  );

  const [statusFilter, setStatusFilter] =
    useState<"Alle" | AppointmentStatus>("Alle");

  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState<AppointmentForm>(
    createInitialForm(),
  );

  const [formMessage, setFormMessage] = useState("");

  const filteredAppointments = useMemo(() => {
    const normalizedSearch = searchTerm
      .trim()
      .toLowerCase();

    return appointments
      .filter(
        (appointment) =>
          appointment.date === selectedDate,
      )
      .filter(
        (appointment) =>
          statusFilter === "Alle" ||
          appointment.status === statusFilter,
      )
      .filter((appointment) => {
        if (!normalizedSearch) {
          return true;
        }

        return [
          appointment.customer,
          appointment.phone,
          appointment.service,
        ].some((value) =>
          value.toLowerCase().includes(normalizedSearch),
        );
      })
      .sort((first, second) =>
        first.time.localeCompare(second.time),
      );
  }, [
    appointments,
    searchTerm,
    selectedDate,
    statusFilter,
  ]);

  const statistics = useMemo(() => {
    const appointmentsForDate = appointments.filter(
      (appointment) =>
        appointment.date === selectedDate,
    );

    return {
      total: appointmentsForDate.length,
      confirmed: appointmentsForDate.filter(
        (appointment) =>
          appointment.status === "Bestätigt",
      ).length,
      requested: appointmentsForDate.filter(
        (appointment) =>
          appointment.status === "Angefragt",
      ).length,
      cancelled: appointmentsForDate.filter(
        (appointment) =>
          appointment.status === "Abgesagt",
      ).length,
    };
  }, [appointments, selectedDate]);

  useEffect(() => {
    if (!modalOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [modalOpen]);

  const updateForm = (
    field: keyof AppointmentForm,
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const openCreateModal = () => {
    setForm({
      ...createInitialForm(),
      date: selectedDate,
    });

    setFormMessage("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setFormMessage("");
  };

  const handleCreateAppointment = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const appointmentExists = appointments.some(
      (appointment) =>
        appointment.date === form.date &&
        appointment.time === form.time &&
        appointment.status !== "Abgesagt",
    );

    if (appointmentExists) {
      setFormMessage(
        "Zu dieser Uhrzeit ist bereits ein Termin eingetragen.",
      );

      return;
    }

    const newAppointment: Appointment = {
      id: Date.now(),
      date: form.date,
      time: form.time,
      customer: form.customer.trim(),
      phone: form.phone.trim(),
      service: form.service,
      duration: Number(form.duration),
      status: "Angefragt",
      notes: form.notes.trim(),
    };

    setAppointments((current) => [
      ...current,
      newAppointment,
    ]);

    setSelectedDate(form.date);
    setModalOpen(false);
    setFormMessage("");
  };

  const changeStatus = (
    id: number,
    status: AppointmentStatus,
  ) => {
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === id
          ? {
              ...appointment,
              status,
            }
          : appointment,
      ),
    );
  };

  const removeAppointment = (
    appointment: Appointment,
  ) => {
    const confirmed = window.confirm(
      `Soll der Termin von ${appointment.customer} wirklich entfernt werden?`,
    );

    if (!confirmed) {
      return;
    }

    setAppointments((current) =>
      current.filter(
        (item) => item.id !== appointment.id,
      ),
    );
  };

  return (
    <main className={styles.page}>
      <div
        className={styles.backgroundGlow}
        aria-hidden="true"
      />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerBrand}>
            <Link
              href="/admin"
              className={styles.logo}
              aria-label="Zur Admin-Übersicht"
            >
              <span className={styles.logoMark}>G</span>

              <span className={styles.logoText}>
                <strong>GLOW</strong>
                <small>ADMIN</small>
              </span>
            </Link>

            <div className={styles.breadcrumb}>
              <span>/</span>
              <strong>Termine</strong>
            </div>
          </div>

          <div className={styles.headerActions}>
            <Link
              href="/admin"
              className={styles.backButton}
            >
              <span aria-hidden="true">←</span>
              Übersicht
            </Link>

            <button
              type="button"
              className={styles.createButton}
              onClick={openCreateModal}
            >
              Neuer Termin
              <span aria-hidden="true">+</span>
            </button>
          </div>
        </div>
      </header>

      <div className={styles.content}>
        <section className={styles.intro}>
          <div className={styles.introCopy}>
            <span className={styles.eyebrow}>
              Terminverwaltung
            </span>

            <h1>
              Studio-Termine
              <span>organisieren.</span>
            </h1>

            <p>
              Verwalte Anfragen, bestätigte Termine und
              den Tagesablauf des Studios an einem Ort.
            </p>
          </div>

          <div className={styles.dateCard}>
            <span>Ausgewählter Tag</span>

            <strong>
              {new Intl.DateTimeFormat("de-DE", {
                day: "2-digit",
              }).format(
                new Date(`${selectedDate}T12:00:00`),
              )}
            </strong>

            <p>
              {new Intl.DateTimeFormat("de-DE", {
                month: "long",
                year: "numeric",
              }).format(
                new Date(`${selectedDate}T12:00:00`),
              )}
            </p>

            <input
              type="date"
              value={selectedDate}
              onChange={(event) =>
                setSelectedDate(event.target.value)
              }
              aria-label="Datum auswählen"
            />
          </div>
        </section>

        <section
          className={styles.statistics}
          aria-label="Terminübersicht"
        >
          <article>
            <span>Termine gesamt</span>
            <strong>{statistics.total}</strong>
            <p>{formatDate(selectedDate)}</p>
          </article>

          <article>
            <span>Bestätigt</span>
            <strong>{statistics.confirmed}</strong>
            <p>Fest eingeplante Termine</p>
          </article>

          <article>
            <span>Angefragt</span>
            <strong>{statistics.requested}</strong>
            <p>Noch zu bearbeiten</p>
          </article>

          <article>
            <span>Abgesagt</span>
            <strong>{statistics.cancelled}</strong>
            <p>Nicht mehr eingeplant</p>
          </article>
        </section>

        <section className={styles.appointmentsSection}>
          <div className={styles.sectionHeader}>
            <div>
              <span>Tagesplan</span>
              <h2>{formatDate(selectedDate)}</h2>
            </div>

            <button
              type="button"
              onClick={openCreateModal}
            >
              Termin hinzufügen
              <span aria-hidden="true">+</span>
            </button>
          </div>

          <div className={styles.filters}>
            <label className={styles.searchField}>
              <span className={styles.visuallyHidden}>
                Termine durchsuchen
              </span>

              <input
                type="search"
                placeholder="Name, Telefon oder Leistung suchen"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />

              <span aria-hidden="true">⌕</span>
            </label>

            <div
              className={styles.statusFilters}
              aria-label="Nach Status filtern"
            >
              {(
                [
                  "Alle",
                  "Bestätigt",
                  "Angefragt",
                  "Abgesagt",
                ] as const
              ).map((status) => (
                <button
                  type="button"
                  key={status}
                  className={
                    statusFilter === status
                      ? styles.activeFilter
                      : ""
                  }
                  onClick={() =>
                    setStatusFilter(status)
                  }
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.appointmentList}>
            {filteredAppointments.map((appointment) => (
              <article
                className={`${styles.appointmentCard} ${
                  appointment.status === "Abgesagt"
                    ? styles.cancelledCard
                    : ""
                }`}
                key={appointment.id}
              >
                <div className={styles.timeColumn}>
                  <time>{appointment.time}</time>
                  <span>{appointment.duration} Min.</span>
                </div>

                <div className={styles.customer}>
                  <span className={styles.avatar}>
                    {getInitials(appointment.customer)}
                  </span>

                  <div>
                    <strong>
                      {appointment.customer}
                    </strong>

                    <a
                      href={`tel:${appointment.phone.replace(
                        /\s/g,
                        "",
                      )}`}
                    >
                      {appointment.phone}
                    </a>
                  </div>
                </div>

                <div className={styles.service}>
                  <small>Leistung</small>
                  <strong>{appointment.service}</strong>

                  {appointment.notes && (
                    <p>{appointment.notes}</p>
                  )}
                </div>

                <span
                  className={`${styles.status} ${
                    appointment.status === "Bestätigt"
                      ? styles.confirmed
                      : appointment.status === "Angefragt"
                        ? styles.requested
                        : styles.cancelled
                  }`}
                >
                  <i aria-hidden="true" />
                  {appointment.status}
                </span>

                <div className={styles.actions}>
                  {appointment.status === "Angefragt" && (
                    <button
                      type="button"
                      onClick={() =>
                        changeStatus(
                          appointment.id,
                          "Bestätigt",
                        )
                      }
                    >
                      Bestätigen
                    </button>
                  )}

                  {appointment.status === "Bestätigt" && (
                    <button
                      type="button"
                      onClick={() =>
                        changeStatus(
                          appointment.id,
                          "Abgesagt",
                        )
                      }
                    >
                      Absagen
                    </button>
                  )}

                  {appointment.status === "Abgesagt" && (
                    <button
                      type="button"
                      onClick={() =>
                        changeStatus(
                          appointment.id,
                          "Angefragt",
                        )
                      }
                    >
                      Wiederherstellen
                    </button>
                  )}

                  <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={() =>
                      removeAppointment(appointment)
                    }
                  >
                    Entfernen
                  </button>
                </div>
              </article>
            ))}

            {filteredAppointments.length === 0 && (
              <div className={styles.emptyState}>
                <span aria-hidden="true">◇</span>

                <h3>Keine Termine gefunden</h3>

                <p>
                  Für diese Auswahl sind momentan keine
                  Termine vorhanden.
                </p>

                <button
                  type="button"
                  onClick={openCreateModal}
                >
                  Neuen Termin eintragen
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      {modalOpen && (
        <div
          className={styles.modalBackdrop}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <section
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-modal-title"
          >
            <div className={styles.modalHeader}>
              <div>
                <span>Terminverwaltung</span>

                <h2 id="appointment-modal-title">
                  Neuen Termin anlegen
                </h2>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Fenster schließen"
              >
                <span />
                <span />
              </button>
            </div>

            <form
              className={styles.form}
              onSubmit={handleCreateAppointment}
            >
              <div className={styles.formGrid}>
                <label className={styles.field}>
                  <span>Datum</span>

                  <input
                    type="date"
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
                  <span>Uhrzeit</span>

                  <input
                    type="time"
                    value={form.time}
                    onChange={(event) =>
                      updateForm(
                        "time",
                        event.target.value,
                      )
                    }
                    required
                  />
                </label>
              </div>

              <label className={styles.field}>
                <span>Kundin oder Kunde</span>

                <input
                  type="text"
                  placeholder="Vor- und Nachname"
                  value={form.customer}
                  onChange={(event) =>
                    updateForm(
                      "customer",
                      event.target.value,
                    )
                  }
                  minLength={2}
                  required
                  autoFocus
                />
              </label>

              <label className={styles.field}>
                <span>Telefonnummer</span>

                <input
                  type="tel"
                  placeholder="z. B. 0176 12345678"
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

              <div className={styles.formGrid}>
                <label className={styles.field}>
                  <span>Leistung</span>

                  <select
                    value={form.service}
                    onChange={(event) =>
                      updateForm(
                        "service",
                        event.target.value,
                      )
                    }
                  >
                    {services.map((service) => (
                      <option
                        value={service}
                        key={service}
                      >
                        {service}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.field}>
                  <span>Dauer</span>

                  <select
                    value={form.duration}
                    onChange={(event) =>
                      updateForm(
                        "duration",
                        event.target.value,
                      )
                    }
                  >
                    <option value="30">30 Minuten</option>
                    <option value="45">45 Minuten</option>
                    <option value="60">60 Minuten</option>
                    <option value="75">75 Minuten</option>
                    <option value="90">90 Minuten</option>
                    <option value="120">
                      120 Minuten
                    </option>
                  </select>
                </label>
              </div>

              <label className={styles.field}>
                <span>Notizen</span>

                <textarea
                  placeholder="Wünsche oder Hinweise zum Termin"
                  value={form.notes}
                  onChange={(event) =>
                    updateForm(
                      "notes",
                      event.target.value,
                    )
                  }
                  rows={3}
                />
              </label>

              {formMessage && (
                <p
                  className={styles.formMessage}
                  role="alert"
                >
                  <span aria-hidden="true">!</span>
                  {formMessage}
                </p>
              )}

              <div className={styles.modalActions}>
                <button
                  type="button"
                  onClick={closeModal}
                >
                  Abbrechen
                </button>

                <button type="submit">
                  Termin speichern
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}