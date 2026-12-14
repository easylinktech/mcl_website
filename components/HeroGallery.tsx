"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/hero-crown-caps-illustrative.jpg", alt: "Illustrative close-up of unbranded metal crown caps and two plastic closures" },
  { src: "/images/crowns-showcase.jpg", alt: "Assorted printed metal crown caps from Metal Crowns product photography" },
  { src: "/images/hero-closures-illustrative.jpg", alt: "Illustrative view of crown caps and plastic closures showing their underside details" },
  { src: "/images/production-line.jpg", alt: "Metal Crowns closure production machinery" },
];

export function HeroGallery() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || interacting || reducedMotion) return;
    const timer = window.setInterval(() => setCurrent(index => (index + 1) % slides.length), 3000);
    return () => window.clearInterval(timer);
  }, [paused, interacting, reducedMotion]);

  return <div className="hero-gallery photo" aria-label="Metal Crowns products and production" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
    {slides.map((slide, index) => <div className={`hero-slide${current === index ? " is-current" : ""}`} aria-hidden={current !== index} key={slide.src}><Image src={slide.src} alt={slide.alt} fill priority={index === 0} sizes="(max-width: 760px) 100vw, 50vw" /></div>)}
    <div className="hero-gallery-controls" aria-label="Hero image controls">
      <button type="button" className="hero-gallery-pause" aria-label={paused ? "Play image gallery" : "Pause image gallery"} onClick={() => setPaused(value => !value)}>{paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}</button>
      {slides.map((slide, index) => <button type="button" className={`hero-gallery-dot${current === index ? " is-current" : ""}`} aria-label={`Show image ${index + 1} of ${slides.length}`} aria-current={current === index ? "true" : undefined} onClick={() => setCurrent(index)} key={slide.src}><span /></button>)}
    </div>
  </div>;
}
