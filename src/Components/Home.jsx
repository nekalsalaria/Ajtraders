import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import aj1 from "../assets/aj1.png";
import aj2 from "../assets/aj2.png";
import aj3 from "../assets/aj3.png";
import aj4 from "../assets/aj4.png";
import aj5 from "../assets/aj5.png";
import aj6 from "../assets/aj6.png";
import { products } from "../data/products";
import { telLink, waLink } from "../data/shop";

const PHOTOS = [aj1, aj2, aj3, aj4, aj5, aj6];

const COLORS = [
  { name: "Aasmani Neela", hex: "#5BA4E6" },
  { name: "Pista Hara", hex: "#8BC49A" },
  { name: "Gulabi", hex: "#F28DB2" },
  { name: "Narangi", hex: "#F28C38" },
  { name: "Sunehri Peela", hex: "#F2C94C" },
  { name: "Malai Safed", hex: "#F2EBDD" },
  { name: "Gehra Lal", hex: "#D64545" },
  { name: "Lavender", hex: "#A98BDB" },
];

const goTo = (e, id) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

/* ── Ghar jiski deewar ka rang badalta hai ── */
function ColorHouse({ color }) {
  return (
    <svg
      viewBox="0 0 320 260"
      className="w-full max-w-md mx-auto drop-shadow-2xl"
      role="img"
      aria-label={`Ghar ki deewar ka rang: ${color.name}`}
    >
      <rect x="10" y="226" width="300" height="10" rx="5" fill="#27272a" />
      <polygon points="160,18 304,112 16,112" fill="#3f3f46" />
      <rect
        x="38" y="112" width="244" height="114"
        fill={color.hex}
        style={{ transition: "fill 0.7s ease" }}
      />
      <rect x="132" y="150" width="56" height="76" rx="3" fill="#1c1917" />
      <circle cx="177" cy="190" r="3" fill="#facc15" />
      <rect x="58" y="138" width="54" height="46" rx="3" fill="#bae6fd" stroke="#1c1917" strokeWidth="4" />
      <rect x="208" y="138" width="54" height="46" rx="3" fill="#bae6fd" stroke="#1c1917" strokeWidth="4" />
      <path d="M85 138v46M58 161h54M235 138v46M208 161h54" stroke="#1c1917" strokeWidth="2" />
    </svg>
  );
}

/* ── Kitna paint chahiye ── */
function PaintCalculator() {
  const [area, setArea] = useState("");
  const sqft = Number(area);
  const litres = sqft > 0 ? Math.ceil((sqft / 70) * 1.1) : 0; // ~70 sq.ft/litre (2 coat) + 10% bachat
  const msg = `Namaste AJ Traders, meri deewar ${sqft} sq.ft. hai (andaaza ${litres} litre paint). Mujhe sahi paint aur rate bataiye.`;

  return (
    <div className="max-w-xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8">
      <h3 className="text-2xl font-black mb-1">Kitna paint lagega?</h3>
      <p className="text-zinc-400 text-sm mb-5">
        Deewar ka kul area likhein (lambai × unchai, square feet mein).
      </p>
      <label htmlFor="area" className="sr-only">Deewar ka area (sq.ft.)</label>
      <input
        id="area"
        type="number"
        inputMode="numeric"
        min="0"
        value={area}
        onChange={(e) => setArea(e.target.value)}
        placeholder="Jaise: 1000"
        className="w-full bg-zinc-950 border border-zinc-700 focus:border-yellow-400 rounded-2xl px-5 py-4 text-xl outline-none"
      />
      {litres > 0 ? (
        <div className="mt-6 text-center" aria-live="polite">
          <div className="text-zinc-400 text-sm">Lagbhag zaroorat (2 coat)</div>
          <div className="text-5xl font-black text-yellow-400 my-1">{litres} Litre</div>
          <p className="text-zinc-500 text-xs">Ye sirf andaaza hai. Sahi matra deewar ki halat par nirbhar hai.</p>
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block bg-green-600 hover:bg-green-500 text-white font-bold text-lg py-4 rounded-2xl"
          >
            💬 WhatsApp par rate poochein
          </a>
        </div>
      ) : (
        <p className="mt-4 text-zinc-500 text-sm">Area likhte hi yahan litre dikh jayenge.</p>
      )}
    </div>
  );
}

