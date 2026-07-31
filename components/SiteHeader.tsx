"use client";

import { useEffect, useRef, useState } from "react";
import { navigation, person } from "@/data/profile";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string>("");
  const toggleRef = useRef<HTMLButtonElement>(null);

  /* Hairline appears only once the page has moved. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Marks the section currently being read. */
  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setCurrent(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Escape closes the mobile menu and returns focus to its button. */
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-paper/92 backdrop-blur-[6px] transition-colors duration-300 ${
        scrolled ? "border-b border-rule" : "border-b border-transparent"
      }`}
    >
      <div className="wrap">
        <div className="flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
          <a
            href="#top"
            className="flex h-11 items-center font-display text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink"
          >
            {person.name}
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navigation.map((item) => {
                const isCurrent = current === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isCurrent ? "true" : undefined}
                      className={`tap link link-grow text-sm transition-colors duration-300 ${
                        isCurrent
                          ? "text-forest [background-size:100%_1px]"
                          : "text-ink-70 hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a href="#contact" className="btn btn-secondary text-[0.8125rem]">
                  Let&rsquo;s connect
                </a>
              </li>
            </ul>
          </nav>

          {/* Mobile toggle */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mr-3 flex h-11 min-w-11 items-center justify-center px-3 text-sm text-ink lg:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-rule bg-paper lg:hidden"
      >
        <nav aria-label="Sections" className="wrap">
          <ul className="py-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[3rem] items-center border-b border-rule text-[1.0625rem] text-ink last:border-b-0"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary mb-6 w-full"
          >
            Let&rsquo;s connect
          </a>
        </nav>
      </div>
    </header>
  );
}
