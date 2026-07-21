"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FormEvent,
  useEffect,
  useState,
} from "react";
import styles from "./AdminLogin.module.css";

type AuthView = "login" | "reset";

type StatusMessage = {
  type: "error" | "success" | "info";
  text: string;
};

export default function AdminLoginPage() {
  const router = useRouter();

  const [view, setView] =
    useState<AuthView>("login");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const [resetEmail, setResetEmail] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [message, setMessage] =
    useState<StatusMessage | null>(null);

  useEffect(() => {
    const previousBodyOverflow =
      document.body.style.overflow;

    const previousHtmlOverflow =
      document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousBodyOverflow;

      document.documentElement.style.overflow =
        previousHtmlOverflow;
    };
  }, []);

  const changeView = (nextView: AuthView) => {
    setView(nextView);
    setMessage(null);
    setShowPassword(false);
  };

  const handleLogin = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setMessage(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
            remember,
          }),
        },
      );

      const result = (await response
        .json()
        .catch(() => null)) as {
        message?: string;
      } | null;

      if (!response.ok) {
        setMessage({
          type: "error",
          text:
            result?.message ??
            "Die Anmeldung ist fehlgeschlagen.",
        });

        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setMessage({
        type: "error",
        text:
          "Der Server ist momentan nicht erreichbar.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasswordReset = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setMessage({
      type: "success",
      text:
        "Falls ein Konto mit dieser E-Mail-Adresse existiert, würde jetzt ein Link zum Zurücksetzen des Passworts versendet werden. Die Funktion ist aktuell nur eine Frontend-Vorschau.",
    });
  };

  const isLoginView = view === "login";

  return (
    <main className={styles.page}>
      <div
        className={styles.background}
        aria-hidden="true"
      />

      <div
        className={styles.overlay}
        aria-hidden="true"
      />

      <Link className={styles.backLink} href="/">
        <span aria-hidden="true">←</span>
        Zur Website
      </Link>

      <div className={styles.shell}>
        <section className={styles.brandPanel}>
          <div className={styles.brandContent}>
            <Link
              className={styles.logo}
              href="/"
              aria-label="GLOW NAILSTUDIO Startseite"
            >
              <span className={styles.logoMark}>
                G
              </span>

              <span className={styles.logoText}>
                <strong>GLOW</strong>
                <small>NAILSTUDIO</small>
              </span>
            </Link>

            <div className={styles.brandCopy}>
              <span className={styles.eyebrow}>
                Adminbereich
              </span>

              <h1>
                Willkommen
                <span>zurück.</span>
              </h1>

              <p>
                Verwalte Termine, Leistungen,
                Galeriebilder und weitere Inhalte des
                GLOW NAILSTUDIOS.
              </p>
            </div>

            <div className={styles.securityNote}>
              <span aria-hidden="true">✦</span>

              <div>
                <strong>
                  Geschützter Bereich
                </strong>

                <p>
                  Der Zugriff ist ausschließlich für
                  die Chefin und berechtigte
                  Mitarbeiter vorgesehen.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.authPanel}>
          <div className={styles.authCard}>
            <div className={styles.authHeading}>
              <span>
                {isLoginView
                  ? "GLOW ADMIN"
                  : "PASSWORTHILFE"}
              </span>

              <h2>
                {isLoginView
                  ? "Anmelden"
                  : "Passwort zurücksetzen"}
              </h2>

              <p>
                {isLoginView
                  ? "Melde dich mit deinem Benutzernamen und Passwort an."
                  : "Gib die E-Mail-Adresse ein, die mit deinem Mitarbeiterkonto verbunden ist."}
              </p>
            </div>

            {isLoginView ? (
              <form
                className={styles.form}
                onSubmit={handleLogin}
                aria-busy={isSubmitting}
              >
                <label className={styles.field}>
                  <span>Benutzername</span>

                  <div
                    className={styles.inputWrapper}
                  >
                    <input
                      type="text"
                      name="username"
                      autoComplete="username"
                      placeholder="Benutzername eingeben"
                      value={username}
                      onChange={(event) =>
                        setUsername(
                          event.target.value,
                        )
                      }
                      disabled={isSubmitting}
                      minLength={3}
                      maxLength={50}
                      required
                    />

                    <span
                      className={styles.inputIcon}
                      aria-hidden="true"
                    >
                      @
                    </span>
                  </div>
                </label>

                <label className={styles.field}>
                  <span>Passwort</span>

                  <div
                    className={styles.inputWrapper}
                  >
                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      name="password"
                      autoComplete="current-password"
                      placeholder="Passwort eingeben"
                      value={password}
                      onChange={(event) =>
                        setPassword(
                          event.target.value,
                        )
                      }
                      disabled={isSubmitting}
                      minLength={6}
                      required
                    />

                    <button
                      type="button"
                      className={
                        styles.passwordButton
                      }
                      onClick={() =>
                        setShowPassword(
                          (current) => !current,
                        )
                      }
                      disabled={isSubmitting}
                      aria-label={
                        showPassword
                          ? "Passwort ausblenden"
                          : "Passwort anzeigen"
                      }
                    >
                      {showPassword
                        ? "Ausblenden"
                        : "Anzeigen"}
                    </button>
                  </div>
                </label>

                <div className={styles.options}>
                  <label className={styles.remember}>
                    <input
                      type="checkbox"
                      name="remember"
                      checked={remember}
                      onChange={(event) =>
                        setRemember(
                          event.target.checked,
                        )
                      }
                      disabled={isSubmitting}
                    />

                    <span aria-hidden="true" />

                    Angemeldet bleiben
                  </label>

                  <button
                    type="button"
                    className={styles.textButton}
                    onClick={() =>
                      changeView("reset")
                    }
                  >
                    Passwort vergessen?
                  </button>
                </div>

                <button
                  className={styles.submitButton}
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span className={styles.buttonText}>
                    {isSubmitting
                      ? "Wird angemeldet ..."
                      : "Admin Login"}
                  </span>

                  <span
                    className={styles.buttonIcon}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              </form>
            ) : (
              <form
                className={styles.form}
                onSubmit={handlePasswordReset}
              >
                <div className={styles.resetNotice}>
                  <span aria-hidden="true">✦</span>

                  <p>
                    Aus Sicherheitsgründen wird nicht
                    angezeigt, ob ein Konto mit dieser
                    E-Mail-Adresse existiert.
                  </p>
                </div>

                <label className={styles.field}>
                  <span>E-Mail-Adresse</span>

                  <div
                    className={styles.inputWrapper}
                  >
                    <input
                      type="email"
                      name="resetEmail"
                      autoComplete="email"
                      placeholder="name@beispiel.de"
                      value={resetEmail}
                      onChange={(event) =>
                        setResetEmail(
                          event.target.value,
                        )
                      }
                      required
                    />

                    <span
                      className={styles.inputIcon}
                      aria-hidden="true"
                    >
                      ✉
                    </span>
                  </div>
                </label>

                <button
                  className={styles.submitButton}
                  type="submit"
                >
                  <span className={styles.buttonText}>
                    Link anfordern
                  </span>

                  <span
                    className={styles.buttonIcon}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>

                <button
                  type="button"
                  className={styles.backToLogin}
                  onClick={() =>
                    changeView("login")
                  }
                >
                  <span aria-hidden="true">←</span>
                  Zurück zur Anmeldung
                </button>
              </form>
            )}

            {message && (
              <p
                className={`${styles.message} ${
                  message.type === "error"
                    ? styles.errorMessage
                    : message.type === "success"
                      ? styles.successMessage
                      : styles.infoMessage
                }`}
                role={
                  message.type === "error"
                    ? "alert"
                    : "status"
                }
              >
                <span aria-hidden="true">
                  {message.type === "error"
                    ? "!"
                    : "i"}
                </span>

                {message.text}
              </p>
            )}

            <div className={styles.authFooter}>
              <span />

              <p>
                {isLoginView
                  ? "Nur für autorisierte Mitarbeiter"
                  : "Frontend-Vorschau"}
              </p>

              <span />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}