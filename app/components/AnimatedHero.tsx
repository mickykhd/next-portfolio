"use client";

import { useEffect, useState } from "react";

interface AnimatedHeroProps {
  name: string;
  location: string;
  roles: string[];
  tagline: string;
  description: string;
  ctaButtons: React.ReactNode;
  marqueeItems: string[];
}

export function AnimatedHero({
  name,
  location,
  roles,
  tagline,
  description,
  ctaButtons,
  marqueeItems,
}: AnimatedHeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let typeTimer: number | undefined;
    if (reducedMotion) {
      typeTimer = window.setTimeout(() => setTypedCount(name.length), 0);
    } else {
      let current = 0;
      const step = () => {
        current += 1;
        setTypedCount(current);
        if (current < name.length) {
          typeTimer = window.setTimeout(step, 75);
        }
      };
      typeTimer = window.setTimeout(step, 260);
    }

    const roleTimer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);

    return () => {
      cancelAnimationFrame(raf);
      if (typeTimer !== undefined) clearTimeout(typeTimer);
      clearInterval(roleTimer);
    };
  }, [name, roles.length]);

  const marquee = [...marqueeItems, ...marqueeItems];
  const typedName = name.slice(0, typedCount);

  return (
    <>
      <section className={`hero ${mounted ? "hero-mounted" : ""}`} id="about">
        <div className="hero-badge hero-stagger-1">
          <span className="status-pulse" aria-hidden="true" />
          <span>Available for opportunities</span>
          <span className="badge-dot" aria-hidden="true">&middot;</span>
          <span className="badge-location">{location}</span>
        </div>

        <h1 className="hero-name hero-stagger-2" aria-label={name}>
          <span className="gradient-text" aria-hidden="true">
            {typedName}
          </span>
          <span className="typewriter-cursor" aria-hidden="true" />
          <noscript>{name}</noscript>
        </h1>

        <div className="hero-role-row hero-stagger-3" aria-live="polite">
          <span className="hero-role-prefix">Crafting web experiences as a</span>
          <span key={roles[roleIndex]} className="hero-role-pill">
            {roles[roleIndex]}
          </span>
        </div>

        <p className="hero-tagline hero-stagger-3">{tagline}</p>

        <p className="hero-description hero-stagger-4">{description}</p>

        <div className="hero-actions hero-stagger-5">{ctaButtons}</div>

        <div className="hero-stats hero-stagger-5">
          <div className="stat-item">
            <span className="stat-value">5+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-divider" aria-hidden="true" />
          <div className="stat-item">
            <span className="stat-value">React &amp; Next.js</span>
            <span className="stat-label">Core Architecture</span>
          </div>
          <div className="stat-divider" aria-hidden="true" />
          <div className="stat-item">
            <span className="stat-value">AI-Native</span>
            <span className="stat-label">Modern Workflow</span>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {marquee.map((item, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