export default function Home() {
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);
  const color = COLORS[idx];

  // Jab tak customer khud rang na chune, rang apne aap badalta rahe
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % COLORS.length), 3000);
    return () => clearInterval(t);
  }, [auto]);

  const pick = (n) => {
    setAuto(false);
    setIdx(n);
  };

  return (
    <main className="bg-zinc-950 text-white">
      {/* ───── HERO ───── */}
      <section className="relative overflow-hidden px-5 pt-28 pb-16 sm:pt-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(55% 55% at 75% 40%, ${color.hex}45, transparent 70%)`,
          }}
        />
        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-center lg:text-left">
            <p className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold">
              Authorised Berger Paints Dealer · Chadwal, Kathua
            </p>
            <h1 className="text-4xl sm:text-6xl font-black leading-tight">
              Apni deewaron ko do{" "}
              <span style={{ color: color.hex, transition: "color 0.7s" }}>naya rang</span>
            </h1>
            <p className="mt-5 text-zinc-300 text-lg max-w-lg mx-auto lg:mx-0">
              AJ Traders mein asli Berger paint, sahi daam aur sahi salah. Rang chuniye, matra jaaniye, seedha dukaan se mangwaiye.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href={telLink} className="bg-red-600 hover:bg-red-500 font-bold text-lg px-7 py-4 rounded-2xl text-center">
                📞 Abhi Call Karein
              </a>
              <a
                href="#products"
                onClick={(e) => goTo(e, "products")}
                className="bg-white/10 hover:bg-white/20 border border-white/30 font-semibold text-lg px-7 py-4 rounded-2xl text-center"
              >
                🎨 Paint Dekhein
              </a>
            </div>
          </div>

          {/* Rang badalne wala ghar */}
          <div className="text-center">
            <ColorHouse color={color} />
            <p className="mt-3 text-lg font-bold" aria-live="polite">{color.name}</p>
            <p className="text-zinc-400 text-sm mb-3">Apna pasandida rang chuniye</p>
            <div className="flex flex-wrap justify-center gap-3">
              {COLORS.map((c, n) => (
                <button
                  key={c.hex}
                  onClick={() => pick(n)}
                  aria-label={c.name}
                  aria-pressed={n === idx}
                  className={`w-11 h-11 rounded-full border-2 transition-transform ${
                    n === idx ? "border-white scale-110" : "border-white/20"
                  }`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
            <a
              href={waLink(`Namaste AJ Traders, mujhe "${color.name}" rang ka paint chahiye. Rate aur shade bataiye.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-5 bg-green-600 hover:bg-green-500 font-bold px-6 py-3 rounded-2xl"
            >
              💬 Ye rang chahiye? WhatsApp karein
            </a>
          </div>
        </div>
      </section>

      {/* ───── QUICK CATEGORIES ───── */}
      <section className="px-5 py-12">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-4">
          {[
            ["🏠", "Andar ke liye", "Interior emulsion, washable aur chamakdaar"],
            ["🏗️", "Bahar ke liye", "Barish aur dhoop jhelne wala exterior paint"],
            ["🧰", "Primer, Putty, Enamel", "Deewar aur darwaze ki taiyaari ka saaman"],
          ].map(([icon, t, d]) => (
            <a
              key={t}
              href="#products"
              onClick={(e) => goTo(e, "products")}
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-6 flex gap-4 items-center transition-colors"
            >
              <span className="text-4xl" aria-hidden="true">{icon}</span>
              <span>
                <span className="block font-bold text-lg">{t}</span>
                <span className="block text-zinc-400 text-sm">{d}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ───── TRUST STRIP ───── */}
      <section className="bg-red-700 py-8 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            [`${products.length}`, "Berger Products"],
            ["10 Saal", "Tak Warranty"],
            ["100+ Saal", "Berger ka Bharosa"],
            ["Asli Maal", "Authorised Dealer"],
          ].map(([v, l]) => (
            <div key={l}>
              <div className="text-2xl sm:text-3xl font-black text-yellow-300">{v}</div>
              <div className="text-red-100 text-sm mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ───── CALCULATOR ───── */}
      {/* <section className="py-16 px-5">
        <PaintCalculator />
      </section> */}

      {/* ───── WHY US ───── */}
      <section className="bg-zinc-900 py-16 px-5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-center mb-10">
            Log AJ Traders par kyun bharosa karte hain
          </h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              ["🎨", "Poori Berger Range", "Interior, exterior, sasta ya premium — sab ek hi dukaan mein."],
              ["🤝", "Sahi Salah", "Kaunsa paint kis deewar ke liye theek hai, hum imaandaari se batate hain."],
              ["📍", "Aapke Apne Ilaake Mein", "Chadwal aur Kathua ke aas-paas seedha dealer se, beech ka koi mark-up nahi."],
            ].map(([icon, t, d]) => (
              <div key={t} className="bg-zinc-800 border border-zinc-700 rounded-2xl p-6">
                <div className="text-4xl mb-3" aria-hidden="true">{icon}</div>
                <h3 className="font-bold text-xl mb-2">{t}</h3>
                <p className="text-zinc-400 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── PHOTOS ───── */}
      <section className="py-16 px-5">
        <h2 className="text-3xl font-black text-center mb-8">Ek nazar mein AJ Traders</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          {PHOTOS.map((src, n) => (
            <motion.img
              key={n}
              src={src}
              alt={`AJ Traders photo ${n + 1}`}
              loading="lazy"
              whileHover={{ scale: 1.03 }}
              className="w-full aspect-[4/3] object-cover rounded-2xl border border-zinc-800"
            />
          ))}
        </div>
      </section>
    </main>
  );
}