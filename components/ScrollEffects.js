"use client";
import { useEffect } from "react";

// Reveals every .reveal element once as it scrolls into view, and counts up [data-count] numbers.
export default function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const countUp = (b) => {
      if (b.dataset.done) return;
      b.dataset.done = "1";
      const end = +b.dataset.count;
      if (reduce) { b.textContent = end + "+"; return; }
      const t0 = performance.now(), dur = 1200;
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        b.textContent = Math.round(end * e) + (p === 1 ? "+" : "");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const timers = [];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const t = en.target;
        t.classList.add("in");
        io.unobserve(t);
        t.querySelectorAll("[data-count]").forEach(countUp);
        const delay = parseInt(getComputedStyle(t).getPropertyValue("--d")) || 0;
        // after the reveal, hover feedback goes back to fast 200ms
        timers.push(setTimeout(() => t.classList.add("settled"), 650 + delay));
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);

  return null;
}
