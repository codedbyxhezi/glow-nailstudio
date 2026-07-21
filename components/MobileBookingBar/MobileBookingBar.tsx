"use client";

import {
  useEffect,
  useState,
} from "react";
import styles from "./MobileBookingBar.module.css";

export default function MobileBookingBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [contactIsVisible, setContactIsVisible] =
    useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 420);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      },
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll,
      );
    };
  }, []);

  useEffect(() => {
    const contactSection =
      document.getElementById("kontakt");

    if (!contactSection) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setContactIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.08,
      },
    );

    observer.observe(contactSection);

    return () => {
      observer.disconnect();
    };
  }, []);

  const shouldShow =
    isVisible && !contactIsVisible;

  return (
    <aside
      className={`${styles.wrapper} ${
        shouldShow ? styles.visible : ""
      }`}
      aria-label="Schnellnavigation zur Terminbuchung"
      aria-hidden={!shouldShow}
    >
      <div className={styles.bar}>
        <a
          className={styles.servicesButton}
          href="#leistungen"
          tabIndex={shouldShow ? 0 : -1}
        >
          <span
            className={styles.servicesIcon}
            aria-hidden="true"
          >
            ✦
          </span>

          <span>
            <small>Entdecken</small>
            Leistungen
          </span>
        </a>

        <span
          className={styles.divider}
          aria-hidden="true"
        />

        <a
          className={styles.bookingButton}
          href="/termin"
          tabIndex={shouldShow ? 0 : -1}
        >
          <span>
            <small>Wunschtermin</small>
            Termin anfragen
          </span>

          <span
            className={styles.arrow}
            aria-hidden="true"
          >
            →
          </span>
        </a>
      </div>
    </aside>
  );
}