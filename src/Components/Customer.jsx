import { useEffect, useState } from "react";
import { SHOP, waLink } from "../data/shop";
import { useLang } from "../i18n/LangContext";
import { Icon, SectionHead, focusRing } from "./ui";

/* ─────────────────────────────────────────────────────────────
   REAL customer photos: put them in src/customers/ (jpg/png/webp).
   They show up in the gallery automatically.

   REAL reviews: add them below, with the customer's permission:
   { name: "Ramesh Kumar", place: "Chadwal", text: "Paint bahut achha laga." }
   ───────────────────────────────────────────────────────────── */
const REVIEWS = [];

const imgs = import.meta.glob("../customers/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});
const PHOTOS = Object.values(imgs);

export default function Customer() {
  const { t } = useLang();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % PHOTOS.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="bg-zinc-950 text-white px-5 py-16 sm:py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <SectionHead title={t("cust.title")} sub={t("cust.sub")} />

        {PHOTOS.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-12">
            {PHOTOS.map((src, n) => (
              <button
                key={src} onClick={() => setOpen(n)} aria-label={t("cust.openPhoto", { n: n + 1 })}
                className={`overflow-hidden rounded-2xl border border-zinc-800 ${focusRing}`}
              >
                <img src={src} alt={t("cust.alt", { n: n + 1 })} loading="lazy" className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-500" />
              </button>
            ))}
          </div>
        )}

        {REVIEWS.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <blockquote className="text-zinc-200 leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-bold">{r.name}</span>
                  <span className="text-zinc-500"> – {r.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl p-7">
          <div className="text-4xl mb-2" aria-hidden="true">📸</div>
          <h3 className="font-display text-2xl font-bold mb-2">{t("cust.share")}</h3>
          <p className="text-zinc-400 mb-5 leading-relaxed">{t("cust.shareP")}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={waLink("Namaste AJ Traders, mai apne ghar ki photo bhejna chahta hoon.")}
              target="_blank" rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 font-bold px-6 py-3.5 rounded-2xl ${focusRing}`}
            >
              <Icon name="chat" /> {t("cust.sendPhoto")}
            </a>
            <a
              href={SHOP.mapLink} target="_blank" rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 border border-zinc-600 hover:border-amber-300 font-semibold px-6 py-3.5 rounded-2xl ${focusRing}`}
            >
              <Icon name="star" /> {t("cust.review")}
            </a>
          </div>
        </div>
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" onClick={() => setOpen(null)} className="fixed inset-0 z-[10000] bg-black/90 flex items-center justify-center p-4">
          <img src={PHOTOS[open]} alt="" className="max-h-full max-w-full rounded-2xl" onClick={(e) => e.stopPropagation()} />
          <button onClick={() => setOpen(null)} aria-label={t("nav.close")} className={`absolute top-4 right-4 w-11 h-11 rounded-full bg-zinc-800 flex items-center justify-center ${focusRing}`}>
            <Icon name="close" />
          </button>
          {PHOTOS.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); setOpen((i) => (i - 1 + PHOTOS.length) % PHOTOS.length); }} aria-label={t("cust.prev")} className={`absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-zinc-800/90 flex items-center justify-center ${focusRing}`}>
                <Icon name="left" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); setOpen((i) => (i + 1) % PHOTOS.length); }} aria-label={t("cust.next")} className={`absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-zinc-800/90 flex items-center justify-center ${focusRing}`}>
                <Icon name="right" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}