"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const photos = [
  {
    src: "/images/portfolio/IMG_3387.jpeg",
    alt: "Ljudmixer framför en utomhusscen och publik.",
  },
  {
    src: "/images/portfolio/IMG_3556.jpeg",
    alt: "Ljudbord och musiker på scen under en livekonsert.",
  },
  {
    src: "/images/portfolio/IMG_3098.jpeg",
    alt: "Scen och publik i en konsertsal.",
  },
  {
    src: "/images/portfolio/IMG_3575.jpeg",
    alt: "Orkester på scen i en stor konsertsal.",
  },
  {
    src: "/images/portfolio/IMG_3784.jpeg",
    alt: "Musiker på en teaterscen i scenljus.",
  },
  {
    src: "/images/portfolio/IMG_3568.jpeg",
    alt: "Närbild av ett digitalt ljudbord i scenmiljö.",
  },
  {
    src: "/images/portfolio/69987ACB-7A32-409B-AC48-9AAAAFC3FFD7.jpeg",
    alt: "Ljudmixer i förgrunden med scen och publik utomhus.",
  },
  {
    src: "/images/portfolio/IMG_3279.jpeg",
    alt: "Vit lastbil parkerad utomhus.",
  },
];

export default function PhotoSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % photos.length);
    }, 5500);

    return () => window.clearInterval(intervalId);
  }, [isPaused, prefersReducedMotion]);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + photos.length) % photos.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % photos.length);
  };

  return (
    <section
      className="photo-slideshow"
      aria-label="Bilder från scenarbeten"
      aria-roledescription="bildspel"
    >
      <div className="slideshow-frame">
        {photos.map((photo, index) => (
          <div
            className={`slideshow-slide${index === activeIndex ? " is-active" : ""}`}
            key={photo.src}
            aria-hidden={index !== activeIndex}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 720px) 100vw, (max-width: 1050px) 46vw, 45vw"
              className="slideshow-image"
            />
          </div>
        ))}
      </div>
      <div className="slideshow-controls">
        <span className="slideshow-count" aria-label={`Bild ${activeIndex + 1} av ${photos.length}`}>
          {String(activeIndex + 1).padStart(2, "0")}{" "}
          <span aria-hidden="true">/</span>{" "}
          {String(photos.length).padStart(2, "0")}
        </span>
        <div className="slideshow-buttons">
          <button type="button" onClick={showPrevious} aria-label="Föregående bild">
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? "Starta bildspelet" : "Pausa bildspelet"}
          >
            <span aria-hidden="true">{isPaused ? "▶" : "Ⅱ"}</span>
          </button>
          <button type="button" onClick={showNext} aria-label="Nästa bild">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
