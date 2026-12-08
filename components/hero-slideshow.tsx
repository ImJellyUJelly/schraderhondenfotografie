"use client";

import { useEffect, useState } from "react";
import type { Photo } from "../lib/photos";
import PhotoPlaceholder from "./photo-placeholder";

export default function HeroSlideshow({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [failed, setFailed] = useState<string[]>([]);
  const slides = photos.filter(photo => photo.src.trim() && !failed.includes(photo.src));
  const count = slides.length;
  const current = active % Math.max(count, 1);
  const running = count > 1 && !hovered && visible && !reducedMotion;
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
  >
    <div className="photo-space hero-photo">
      {count ? slides.map((photo, index) => <div key={photo.src} className={`hero-slide${index === current ? " is-active" : ""}`} aria-hidden={index !== current}>
        <img src={photo.src} alt={photo.alt} width={1500} height={1000} loading="eager" fetchPriority={index === 0 ? "high" : "low"} style={{ objectPosition: photo.position }}
          ref={image => {
            if (image?.complete && image.naturalWidth === 0) imageFailed(photo.src);
          }}
          onError={() => imageFailed(photo.src)} />
      </div>) : <PhotoPlaceholder hero />}
    </div>

  </div>;
}
