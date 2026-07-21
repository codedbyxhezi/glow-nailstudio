"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./AdminDashboard.module.css";
import AdminLogoutButton from "@/components/AdminLogoutButton/AdminLogoutButton";

const navigation = [
  {
    label: "Übersicht",
    shortLabel: "Übersicht",
    href: "/admin",
    icon: "⌂",
    active: true,
  },
  {
    label: "Termine",
    shortLabel: "Termine",
    href: "/admin/termine",
    icon: "□",
    active: false,
  },
  {
    label: "Leistungen",
    shortLabel: "Leistungen",
    href: "/admin/leistungen",
    icon: "✦",
    active: false,
  },
  {
    label: "Galerie",
    shortLabel: "Galerie",
    href: "/admin/galerie",
    icon: "◇",
    active: false,
  },
  {
    label: "Bewertungen",
    shortLabel: "Bewertungen",
    href: "/admin/bewertungen",
    icon: "☆",
    active: false,
  },
  {
    label: "Einstellungen",
    shortLabel: "Einstellungen",
    href: "/admin/einstellungen",
    icon: "○",
    active: false,
  },
];

const statistics = [
  {
    label: "Termine heute",
    value: "04",
    note: "Nächster Termin um 10:30 Uhr",
    icon: "□",
  },
  {
    label: "Offene Anfragen",
    value: "07",
    note: "3 neue Anfragen seit gestern",
    icon: "↗",
  },
  {
    label: "Galeriebilder",
    value: "06",
    note: "Alle Bilder sind veröffentlicht",
    icon: "◇",
  },
  {
    label: "Bewertung",
    value: "5,0",
    note: "15 öffentliche Rezensionen",
    icon: "☆",
  },
];

const appointments = [
  {
    time: "09:00",
    name: "Lena Kaestner",
    service: "Maniküre & Shellac",
    status: "Bestätigt",
  },
  {
    time: "10:30",
    name: "Lea Moschella",
    service: "Gelmodellage",
    status: "Bestätigt",
  },
  {
    time: "13:00",
    name: "Bettina Müller",
    service: "Pediküre",
    status: "Angefragt",
  },
  {
    time: "15:30",
    name: "Annika O.",
    service: "Nail Design",
    status: "Bestätigt",
  },
];

const quickActions = [
  {
    label: "Termin hinzufügen",
    text: "Einen neuen Kundentermin anlegen.",
    icon: "+",
    href: "/admin/termine",
  },
  {
    label: "Bild hochladen",
    text: "Die Galerie mit einer neuen Arbeit ergänzen.",
    icon: "◇",
    href: "/admin/galerie",
  },
  {
    label: "Leistung bearbeiten",
    text: "Texte, Preise und Leistungen aktualisieren.",
    icon: "✦",
    href: "/admin/leistungen",
  },
];

