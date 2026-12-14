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
import { useLang } from "../i18n/LangContext";
import { useEnquiry } from "../context/EnquiryContext";
import { Icon, focusRing } from "./ui.jsx";

const PHOTOS = [aj1, aj2, aj3, aj4, aj5, aj6];

// Paint chips in the hero: tap one and the shop photo takes on that colour.
const SHADES = [
  ["#5BA4E6", "Sky"],
  ["#8BC49A", "Sage"],
  ["#F28DB2", "Blush"],
  ["#F28C38", "Marigold"],
  ["#F2C94C", "Turmeric"],
  ["#F2EBDD", "Ivory"],
  ["#D64545", "Brick"],
  ["#A98BDB", "Lavender"],
];

function PhotoBackdrop({ still, tint }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setActive((p) => (p + 1) % PHOTOS.length), 5000);
    return () => clearInterval(id);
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
            transition: still ? "opacity 1.2s ease" : "opacity 1.4s ease, transform 7s ease-out",
          }}
        />
      ))}
      {/* the chosen shade, blended over the photo */}
      <div
        className="absolute inset-0"
        style={{
          background: tint || "transparent",
          mixBlendMode: "color",
          opacity: tint ? 0.55 : 0,
          transition: "background 600ms ease, opacity 600ms ease",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-zinc-950/90 via-zinc-950/60 to-zinc-950/10 lg:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 to-transparent" />
    </div>
  );
}

