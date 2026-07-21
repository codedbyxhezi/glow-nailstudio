"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import styles from "./RevealSection.module.css";

type RevealVariant = "up" | "fade" | "scale";

type RevealSectionProps = {
  children: ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
  repeat?: boolean;
};

type RevealStyle = CSSProperties & {
  "--reveal-delay": string;
};

export default function RevealSection({
  children,
  delay = 0,
  variant = "up",
  className = "",
  repeat = false,
}: RevealSectionProps) {
  const elementRef = useRef<HTMLDivElement | null>(
    null,
  );

  const [isPrepared, setIsPrepared] =
    useState(false);

  const [isVisible, setIsVisible] =
    useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      setIsVisible(true);
      return;
    }

    const elementPosition =
      element.getBoundingClientRect();

    const alreadyVisible =
      elementPosition.top <
        window.innerHeight * 0.94 &&
      elementPosition.bottom > 0;

    setIsPrepared(true);
    setIsVisible(alreadyVisible);

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (repeat) {
          setIsVisible(entry.isIntersecting);
          return;
        }

        if (!entry.isIntersecting) {
          return;
        }

        setIsVisible(true);
        observer.disconnect();
      },
      {
        threshold: repeat ? 0.18 : 0.08,
        rootMargin: repeat
          ? "-4% 0px -4% 0px"
          : "0px 0px -8% 0px",
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [repeat]);

  const revealStyle: RevealStyle = {
    "--reveal-delay": `${delay}ms`,
  };

  return (
    <div
      ref={elementRef}
      className={[
        styles.wrapper,
        styles[variant],
        isPrepared && !isVisible
          ? styles.prepared
          : "",
        isVisible ? styles.visible : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={revealStyle}
    >
      {children}
    </div>
  );
}