import Image from "next/image";
import Nav, { CupLogo } from "@/components/Nav";
import Menu from "@/components/Menu";
import OrderForm from "@/components/OrderForm";
import OpenStatus from "@/components/OpenStatus";
import ScrollEffects from "@/components/ScrollEffects";
import { MENU, CAT_LABEL, COMBOS, TICKER, SHOP } from "@/data/menu";

const d = (ms) => ({ "--d": `${ms}ms` });

const FEATURES = [
  ["🫖", "Pulled the traditional way", "Long pour, thick froth, strong taste."],
  ["🥛", "Fresh milk, twice daily", "Delivered at 5 AM and 3 PM."],
  ["🔥", "Snacks fried fresh", "Samosa, bajji and vadai straight from the kadai."],
  ["💸", "Pocket-friendly prices", "Tea from ₹8 — cash & UPI accepted."],
];

const TIMES = [
  ["🌅", "Early Morning", "5:00 AM – 9:00 AM", "Tea, coffee, bun"],
  ["☀️", "Day", "9:00 AM – 3:00 PM", "Full menu"],
  ["🌇", "Evening Rush", "3:00 PM – 8:00 PM", "Hot snacks fresh"],
  ["🌙", "Night", "8:00 PM – 10:30 PM", "Tea & biscuits"],
];

const REVIEWS = [
  ["★★★★★", "Best ₹10 I spend every day. The froth on that masala chai is unreal.", "Karthik, college student"],
  ["★★★★★", "Filter coffee tastes exactly like home. The samosas disappear by 6 PM — come early!", "Priya, office regular"],
  ["★★★★☆", "Our whole team gets the office flask every evening. Cheap, hot and always on time.", "Ravi, shop owner"],
];

