"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades a block in once, the first time it enters the viewport.
 *
 * The animation lives in CSS (.reveal) so that prefers-reduced-motion can
 * switch it off without any JavaScript branch. A <noscript> rule in the root
 * layout keeps the content visible when scripting is unavailable.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  /** Stagger, in milliseconds. Keep it small — this is a fade, not a show. */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // No observer available: show the block by writing the attribute the CSS
    // reads, rather than by setting state during the effect.
    if (typeof IntersectionObserver === "undefined") {
      node.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      data-visible={visible}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
