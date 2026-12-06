"use client";

import { useEffect, useState } from "react";

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  name: string;
  links: NavLink[];
}

export function Navbar({ name, links }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header className={`nav-wrapper ${scrolled ? "nav-scrolled" : ""}`}>
        <nav className="nav-pill" aria-label="Main navigation">
          <a href="#about" className="nav-logo">
            <span className="nav-logo-mark">{initials}</span>
            <span className="nav-logo-text">{name.split(" ")[0]}</span>
          </a>

          <ul className="nav-links nav-desktop">
            {links.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={isActive ? "active" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a href="#contact" className="nav-cta nav-desktop">
            Let&apos;s Talk
          </a>

          <button
            className="hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`hamburger-line ${menuOpen ? "open" : ""}`} />
          </button>
        </nav>

        <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
          <ul className="mobile-nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-primary" onClick={closeMenu}>
            Let&apos;s Talk
          </a>
        </div>
      </header>
    </>
  );
}
