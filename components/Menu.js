"use client";
import { useState } from "react";
import { MENU, CAT_LABEL } from "@/data/menu";

const TABS = [["all", "All"], ...Object.entries(CAT_LABEL)];

export default function Menu() {
  const [filter, setFilter] = useState("all");
  const [touched, setTouched] = useState(false);

  let visible = 0;
  return (
    <>
      <div className="tabs reveal" style={{ "--d": "220ms" }} role="tablist">
        {TABS.map(([key, label]) => (
          <button key={key} className="tab" role="tab" aria-selected={filter === key}
            onClick={() => { setFilter(key); setTouched(true); }}>
            {label}
          </button>
        ))}
      </div>
      {/* Remount on filter change so the shown cards replay a short entrance */}
      <div className="menu-grid" key={touched ? filter : "initial"}>
        {MENU.map((m, i) => {
          const show = filter === "all" || m.cat === filter;
          const cls = ["card", "reveal", m.tag && "has-tag", !show && "hide", touched && "in settled", touched && show && "enter"]
            .filter(Boolean).join(" ");
          const style = touched
            ? { animationDelay: show ? `${Math.min(visible++, 8) * 40}ms` : undefined }
            : { "--d": `${(i % 6) * 60}ms` };
          return (
            <article key={m.name} className={cls} style={style}>
              {m.tag && <span className="tag">{m.tag}</span>}
              <div className="top"><span className="emoji">{m.e}</span><span className="price">₹{m.price}</span></div>
              <h3>{m.name}</h3>
              {m.ta && <div className="ta">{m.ta}</div>}
              <p>{m.desc}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}
