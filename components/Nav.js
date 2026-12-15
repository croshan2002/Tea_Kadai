"use client";
import { useEffect, useState } from "react";

const LINKS = [["#about", "About"], ["#menu", "Menu"], ["#prices", "Price List"], ["#timings", "Timings"], ["#visit", "Visit / Order"]];

export function CupLogo() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M10 26h36v10a16 16 0 0 1-16 16h-4a16 16 0 0 1-16-16z" fill="#c8843a" />
      <path d="M46 30h4a6 6 0 0 1 0 12h-5" />
      <path d="M6 58h48" />
      <path d="M22 8c-3 4 3 6 0 12M30 6c-3 4 3 6 0 12M38 8c-3 4 3 6 0 12" stroke="#f5c518" />
    </svg>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="container">
        <a href="#home" className="logo"><CupLogo />TEA KADAI</a>
        <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>☰</button>
        <ul>
          {LINKS.map(([href, label]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      </div>
    </header>
  );
}
