"use client";
import { useState } from "react";
import { MENU, SHOP } from "@/data/menu";

export default function OrderForm() {
  const [item, setItem] = useState(0);
  const [qty, setQty] = useState(2);
  const [name, setName] = useState("");
  const q = Math.max(1, Number(qty) || 1);
  const total = MENU[item].price * q;

  const submit = (e) => {
    e.preventDefault();
    const msg = `Hi Tea Kadai! Order from ${name.trim()}: ${q} x ${MENU[item].name} = ₹${total}`;
    window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <form className="order-form reveal right" onSubmit={submit}>
      <h3 style={{ color: "var(--wood)", fontSize: "1.4rem" }}>Quick order</h3>
      <label htmlFor="item">Item</label>
      <select id="item" value={item} onChange={(e) => setItem(+e.target.value)}>
        {MENU.map((m, i) => <option key={m.name} value={i}>{m.name} — ₹{m.price}</option>)}
      </select>
      <label htmlFor="qty">Quantity</label>
      <input id="qty" type="number" min="1" max="50" value={qty} onChange={(e) => setQty(e.target.value)} />
      <label htmlFor="name">Your name</label>
      <input id="name" type="text" placeholder="Name" required value={name} onChange={(e) => setName(e.target.value)} />
      <div className="total">Total: <b>₹{total}</b></div>
      <button type="submit" className="btn btn-gold">Send order on WhatsApp</button>
    </form>
  );
}