export default function Home() {
  const { t } = useLang();
  const { add, has, openList } = useEnquiry();
  const reduce = useReducedMotion();
  const [hook, setHook] = useState(0);
  const [tint, setTint] = useState(null);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setHook((p) => (p + 1) % 4), 3200);
    return () => clearInterval(id);
  }, [reduce]);

  const featured = products.slice(0, 10);
  const hello = waLink("Namaste AJ Traders, mujhe paint ke baare mein jaankari chahiye.");

  const steps = [1, 2, 3];
  const stats = [
    [`${products.length}+`, t("stat.products")],
    ["100%", t("stat.genuine")],
    ["₹0", t("stat.delivery")],
    ["7", t("stat.categories")],
  ];

  return (
    <div className="bg-zinc-950 text-white">
      {/* HERO */}
      <section className="relative overflow-hidden px-5 pt-32 pb-12 sm:pb-16 min-h-[100svh] flex items-end lg:items-center">
        <PhotoBackdrop still={reduce} tint={tint} />

        <div className="relative max-w-6xl mx-auto w-full">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0"
          >
            <p className="inline-block mb-5 px-4 py-1.5 rounded-full border border-amber-300/40 bg-black/40 backdrop-blur text-amber-200 text-sm font-medium">
              {t("home.badge")}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.05]">
              <span className="block min-h-[2.2em]">
                <motion.span
                  key={hook}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="block"
                >
                  {t(`hook.${hook}`)}
                </motion.span>
              </span>
              <span className="block text-zinc-300 font-bold text-3xl sm:text-5xl">{t("home.h1b")}</span>
            </h1>
            <p className="mt-5 text-zinc-200 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">{t("home.sub")}</p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href={telLink} className={`inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 active:scale-[0.98] transition font-bold text-lg px-8 py-4 rounded-full shadow-lg shadow-red-900/40 ${focusRing}`}>
                <Icon name="phone" /> {t("nav.callNow")}
              </a>
              <a href={hello} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 bg-black/30 backdrop-blur border border-white/40 hover:bg-white/10 active:scale-[0.98] transition font-semibold text-lg px-8 py-4 rounded-full ${focusRing}`}>
                <Icon name="chat" /> {t("home.whatsapp")}
              </a>
            </div>

            <div className="mt-10">
              <p className="text-sm text-zinc-300 mb-3">{t("home.tintHint")}</p>
              <div className="flex justify-center lg:justify-start gap-2 sm:gap-3">
                {SHADES.map(([hex, name]) => (
                  <button
                    key={hex}
                    type="button"
                    aria-pressed={tint === hex}
                    aria-label={name}
                    title={name}
                    onClick={() => setTint(tint === hex ? null : hex)}
                    className={`aj-chip w-8 sm:w-11 h-16 sm:h-20 rounded-t-lg rounded-b-sm border border-white/20 ${focusRing}`}
                    style={{ background: hex }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="px-5 pb-14 sm:pb-20">
        <dl className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-8">
          {stats.map(([n, label], i) => (
            <div key={label} className={`px-4 sm:px-8 ${i % 2 === 1 ? "border-l border-zinc-800" : ""} ${i > 0 ? "md:border-l md:border-zinc-800" : ""}`}>
              <dt className="font-display text-4xl sm:text-5xl font-extrabold text-amber-300">{n}</dt>
              <dd className="mt-1 text-zinc-400 text-sm sm:text-base">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* PRODUCTS RAIL */}
      <section className="pb-16 sm:pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 mb-7 sm:mb-9 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-4xl font-bold">{t("home.productsTitle")}</h2>
          <a
            href="#products"
            onClick={(e) => { e.preventDefault(); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}
            className={`shrink-0 text-amber-300 font-semibold underline underline-offset-4 ${focusRing}`}
          >
            {t("home.seeAll")}
          </a>
        </div>

        <div className="aj-marquee-wrap">
          <div className="aj-marquee flex gap-5 sm:gap-6 w-max">
            {[...featured, ...featured].map((p, n) => {
              const dup = n >= featured.length;
              return (
                <div key={n} aria-hidden={dup} className="w-40 sm:w-52 md:w-56 shrink-0 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
                  <div className="bg-gray-100 aspect-[4/5]">
                    <img src={p.image} alt={dup ? "" : p.name} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex items-center gap-2 p-3">
                    <span className="flex-1 text-sm font-semibold leading-tight line-clamp-2">{p.name}</span>
                    <button
                      tabIndex={dup ? -1 : 0}
                      onClick={() => { add(p); }}
                      aria-label={t("home.addAria", { name: p.name })}
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${has(p.id) ? "bg-amber-300 text-zinc-950" : "bg-zinc-800 text-white hover:bg-zinc-700"} ${focusRing}`}
                    >
                      <Icon name={has(p.id) ? "check" : "plus"} className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-5 mt-5">
          <button onClick={openList} className={`text-sm text-zinc-400 hover:text-white underline underline-offset-4 ${focusRing}`}>{t("home.railHint")}</button>
        </div>
      </section>

      {/* HOW IT WORKS: a real sequence, so numbered */}
      <section className="px-5 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16">
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.05]">{t("home.stepsTitle")}</h2>
          <ol className="divide-y divide-zinc-800 border-y border-zinc-800">
            {steps.map((n) => (
              <li key={n} className="flex gap-5 py-6">
                <span className="font-display text-3xl font-extrabold text-amber-300 w-8 shrink-0">{n}</span>
                <div>
                  <h3 className="font-bold text-lg">{t(`step.${n}.t`)}</h3>
                  <p className="text-zinc-400 mt-1 leading-relaxed">{t(`step.${n}.d`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SHOP PHOTOS */}
      <section className="pb-14 overflow-hidden">
        <h2 className="font-display text-2xl sm:text-4xl font-bold px-5 max-w-6xl mx-auto mb-6">{t("home.shopTitle")}</h2>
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

      {/* FINAL CTA */}
      <section className="px-5 pb-16">
        <div className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-zinc-900 p-8 sm:p-12 text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-bold">{t("home.ctaTitle")}</h2>
          <p className="mt-3 text-zinc-400">{t("home.ctaSub")}</p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={telLink} className={`inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 font-bold px-8 py-4 rounded-full ${focusRing}`}>
              <Icon name="phone" /> {t("nav.call")}
            </a>
            <a href={hello} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 font-bold px-8 py-4 rounded-full ${focusRing}`}>
              <Icon name="chat" /> {t("home.whatsapp")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}