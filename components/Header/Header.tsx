"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";

const navigation = [
  {
    label: "Studio",
    href: "/#studio",
  },
  {
    label: "Leistungen",
    href: "/#leistungen",
  },
  {
    label: "Galerie",
    href: "/#galerie",
  },
  {
    label: "Bewertungen",
    href: "/#bewertungen",
  },
  {
    label: "Kontakt",
    href: "/#kontakt",
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll,
      );
    };
  }, []);

  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    const handleEscape = (
      event: KeyboardEvent,
    ) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape,
    );

    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape,
      );

      document.body.style.overflow =
        previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`${styles.header} ${
        scrolled ? styles.scrolled : ""
      }`}
    >
      <div className={styles.navbar}>
        <Link
          className={styles.logo}
          href="/"
          aria-label="GLOW NAILSTUDIO Startseite"
          onClick={closeMenu}
        >
          <span className={styles.logoMark}>
            G
          </span>

          <span className={styles.logoText}>
            <strong>GLOW</strong>
            <small>NAILSTUDIO</small>
          </span>
        </Link>

        <nav
          id="main-navigation"
          className={`${styles.navigation} ${
            menuOpen
              ? styles.navigationOpen
              : ""
          }`}
          aria-label="Hauptnavigation"
        >
          <div className={styles.mobileTop}>
            <span>Menü</span>

            <button
              type="button"
              className={styles.mobileClose}
              onClick={closeMenu}
              aria-label="Menü schließen"
            >
              <span />
              <span />
            </button>
          </div>

          <div className={styles.links}>
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
              >
                <span
                  className={styles.linkNumber}
                >
                  {String(index + 1).padStart(
                    2,
                    "0",
                  )}
                </span>

                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <div className={styles.mobileActions}>
            <Link
              className={
                styles.mobileAppointment
              }
              href="/termin"
              onClick={closeMenu}
            >
              Termin vereinbaren
            </Link>

            <Link
              className={styles.mobileAdmin}
              href="/admin/login"
              onClick={closeMenu}
            >
              Login
            </Link>
          </div>

          <div className={styles.mobileAddress}>
            <span>GLOW NAILSTUDIO</span>

            <p>
              Pippinplatz 3 · 82131 Gauting
            </p>
          </div>
        </nav>

        <div className={styles.actions}>
          <Link
            className={styles.adminButton}
            href="/admin/login"
          >
            Login
          </Link>

          <Link
            className={
              styles.appointmentButton
            }
            href="/termin"
          >
            Termin vereinbaren
          </Link>

          <button
            type="button"
            className={`${styles.menuButton} ${
              menuOpen
                ? styles.menuButtonOpen
                : ""
            }`}
            onClick={() =>
              setMenuOpen(
                (current) => !current,
              )
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={
              menuOpen
                ? "Menü schließen"
                : "Menü öffnen"
            }
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.backdrop} ${
          menuOpen
            ? styles.backdropVisible
            : ""
        }`}
        onClick={closeMenu}
        aria-label="Menü schließen"
        tabIndex={menuOpen ? 0 : -1}
      />
    </header>
  );
}