import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import aj1 from "../assets/aj1.png";
import aj2 from "../assets/aj2.png";
import aj3 from "../assets/aj3.png";
import aj4 from "../assets/aj4.png";
import aj5 from "../assets/aj5.png";
import aj6 from "../assets/aj6.png";
import { products } from "../data/products";
import { telLink, waLink } from "../data/shop";

const PHOTOS = [aj1, aj2, aj3, aj4, aj5, aj6];

const HOOKS = [
  "Diwali aa rahi hai?",
  "Ghar mein shaadi hai?",
  "Naya ghar bana hai?",
  "Deewarein purani lag rahi hain?",
];

const goTo = (e, id) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

/* ── Chhote line icons ── */
const ICONS = {
  truck: (
    <>
      <path d="M14 17V6H2v11h2" />
      <path d="M14 9h4l4 4v4h-2" />
      <circle cx="7" cy="17.5" r="2" />
      <circle cx="17" cy="17.5" r="2" />
      <path d="M9 17.5h6" />
    </>
  ),
  bolt: <path d="M13 2 3 14h8l-1 8 10-12h-8z" />,
  star: (
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  ),
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.2A8 8 0 1 1 21 12z" />,
};

function Icon({ name, className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

/* ── Background mein dheere dheere badalti photos ── */
function PhotoBackdrop({ still }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (still) return;
    const t = setInterval(
      () => setActive((p) => (p + 1) % PHOTOS.length),
      5000,
    );
    return () => clearInterval(t);
  }, [still]);

  return (
    <div aria-hidden="true" className="absolute inset-0 bg-zinc-950">
      {PHOTOS.map((src, n) => (
        <img
          key={n}
          src={src}
          alt=""
          loading={n === 0 ? "eager" : "lazy"}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: n === active ? 1 : 0,
            filter: "brightness(0.8) saturate(0.9)",
            transform: n === active && !still ? "scale(1.1)" : "scale(1)",
            transition: still
              ? "opacity 1.2s ease"
              : "opacity 1.4s ease, transform 7s ease-out",
          }}
        />
      ))}
      {/* sirf text wali taraf gehra, baaki photo saaf dikhe */}
      <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-zinc-950/90 via-zinc-950/55 to-zinc-950/10 lg:from-zinc-950/90 lg:via-zinc-950/55 lg:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 to-transparent" />
    </div>
  );
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Home() {
  const reduce = useReducedMotion();
  const [hook, setHook] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setHook((p) => (p + 1) % HOOKS.length), 3000);
    return () => clearInterval(t);
  }, [reduce]);

  const featured = products.slice(0, 10);
  const hello = waLink(
    "Namaste AJ Traders, mujhe paint ke baare mein jaankari chahiye.",
  );

  return (
    <main className="bg-zinc-950 text-white pb-20 sm:pb-0">
      <style>{`
        @keyframes aj-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .aj-marquee { animation: aj-marquee 40s linear infinite; }
        .aj-marquee-wrap:hover .aj-marquee { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .aj-marquee { animation: none; } }
        .aj-hide-scroll { scrollbar-width: none; }
        .aj-hide-scroll::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ───── HERO ───── */}
      <section className="relative overflow-hidden px-5 pt-32 pb-16 sm:pb-24 min-h-[92vh] flex items-end lg:items-center">
        <PhotoBackdrop still={reduce} />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-6xl mx-auto w-full"
        >
          <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
            <p className="inline-block mb-5 px-4 py-1.5 rounded-full border border-amber-300/40 bg-black/40 backdrop-blur text-amber-200 text-sm font-medium">
              Berger Authorised Dealer, Chadwal (Kathua)
            </p>
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-[1.1] tracking-tight">
              <span
                className="block min-h-[2.2em] sm:min-h-[2.2em]"
                aria-live="polite"
              >
                <motion.span
                  key={hook}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="block"
                >
                  {HOOKS[hook]}
                </motion.span>
              </span>
              <span className="block text-amber-300">Paint karwaya?</span>
            </h1>
            <p className="mt-5 text-zinc-200 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
              Berger paint sahi daam par, ghar tak free delivery ke saath. Rate
              aur shade ke liye abhi poochiye.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href={telLink}
                className={`inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 active:scale-[0.98] transition font-bold text-lg px-8 py-4 rounded-full shadow-lg shadow-red-900/40 ${focusRing}`}
              >
                <Icon name="phone" /> Abhi Call Karein
              </a>
              <a
                href={hello}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 bg-black/30 backdrop-blur border border-white/40 hover:bg-white/10 active:scale-[0.98] transition font-semibold text-lg px-8 py-4 rounded-full ${focusRing}`}
              >
                <Icon name="chat" /> WhatsApp Karein
              </a>
            </div>

            <ul className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 max-w-md mx-auto lg:mx-0">
              {[
                ["truck", "Free Delivery"],
                ["bolt", "Fast Response"],
                ["star", "Best Service"],
              ].map(([icon, t]) => (
                <li
                  key={t}
                  className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left"
                >
                  <span className="shrink-0 w-10 h-10 rounded-xl bg-black/40 backdrop-blur border border-amber-300/30 text-amber-300 flex items-center justify-center">
                    <Icon name={icon} />
                  </span>
                  <span className="font-semibold text-sm sm:text-base leading-tight">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      {/* ───── PRODUCTS ───── */}
      <section className="pb-16 sm:pb-20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 mb-7 sm:mb-9">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Hamara Products
          </h2>
        </div>

        <div className="aj-marquee-wrap relative">
          <div className="aj-marquee flex gap-5 sm:gap-7 w-max">
            {[...featured, ...featured].map((p, n) => (
              <div
                key={n}
                className="
            w-40 sm:w-52 md:w-56
            shrink-0
            overflow-hidden
            rounded-2xl
            bg-gray-100
            shadow-sm
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-lg
          "
              >
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="
              w-full
              aspect-[4/5]
              object-cover
              transition-transform
              duration-500
              hover:scale-105
            "
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── PHOTOS: lagatar chalti patti ───── */}
      <section className="pb-14 overflow-hidden">
        <h2 className="text-2xl sm:text-3xl font-bold px-5 max-w-6xl mx-auto mb-5">
          Hamari dukaan
        </h2>
        <div className="aj-marquee-wrap">
          <div className="aj-marquee flex gap-4 w-max">
            {[...PHOTOS, ...PHOTOS].map((src, n) => (
              <img
                key={n}
                src={src}
                alt={n < PHOTOS.length ? `AJ Traders photo ${n + 1}` : ""}
                aria-hidden={n >= PHOTOS.length}
                loading="lazy"
                className="h-40 sm:h-60 w-auto aspect-[4/3] object-cover rounded-2xl border border-zinc-800"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ───── LAST CTA ───── */}
      <section className="px-5 pb-16">
        <div className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-zinc-900 p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold">
            Diwali, shaadi ya naya ghar? Paint ka rate abhi poochein
          </h2>
          <p className="mt-3 text-zinc-400">
            Call ya WhatsApp karein, hum turant jawab denge.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={telLink}
              className={`inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 font-bold px-8 py-4 rounded-full ${focusRing}`}
            >
              <Icon name="phone" /> Call Karein
            </a>
            <a
              href={hello}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 font-bold px-8 py-4 rounded-full ${focusRing}`}
            >
              <Icon name="chat" /> WhatsApp Karein
            </a>
          </div>
        </div>
      </section>

      {/* ───── PHONE PAR HAMESHA DIKHNE WALI BAR ───── */}
      <div
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-zinc-950/95 backdrop-blur border-t border-zinc-800 p-3 flex gap-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href={telLink}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-red-600 active:bg-red-500 font-bold py-3 rounded-full"
        >
          <Icon name="phone" /> Call
        </a>
        <a
          href={hello}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 active:bg-green-500 font-bold py-3 rounded-full"
        >
          <Icon name="chat" /> WhatsApp
        </a>
      </div>
    </main>
  );
}
