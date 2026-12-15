"use client";
import { useEffect, useState } from "react";
import { SHOP } from "@/data/menu";

export default function OpenStatus() {
  // Worked out in the browser so it uses the visitor's clock, not the server's.
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const d = new Date(), mins = d.getHours() * 60 + d.getMinutes();
    setOpen(mins >= SHOP.openMinutes && mins < SHOP.closeMinutes);
  }, []);

  return (
    <div className="open-now reveal" style={{ "--d": "140ms" }}>
      <span className={`dot${open === false ? " closed" : ""}`} />
      <span>{open === null ? "Checking…" : open ? "Open now — kettle is hot!" : "Closed now — opens at 5:00 AM"}</span>
    </div>
  );
}
