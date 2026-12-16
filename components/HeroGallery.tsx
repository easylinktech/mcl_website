"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/hero-crown-caps-illustrative.jpg", alt: "Illustrative close-up of unbranded metal crown caps and two plastic closures" },
  { src: "/images/crowns-showcase.jpg", alt: "Assorted printed metal crown caps from Metal Crowns product photography" },
  { src: "/images/hero-closures-illustrative.jpg", alt: "Illustrative view of crown caps and plastic closures showing their underside details" },
  { src: "/images/production-line.jpg", alt: "Metal Crowns closure production machinery" },
];

export function HeroGallery() {
  const [current, setCurrent] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => setCurrent(index => (index + 1) % slides.length), 7500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return <div className="hero-gallery photo" role="img" aria-label="Metal Crowns products and production">
    {slides.map((slide, index) => <div className={`hero-slide${current === index ? " is-current" : ""}`} aria-hidden={current !== index} key={slide.src}><Image src={slide.src} alt={slide.alt} fill priority={index === 0} sizes="(max-width: 760px) 100vw, 50vw" /></div>)}
  </div>;
}
