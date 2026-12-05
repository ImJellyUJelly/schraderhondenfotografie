"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Photo } from "../lib/photos";
import PhotoPlaceholder from "./photo-placeholder";

export default function HeroSlideshow({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [failed, setFailed] = useState<string[]>([]);
  const slides = photos.filter(photo => photo.src.trim() && !failed.includes(photo.src));
  const count = slides.length;
  const current = active % Math.max(count, 1);
  const running = count > 1 && !paused && !hovered && !focused && visible && !reducedMotion;
  const imageFailed = (src: string) => setFailed(previous => previous.includes(src) ? previous : [...previous, src]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motionChanged = () => setReducedMotion(media.matches);
    const visibilityChanged = () => setVisible(!document.hidden);
    motionChanged();
    visibilityChanged();
    media.addEventListener("change", motionChanged);
    document.addEventListener("visibilitychange", visibilityChanged);
    return () => {
      media.removeEventListener("change", motionChanged);
      document.removeEventListener("visibilitychange", visibilityChanged);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((current + 1) % count), 5000);
    return () => window.clearTimeout(timer);
  }, [running, current, count]);

  return <div
    className="hero-slideshow"
    role="region"
    aria-roledescription="carrousel"
    aria-label="Foto’s van honden en puppy’s"
    onMouseEnter={() => setHovered(true)}
    onMouseLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    }}
  >
    <div className="photo-space hero-photo">
      {count ? slides.map((photo, index) => <div key={photo.src} className={`hero-slide${index === current ? " is-active" : ""}`} aria-hidden={index !== current}>
        <img src={photo.src} alt={photo.alt} width={1500} height={1000} loading="eager" fetchPriority={index === 0 ? "high" : "low"}
          ref={image => {
            if (image?.complete && image.naturalWidth === 0) imageFailed(photo.src);
          }}
          onError={() => imageFailed(photo.src)} />
      </div>) : <PhotoPlaceholder hero />}
      <span className="photo-tag">Buiten. Samen. Helemaal zichzelf.</span>
    </div>
    {count > 1 && <div className="slideshow-controls">
      <div className="slideshow-dots" role="group" aria-label="Foto kiezen">
        {slides.map((photo, index) => <button key={photo.src} type="button" className="slideshow-dot" aria-label={`Toon foto ${index + 1} van ${count}`} aria-pressed={index === current}
          onClick={() => { setActive(index); setPaused(true); }}><span aria-hidden="true" /></button>)}
      </div>
      {!reducedMotion && <button className="slideshow-toggle" type="button" aria-label={paused ? "Fotowisseling hervatten" : "Fotowisseling pauzeren"}
        onClick={event => {
          setPaused(previous => !previous);
          if (event.detail > 0) event.currentTarget.blur();
        }}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        <span>{paused ? "Afspelen" : "Pauzeren"}</span>
      </button>}
      <span className="sr-only" aria-live={running ? "off" : "polite"} aria-atomic="true">Foto {current + 1} van {count}</span>
    </div>}
  </div>;
}