function SectionHead({ eyebrow, title, sub, light }) {
  return (
    <div className="center">
      <div className="eyebrow hand reveal" style={light ? { color: "var(--gold)" } : undefined}>{eyebrow}</div>
      <h2 className="title reveal" style={{ ...d(80), ...(light ? { color: "#fff" } : {}) }}>{title}</h2>
      {sub && <p className="sub reveal" style={d(160)}>{sub}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container">
          <h1 className="hero-in">
            TEA KADA
            <span className="i-cup">
              I
              <span className="hero-cup" aria-hidden="true">
                <span className="steam" /><span className="steam" /><span className="steam" />
                <svg viewBox="0 0 120 90">
                  <path d="M20 30h70v18a32 32 0 0 1-32 32h-6a32 32 0 0 1-32-32z" fill="#fff" />
                  <path d="M90 36h6a12 12 0 0 1 0 24h-8" stroke="#fff" strokeWidth="6" fill="none" />
                  <ellipse cx="55" cy="30" rx="35" ry="6" fill="#c8843a" />
                  <rect x="8" y="82" width="100" height="6" rx="3" fill="#fff" />
                </svg>
              </span>
            </span>
          </h1>
          <span className="underline" aria-hidden="true" />
          <div className="tagline hand hero-in">Tea… Coffee… Snacks…</div>
          <p className="lead hero-in">Your everyday street-side tea stall. Strong, frothy chai pulled the old way, fresh filter coffee and hot snacks — honest taste at honest prices.</p>
          <div className="btns hero-in">
            <a href="#prices" className="btn btn-gold">See Price List</a>
            <a href="#visit" className="btn btn-ghost">Order Now</a>
          </div>
          <div className="hero-badges hero-in">
            <span>☕ Tea ₹10</span><span>🥛 Coffee ₹15</span><span>🥟 Snacks ₹20</span>
          </div>
        </div>
        <div className="scroll-hint" aria-hidden="true">SCROLL</div>
      </section>

      {/* TICKER */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="container about-grid">
          <div className="about-img reveal left">
            <Image src="/images/tea-kadai.webp" alt="Tea master pouring tea at Tea Kadai while friends enjoy chai at a steel table"
              width={1672} height={941} sizes="(max-width: 900px) 92vw, 560px" />
            <div className="stamp"><b>₹10</b>a glass of happiness</div>
          </div>
          <div>
            <div className="eyebrow hand reveal">Namma ooru tea kadai</div>
            <h2 className="title reveal" style={d(80)}>Every street needs a Tea Kadai</h2>
            <p className="sub reveal" style={d(160)}>Morning before work, evening after college, a break between deliveries — the tea kadai is where the whole street meets. We boil our tea dust with fresh milk, pull it high for that perfect froth, and serve it hot in a glass, every single time.</p>
            <ul className="feature-list">
              {FEATURES.map(([ic, b, s], i) => (
                <li key={b} className="reveal" style={d(220 + i * 60)}>
                  <span className="ic">{ic}</span><div><b>{b}</b><small>{s}</small></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* POUR BAND */}
      <div className="pour-band">
        <div className="container pour-grid">
          <div className="pour-scene reveal zoom" aria-hidden="true">
            <svg className="kettle" viewBox="0 0 140 110">
              <rect x="20" y="20" width="80" height="80" rx="10" fill="#cfd5da" />
              <rect x="20" y="20" width="80" height="12" rx="4" fill="#e9edf0" />
              <path d="M100 40 L135 55 L130 62 L100 55z" fill="#b9c0c6" />
              <path d="M20 35 C-5 40,-5 80,20 85" stroke="#9aa3aa" strokeWidth="8" fill="none" />
              <rect x="35" y="45" width="10" height="45" rx="4" fill="#e9edf0" opacity=".6" />
            </svg>
            <div className="stream" />
            <div className="glass"><div className="fill" /></div>
          </div>
          <div>
            <h2 className="reveal">From the kettle to your glass <span className="hand">in 30 seconds.</span></h2>
            <p className="reveal" style={{ ...d(100), opacity: 0.85, marginTop: 10 }}>Our tea master has been pulling chai on this corner for over 15 years. Watch the pour, smell the cardamom, and wait for that froth.</p>
            <div className="stats">
              {[[1200, "glasses / day"], [15, "years serving"], [MENU.length, "menu items"]].map(([n, l], i) => (
                <div key={l} className="stat reveal" style={d(150 + i * 70)}><b data-count={n}>0</b><small>{l}</small></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MENU */}
      <section className="menu" id="menu">
        <div className="container">
          <SectionHead eyebrow="Full menu" title="What's boiling today" sub="Tap a category to filter. All prices include taxes." />
          <Menu />
        </div>
      </section>

      {/* PRICE LIST */}
      <section id="prices">
        <div className="container">
          <SectionHead eyebrow="Rate card" title="Complete price list" sub="Same rates as the board at our counter — no hidden charges." />
          <div className="board-wrap" style={{ marginTop: 40 }}>
            <div className="chalkboard reveal left">
              <h3>☕ Tea Kadai Rates</h3>
              {Object.entries(CAT_LABEL).map(([cat, label]) => (
                <div key={cat}>
                  <h4>{label}</h4>
                  {MENU.filter((m) => m.cat === cat).map((m) => (
                    <div key={m.name} className="row"><span>{m.name}</span><span className="dots" /><b>₹{m.price}</b></div>
                  ))}
                </div>
              ))}
              <p className="note">Parcel: +₹2 per cup · Prices incl. taxes</p>
            </div>
            <div>
              <h3 className="reveal right" style={{ color: "var(--wood)", fontSize: "1.6rem", marginBottom: 16 }}>🔥 Combo Offers</h3>
              <div className="combos">
                {COMBOS.map((c, i) => (
                  <div key={c.name} className="combo reveal right" style={d(80 + i * 60)}>
                    <span className="emoji">{c.e}</span>
                    <div><h4>{c.name}</h4><p>{c.items}</p></div>
                    <div className="amt"><s>₹{c.was}</s><b>₹{c.price}</b></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMINGS */}
      <section className="timings" id="timings">
        <div className="container center">
          <div className="eyebrow hand reveal" style={{ color: "var(--gold)" }}>Open all 7 days</div>
          <h2 className="title reveal" style={{ ...d(80), color: "#fff" }}>When the kettle is on</h2>
          <OpenStatus />
          <div className="time-grid">
            {TIMES.map(([e, t, h, s], i) => (
              <div key={t} className="time-card reveal zoom" style={d(i * 70)}>
                <span className="emoji">{e}</span><b>{t}</b><small>{h}<br />{s}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section>
        <div className="container">
          <SectionHead eyebrow="Regulars say" title="The street's favourite stop" />
          <div className="reviews-grid">
            {REVIEWS.map(([stars, text, who], i) => (
              <div key={who} className="review reveal" style={d(i * 90)}>
                <div className="stars">{stars}</div><p>&ldquo;{text}&rdquo;</p><small>— {who}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT / ORDER */}
      <section className="visit" id="visit">
        <div className="container">
          <SectionHead eyebrow="Come say vanakkam" title="Visit or order ahead" />
          <div className="visit-grid" style={{ marginTop: 40 }}>
            <div className="info-card reveal left">
              <h3 style={{ fontSize: "1.5rem" }}>☕ Tea Kadai</h3>
              <div className="item"><span>📍</span><span>{SHOP.address[0]}<br />{SHOP.address[1]}</span></div>
              <div className="item"><span>📞</span><span><a href={`tel:${SHOP.phone.replace(/\s/g, "")}`}>{SHOP.phone}</a></span></div>
              <div className="item"><span>💬</span><span><a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a></span></div>
              <div className="item"><span>💳</span><span>Cash · UPI · GPay · PhonePe · Paytm</span></div>
              <div className="item"><span>🕔</span><span>5:00 AM – 10:30 PM, all days</span></div>
              <div className="item"><span>🛵</span><span>Free delivery within 1 km for orders above ₹100</span></div>
            </div>
            <OrderForm />
          </div>
        </div>
      </section>

      <footer>
        <div className="logo" style={{ color: "#fff" }}><CupLogo />TEA KADAI</div>
        <p>Tea… Coffee… Snacks… · © {new Date().getFullYear()} Tea Kadai. Made with chai.</p>
      </footer>

      <ScrollEffects />
    </>
  );
}
