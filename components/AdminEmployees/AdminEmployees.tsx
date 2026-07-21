"use client";

import Link from "next/link";
import {
  FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";
import styles from "./AdminEmployees.module.css";

type EmployeeStatus = "Aktiv" | "Deaktiviert";
type EmployeeRole = "Chefin" | "Mitarbeiter";

type Employee = {
  id: number;
  name: string;
  username: string;
  email: string;
  role: EmployeeRole;
  status: EmployeeStatus;
  isOwner: boolean;
};

type FormState = {
  name: string;
  username: string;
  email: string;
  password: string;
};

const initialEmployees: Employee[] = [
  {
    id: 1,
    name: "Studioleitung",
    username: "admin",
    email: "admin@glow-nailstudio.de",
    role: "Chefin",
    status: "Aktiv",
    isOwner: true,
  },
];

const initialFormState: FormState = {
  name: "",
  username: "",
  email: "",
  password: "",
};

export default function AdminEmployees() {
  const [employees, setEmployees] =
    useState<Employee[]>(initialEmployees);

  const [formState, setFormState] =
    useState<FormState>(initialFormState);

  const [modalOpen, setModalOpen] = useState(false);
  const [message, setMessage] = useState("");

  const activeEmployees = useMemo(
    () =>
      employees.filter(
        (employee) => employee.status === "Aktiv",
      ).length,
    [employees],
  );

  const staffCount = useMemo(
    () =>
      employees.filter(
        (employee) => employee.role === "Mitarbeiter",
      ).length,
    [employees],
  );

  useEffect(() => {
    if (!modalOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [modalOpen]);

  useEffect(() => {
    if (!modalOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [modalOpen]);

  const updateFormField = (
    field: keyof FormState,
    value: string,
  ) => {
    setFormState((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const openModal = () => {
    setFormState(initialFormState);
    setMessage("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setFormState(initialFormState);
  };

  const handleCreateEmployee = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const normalizedUsername =
      formState.username.trim().toLowerCase();

    const usernameExists = employees.some(
      (employee) =>
        employee.username.toLowerCase() ===
        normalizedUsername,
    );

    if (usernameExists) {
      setMessage(
        "Dieser Benutzername wird bereits verwendet.",
      );

      return;
    }

    const newEmployee: Employee = {
      id: Date.now(),
      name: formState.name.trim(),
      username: normalizedUsername,
      email: formState.email.trim().toLowerCase(),
      role: "Mitarbeiter",
      status: "Aktiv",
      isOwner: false,
    };

    setEmployees((current) => [
      ...current,
      newEmployee,
    ]);

    setMessage("");
    setModalOpen(false);
    setFormState(initialFormState);
  };

  const toggleEmployeeStatus = (id: number) => {
    setEmployees((current) =>
      current.map((employee) => {
        if (
          employee.id !== id ||
          employee.isOwner
        ) {
          return employee;
        }

        return {
          ...employee,
          status:
            employee.status === "Aktiv"
              ? "Deaktiviert"
              : "Aktiv",
        };
      }),
    );
  };

  const removeEmployee = (employee: Employee) => {
    if (employee.isOwner) {
      return;
    }

    const confirmed = window.confirm(
      `Soll das Konto von ${employee.name} wirklich entfernt werden?`,
    );

    if (!confirmed) {
      return;
    }

    setEmployees((current) =>
      current.filter(
        (currentEmployee) =>
          currentEmployee.id !== employee.id,
      ),
    );
  };

  const requestPasswordReset = (
    employee: Employee,
  ) => {
    window.alert(
      `Frontend-Vorschau: Für ${employee.name} würde jetzt ein Link zum Zurücksetzen des Passworts erstellt werden.`,
    );
  };

  return (
    <main className={styles.page}>
      <div className={styles.backgroundGlow} />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerBrand}>
            <Link
              href="/admin"
              className={styles.logo}
              aria-label="Zur Admin-Übersicht"
            >
              <span className={styles.logoMark}>
                G
              </span>

              <span className={styles.logoText}>
                <strong>GLOW</strong>
                <small>ADMIN</small>
              </span>
            </Link>

            <div className={styles.breadcrumb}>
              <span>/</span>
              <strong>Mitarbeiter</strong>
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
              onClick={openModal}
            >
              Mitarbeiter hinzufügen
              <span aria-hidden="true">+</span>
            </button>
          </div>
        </div>
      </header>

      <div className={styles.content}>
        <section className={styles.intro}>
          <div className={styles.introCopy}>
            <span className={styles.eyebrow}>
              Teamverwaltung
            </span>

            <h1>
              Mitarbeiter und
              <span>Zugänge.</span>
            </h1>

            <p>
              Hier verwaltet die Chefin später alle
              Mitarbeiterkonten und deren Zugriff auf den
              geschützten Adminbereich.
            </p>
          </div>

          <div className={styles.demoNotice}>
            <span aria-hidden="true">i</span>

            <div>
              <strong>Frontend-Demomodus</strong>

              <p>
                Änderungen werden momentan nicht dauerhaft
                gespeichert und gehen nach dem Neuladen
                verloren.
              </p>
            </div>
          </div>
        </section>

        <section
          className={styles.statistics}
          aria-label="Mitarbeiterstatistik"
        >
          <article className={styles.statisticCard}>
            <span>Konten insgesamt</span>
            <strong>{employees.length}</strong>
            <p>Chefin und Mitarbeiter</p>
          </article>

          <article className={styles.statisticCard}>
            <span>Aktive Zugänge</span>
            <strong>{activeEmployees}</strong>
            <p>Dürfen sich aktuell anmelden</p>
          </article>

          <article className={styles.statisticCard}>
            <span>Mitarbeiter</span>
            <strong>{staffCount}</strong>
            <p>Ohne Studioleitung</p>
          </article>
        </section>

        <section className={styles.teamSection}>
          <div className={styles.sectionHeader}>
            <div>
              <span>Benutzerkonten</span>
              <h2>Dein Studio-Team</h2>
            </div>

            <button
              type="button"
              onClick={openModal}
            >
              Neues Konto
              <span aria-hidden="true">+</span>
            </button>
          </div>

          <div className={styles.employeeGrid}>
            {employees.map((employee) => (
              <article
                className={styles.employeeCard}
                key={employee.id}
              >
                <div className={styles.employeeTop}>
                  <div className={styles.avatar}>
                    {employee.name
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div
                    className={`${styles.statusBadge} ${
                      employee.status === "Aktiv"
                        ? styles.activeStatus
                        : styles.inactiveStatus
                    }`}
                  >
                    <span aria-hidden="true" />
                    {employee.status}
                  </div>
                </div>

                <div className={styles.employeeIdentity}>
                  <span className={styles.role}>
                    {employee.role}
                  </span>

                  <h3>{employee.name}</h3>

                  <p>@{employee.username}</p>
                </div>

                <div className={styles.employeeDetails}>
                  <div>
                    <small>E-Mail-Adresse</small>
                    <strong>{employee.email}</strong>
                  </div>

                  <div>
                    <small>Berechtigung</small>

                    <strong>
                      {employee.isOwner
                        ? "Vollzugriff"
                        : "Mitarbeiterzugriff"}
                    </strong>
                  </div>
                </div>

                <div className={styles.permissions}>
                  <span>Termine</span>
                  <span>Kunden</span>
                  <span>Galerie</span>

                  {employee.isOwner && (
                    <span>Mitarbeiter</span>
                  )}
                </div>

                {employee.isOwner ? (
                  <div className={styles.ownerNotice}>
                    <span aria-hidden="true">✦</span>

                    <p>
                      Dieses Hauptkonto kann hier nicht
                      deaktiviert oder entfernt werden.
                    </p>
                  </div>
                ) : (
                  <div className={styles.employeeActions}>
                    <button
                      type="button"
                      onClick={() =>
                        requestPasswordReset(employee)
                      }
                    >
                      Passwort zurücksetzen
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        toggleEmployeeStatus(
                          employee.id,
                        )
                      }
                    >
                      {employee.status === "Aktiv"
                        ? "Deaktivieren"
                        : "Aktivieren"}
                    </button>

                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() =>
                        removeEmployee(employee)
                      }
                    >
                      Entfernen
                    </button>
                  </div>
                )}
              </article>
            ))}

            {staffCount === 0 && (
              <button
                type="button"
                className={styles.emptyCard}
                onClick={openModal}
              >
                <span aria-hidden="true">+</span>

                <strong>
                  Ersten Mitarbeiter hinzufügen
                </strong>

                <p>
                  Lege eine Frontend-Vorschau für ein
                  Mitarbeiterkonto an.
                </p>
              </button>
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
            aria-labelledby="employee-modal-title"
          >
            <div className={styles.modalHeader}>
              <div>
                <span>Neues Teammitglied</span>

                <h2 id="employee-modal-title">
                  Mitarbeiter hinzufügen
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
              onSubmit={handleCreateEmployee}
            >
              <label className={styles.field}>
                <span>Name</span>

                <input
                  type="text"
                  name="name"
                  placeholder="Vor- und Nachname"
                  value={formState.name}
                  onChange={(event) =>
                    updateFormField(
                      "name",
                      event.target.value,
                    )
                  }
                  minLength={2}
                  required
                  autoFocus
                />
              </label>

              <label className={styles.field}>
                <span>Benutzername</span>

                <input
                  type="text"
                  name="username"
                  placeholder="z. B. lisa"
                  value={formState.username}
                  onChange={(event) =>
                    updateFormField(
                      "username",
                      event.target.value,
                    )
                  }
                  minLength={3}
                  maxLength={30}
                  pattern="[A-Za-z0-9._-]+"
                  required
                />
              </label>

              <label className={styles.field}>
                <span>E-Mail-Adresse</span>

                <input
                  type="email"
                  name="email"
                  placeholder="name@beispiel.de"
                  value={formState.email}
                  onChange={(event) =>
                    updateFormField(
                      "email",
                      event.target.value,
                    )
                  }
                  required
                />
              </label>

              <label className={styles.field}>
                <span>Vorläufiges Passwort</span>

                <input
                  type="password"
                  name="password"
                  placeholder="Mindestens 6 Zeichen"
                  value={formState.password}
                  onChange={(event) =>
                    updateFormField(
                      "password",
                      event.target.value,
                    )
                  }
                  minLength={6}
                  required
                />
              </label>

              <div className={styles.roleField}>
                <span>Rolle</span>

                <div>
                  <strong>Mitarbeiter</strong>

                  <p>
                    Darf Termine und Studioinhalte
                    bearbeiten, aber keine neuen Konten
                    erstellen.
                  </p>
                </div>
              </div>

              {message && (
                <p
                  className={styles.formMessage}
                  role="alert"
                >
                  <span aria-hidden="true">!</span>
                  {message}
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
                  Konto erstellen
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