export default function AdminDashboard() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className={styles.dashboard}>
      <aside
        className={`${styles.sidebar} ${
          menuOpen ? styles.sidebarOpen : ""
        }`}
      >
        <div className={styles.sidebarTop}>
          <Link
            className={styles.logo}
            href="/"
            onClick={closeMenu}
            aria-label="Zur GLOW NAILSTUDIO Website"
          >
            <span className={styles.logoMark}>G</span>

            <span className={styles.logoText}>
              <strong>GLOW</strong>
              <small>ADMIN</small>
            </span>
          </Link>

          <button
            type="button"
            className={styles.closeMenu}
            onClick={closeMenu}
            aria-label="Admin-Menü schließen"
          >
            <span />
            <span />
          </button>
        </div>

        <div className={styles.adminStatus}>
          <span className={styles.statusAvatar}>A</span>

          <div>
            <strong>Administrator</strong>
            <small>GLOW NAILSTUDIO</small>
          </div>

          <span className={styles.onlineDot} aria-label="Online" />
        </div>

        <nav
          className={styles.navigation}
          aria-label="Admin Navigation"
        >
          <span className={styles.navigationLabel}>
            Verwaltung
          </span>

          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={item.active ? styles.activeLink : ""}
            >
              <span className={styles.navigationIcon}>
                {item.icon}
              </span>

              <span>{item.label}</span>

              {item.active && (
                <span
                  className={styles.activeIndicator}
                  aria-hidden="true"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarBottom}>
          <Link href="/" className={styles.websiteLink}>
            <span aria-hidden="true">↗</span>

            <div>
              <strong>Website öffnen</strong>
              <small>Öffentliche Ansicht</small>
            </div>
          </Link>

          <AdminLogoutButton className={styles.logoutButton} />
        </div>
      </aside>

      <button
        type="button"
        className={`${styles.backdrop} ${
          menuOpen ? styles.backdropVisible : ""
        }`}
        onClick={closeMenu}
        aria-label="Admin-Menü schließen"
      />

      <main className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.mobileBrand}>
            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setMenuOpen(true)}
              aria-label="Admin-Menü öffnen"
            >
              <span />
              <span />
            </button>

            <span>GLOW ADMIN</span>
          </div>

          <div className={styles.topbarTitle}>
            <span>Adminbereich</span>
            <strong>Übersicht</strong>
          </div>

          <div className={styles.topbarActions}>
            <button
              type="button"
              className={styles.notificationButton}
              aria-label="Benachrichtigungen"
            >
              <span aria-hidden="true">○</span>
              <i aria-hidden="true" />
            </button>

            <Link className={styles.addButton} href="/admin/termine">
              Neuer Termin
              <span aria-hidden="true">+</span>
            </Link>
          </div>
        </header>

        <div className={styles.content}>
          <section className={styles.welcome}>
            <div className={styles.welcomeCopy}>
              <span className={styles.eyebrow}>
                Guten Morgen, Anny
              </span>

              <h1>
                Alles im Blick.
                <span>Alles organisiert.</span>
              </h1>

              <p>
                Hier verwaltest du später Termine, Leistungen,
                Galeriebilder und Inhalte deiner Website.
              </p>
            </div>

            <div className={styles.welcomeCard}>
              <span>HEUTE</span>

              <strong>
                4
                <small>Termine</small>
              </strong>

              <p>Nächster Termin um 09:00 Uhr</p>

              <Link href="/admin/termine">
                Tagesplan öffnen
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>

          <section
            className={styles.statistics}
            aria-label="Statistiken"
          >
            {statistics.map((statistic) => (
              <article
                className={styles.statisticCard}
                key={statistic.label}
              >
                <div className={styles.statisticTop}>
                  <span className={styles.statisticIcon}>
                    {statistic.icon}
                  </span>

                  <span className={styles.statisticLabel}>
                    {statistic.label}
                  </span>
                </div>

                <strong>{statistic.value}</strong>
                <p>{statistic.note}</p>
              </article>
            ))}
          </section>

          <div className={styles.dashboardGrid}>
            <section className={styles.appointmentsCard}>
              <div className={styles.sectionHeader}>
                <div>
                  <span>Termine</span>
                  <h2>Heute im Studio</h2>
                </div>

                <Link href="/admin/termine">
                  Alle ansehen
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className={styles.appointments}>
                {appointments.map((appointment) => (
                  <article
                    className={styles.appointment}
                    key={`${appointment.time}-${appointment.name}`}
                  >
                    <time>{appointment.time}</time>

                    <div className={styles.appointmentPerson}>
                      <span>
                        {appointment.name.charAt(0)}
                      </span>

                      <div>
                        <strong>{appointment.name}</strong>
                        <small>{appointment.service}</small>
                      </div>
                    </div>

                    <span
                      className={`${styles.appointmentStatus} ${
                        appointment.status === "Bestätigt"
                          ? styles.confirmed
                          : styles.requested
                      }`}
                    >
                      {appointment.status}
                    </span>

                    <button
                      type="button"
                      aria-label={`Termin von ${appointment.name} öffnen`}
                    >
                      →
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <aside className={styles.summaryColumn}>
              <section className={styles.daySummary}>
                <div className={styles.sectionHeader}>
                  <div>
                    <span>Auslastung</span>
                    <h2>Diese Woche</h2>
                  </div>

                  <strong>72%</strong>
                </div>

                <div className={styles.chart}>
                  <div>
                    <span style={{ height: "44%" }} />
                    <small>Mo</small>
                  </div>

                  <div>
                    <span style={{ height: "68%" }} />
                    <small>Di</small>
                  </div>

                  <div>
                    <span style={{ height: "82%" }} />
                    <small>Mi</small>
                  </div>

                  <div>
                    <span style={{ height: "56%" }} />
                    <small>Do</small>
                  </div>

                  <div>
                    <span style={{ height: "92%" }} />
                    <small>Fr</small>
                  </div>

                  <div>
                    <span style={{ height: "38%" }} />
                    <small>Sa</small>
                  </div>
                </div>

                <p>
                  Die angezeigten Werte sind aktuell Beispieldaten.
                </p>
              </section>

              <section className={styles.systemCard}>
                <div className={styles.systemStatus}>
                  <span aria-hidden="true" />

                  <div>
                    <strong>Backend nicht verbunden</strong>
                    <small>
                      Die Oberfläche verwendet noch Beispieldaten.
                    </small>
                  </div>
                </div>

                <span className={styles.systemBadge}>
                  Vorbereitung
                </span>
              </section>
            </aside>
          </div>

          <section className={styles.quickSection}>
            <div className={styles.sectionHeader}>
              <div>
                <span>Schnellzugriff</span>
                <h2>Was möchtest du erledigen?</h2>
              </div>
            </div>

            <div className={styles.quickGrid}>
              {quickActions.map((action) => (
                <Link
                  className={styles.quickCard}
                  href={action.href}
                  key={action.label}
                >
                  <span className={styles.quickIcon}>
                    {action.icon}
                  </span>

                  <div>
                    <strong>{action.label}</strong>
                    <p>{action.text}</p>
                  </div>

                  <span
                    className={styles.quickArrow}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}