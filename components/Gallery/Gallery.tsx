"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import {
  useCallback,
  useEffect,
  useState,
} from "react";
import styles from "./Gallery.module.css";

const galleryImages = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Elegante natürliche Nagelmodellage",
    category: "Natural",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Helle French Nails mit gepflegtem Finish",
    category: "French",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Dezentes modernes Nageldesign",
    category: "Nail Art",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Elegante beige Nägel",
    category: "Nude",
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "Professionelle Maniküre im GLOW Nailstudio",
    category: "Maniküre",
  },
  {
    src: "/images/gallery-6.jpg",
    alt: "Gepflegte Nägel mit glänzendem Finish",
    category: "Glossy",
  },
];

export default function Gallery() {
  const [mounted, setMounted] = useState(false);
  const [activeImage, setActiveImage] = useState<number | null>(
    null,
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveImage((current) => {
      if (current === null) {
        return null;
      }

      return current === 0
        ? galleryImages.length - 1
        : current - 1;
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveImage((current) => {
      if (current === null) {
        return null;
      }

      return current === galleryImages.length - 1
        ? 0
        : current + 1;
    });
  }, []);

  useEffect(() => {
    if (activeImage === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [
    activeImage,
    closeLightbox,
    showNext,
    showPrevious,
  ]);

  const lightbox =
    activeImage !== null ? (
      <div
        className={styles.lightbox}
        role="dialog"
        aria-modal="true"
        aria-label="Vergrößerte Galerieansicht"
      >
        <button
          type="button"
          className={styles.lightboxBackdrop}
          onClick={closeLightbox}
          aria-label="Galerie schließen"
        />

        <div className={styles.lightboxContent}>
          <div className={styles.lightboxTop}>
            <div>
              <span>
                {String(activeImage + 1).padStart(2, "0")}
                {" / "}
                {String(galleryImages.length).padStart(
                  2,
                  "0",
                )}
              </span>

              <strong>
                {galleryImages[activeImage].category}
              </strong>
            </div>

            <button
              type="button"
              className={styles.closeButton}
              onClick={closeLightbox}
              aria-label="Galerie schließen"
            >
              <span />
              <span />
            </button>
          </div>

          <div className={styles.lightboxImage}>
            <Image
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].alt}
              fill
              sizes="(max-width: 700px) 94vw, 560px"
              priority
            />
          </div>

          <div className={styles.lightboxBottom}>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Vorheriges Bild"
            >
              <span aria-hidden="true">←</span>
              Zurück
            </button>

            <p>{galleryImages[activeImage].alt}</p>

            <button
              type="button"
              onClick={showNext}
              aria-label="Nächstes Bild"
            >
              Weiter
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    ) : null;

  return (
    <>
      <section id="galerie" className={styles.section}>
        <div className={styles.glow} aria-hidden="true" />

        <div className={styles.container}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              Unsere Arbeiten
            </span>

            <h2>
              Kleine Details.
              <span>Große Wirkung.</span>
            </h2>

            <p>
              Entdecke ausgewählte Arbeiten aus dem GLOW
              NAILSTUDIO. Natürlich, elegant und individuell
              auf jeden Stil abgestimmt.
            </p>
          </div>

          <div className={styles.gallery}>
            {galleryImages.map((image, index) => (
              <button
                type="button"
                className={styles.galleryItem}
                key={image.src}
                onClick={() => setActiveImage(index)}
                aria-label={`${image.alt} vergrößern`}
              >
                <span className={styles.imageWrapper}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                  />
                </span>

                <span className={styles.imageOverlay}>
                  <span className={styles.imageCategory}>
                    {image.category}
                  </span>

                  <span
                    className={styles.openIcon}
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className={styles.bottom}>
            <div className={styles.bottomText}>
              <span>Dein Wunschdesign</span>

              <p>
                Gemeinsam finden wir Form, Farbe und Design,
                das perfekt zu dir passt.
              </p>
            </div>

            <a className={styles.button} href="/termin">
              Termin vereinbaren
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {mounted && lightbox
        ? createPortal(lightbox, document.body)
        : null}
    </>
  );
}