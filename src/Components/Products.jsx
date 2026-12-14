import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "../data/products";
import { waLink } from "../data/shop";
import { useLang } from "../i18n/LangContext";
import { useEnquiry } from "../context/EnquiryContext";
import { Icon, focusRing } from "./ui";

const CATEGORIES = [
  ["All", "cat.all"],
  ["Interior", "cat.interior"],
  ["Exterior", "cat.exterior"],
  ["Other", "cat.other"],
];

const forKey = (c) => (c === "Interior" ? "for.interior" : c === "Both" ? "for.both" : c === "Other" ? "for.other" : "for.exterior");
const hasWarranty = (p) => p.warranty && p.warranty !== "—";
const matchCat = (p, cat) => cat === "All" || p.category === cat || p.category === "Both";

function AddButton({ product, className = "" }) {
  const { t } = useLang();
  const { add, has, openList } = useEnquiry();
  const inList = has(product.id);
  return (
    <button
      onClick={() => (inList ? openList() : add(product))}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border font-semibold text-sm py-3 px-3 transition-colors ${
        inList ? "border-amber-300 text-amber-300" : "border-zinc-700 text-zinc-200 hover:border-zinc-500"
      } ${focusRing} ${className}`}
    >
      <Icon name={inList ? "check" : "plus"} className="w-4 h-4" />
      {inList ? t("prod.added") : t("prod.add")}
    </button>
  );
}

function QuickView({ product, onClose }) {
  const { t } = useLang();
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const rows = [
    [t("prod.warranty"), product.warranty],
    [t("prod.finish"), product.finish],
    [t("prod.coverage"), product.coverage],
  ].filter(([, v]) => v && v !== "—");

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[10000] bg-black/80 flex items-end sm:items-center justify-center sm:p-6"
    >
      <motion.div
        role="dialog" aria-modal="true" aria-label={product.name}
        initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto bg-zinc-950 border border-zinc-800 rounded-t-3xl sm:rounded-3xl"
      >
        <div className="h-1.5" style={{ background: product.accent }} />
        <button onClick={onClose} aria-label={t("nav.close")} className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center ${focusRing}`}>
          <Icon name="close" />
        </button>
        <div className="grid sm:grid-cols-2">
          <div className="bg-white aspect-square sm:aspect-auto sm:min-h-full">
            <img src={product.image} alt={`${product.name} Berger paint`} className="w-full h-full object-contain p-6" />
          </div>
          <div className="p-6 sm:p-8 flex flex-col gap-5">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight pr-10">{product.name}</h3>
              <p className="text-zinc-500 text-sm mt-1">{t(forKey(product.category))}</p>
            </div>
            <p className="text-zinc-300 leading-relaxed">{product.description}</p>
            {product.usp?.length > 0 && (
              <ul className="space-y-2 text-sm text-zinc-200">
                {product.usp.map((u) => (
                  <li key={u} className="flex gap-2">
                    <span style={{ color: product.accent }} aria-hidden="true">✔</span>
                    {u}
                  </li>
                ))}
              </ul>
            )}
            {rows.length > 0 && (
              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
                {rows.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-zinc-500 text-xs">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-auto flex flex-col gap-2">
              <a
                href={waLink(`Namaste AJ Traders, mujhe ${product.name} ka rate aur availability bataiye.`)}
                target="_blank" rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 font-bold text-white py-3.5 rounded-xl ${focusRing}`}
                style={{ background: product.accent }}
              >
                <Icon name="chat" /> {t("prod.rate")}
              </a>
              <AddButton product={product} />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProductCard({ product, onView }) {
  const { t } = useLang();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
      className="rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden flex flex-col"
    >
      <div className="h-1.5" style={{ background: product.accent }} />
      <button onClick={() => onView(product)} aria-label={`${t("prod.details")}: ${product.name}`} className={`block aspect-square bg-white ${focusRing}`}>
        <img src={product.image} alt={`${product.name} Berger paint`} loading="lazy" className="w-full h-full object-contain p-3 transition-transform duration-300 hover:scale-105" />
      </button>

      <div className="p-4 flex flex-col gap-3 grow">
        <div>
          <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-zinc-800 border border-zinc-700 px-2.5 py-1 text-zinc-300">{t(forKey(product.category))}</span>
            {hasWarranty(product) && (
              <span className="rounded-full bg-zinc-800 border border-zinc-700 px-2.5 py-1 text-zinc-300">{t("prod.warrantyTag", { x: product.warranty })}</span>
            )}
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2">
          <button onClick={() => onView(product)} className={`rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-200 font-semibold text-sm py-3 ${focusRing}`}>
            {t("prod.details")}
          </button>
          <AddButton product={product} />
          <a
            href={waLink(`Namaste AJ Traders, mujhe ${product.name} ka rate aur availability bataiye.`)}
            target="_blank" rel="noopener noreferrer"
            className={`col-span-2 inline-flex items-center justify-center gap-2 text-center font-bold text-white py-3.5 rounded-xl ${focusRing}`}
            style={{ background: product.accent }}
          >
            <Icon name="chat" /> {t("prod.rate")}
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Products() {
  const { t } = useLang();
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [view, setView] = useState(null);

  const q = search.trim().toLowerCase();
  let filtered = products.filter(
    (p) => matchCat(p, cat) && (q === "" || p.name.toLowerCase().includes(q) || (p.series || "").toLowerCase().includes(q))
  );
  if (sort === "az") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="bg-zinc-950 min-h-screen text-white">
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl sm:text-6xl font-bold leading-[1.05] max-w-3xl">{t("prod.title")}</h2>
          <p className="mt-4 text-zinc-400 text-lg max-w-xl">{t("prod.sub", { n: products.length })}</p>
        </div>
      </section>

      <div className="sticky top-16 z-30 bg-zinc-950/95 backdrop-blur border-y border-zinc-800 px-5 py-3">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto aj-hide-scroll -mx-1 px-1">
            {CATEGORIES.map(([value, key]) => {
              const n = products.filter((p) => matchCat(p, value)).length;
              return (
                <button
                  key={value}
                  onClick={() => setCat(value)}
                  aria-pressed={cat === value}
                  className={`shrink-0 px-4 py-2.5 rounded-full text-sm font-bold border transition-colors ${focusRing} ${
                    cat === value ? "bg-red-600 border-red-600 text-white" : "border-zinc-700 text-zinc-300 hover:border-zinc-500"
                  }`}
                >
                  {t(key)} <span className="opacity-70 font-medium">{n}</span>
                </button>
              );
            })}
          </div>
          <div className="flex gap-2">
            <input
              type="search" aria-label={t("prod.search")} placeholder={t("prod.searchPh")}
              value={search} onChange={(e) => setSearch(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 focus:border-red-500 rounded-xl px-4 py-3 text-white outline-none w-full lg:w-64"
            />
            <select
              aria-label={t("prod.sort")} value={sort} onChange={(e) => setSort(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-3 text-white outline-none"
            >
              <option value="default">{t("sort.default")}</option>
              <option value="az">{t("sort.az")}</option>
            </select>
          </div>
        </div>
      </div>

      <section className="py-10 px-5">
        <div className="max-w-6xl mx-auto">
          <p className="text-zinc-500 text-sm mb-5" aria-live="polite">{t("prod.found", { n: filtered.length })}</p>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {filtered.map((p) => (<ProductCard key={p.id} product={p} onView={setView} />))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-zinc-400">
              <p className="mb-5">{t("prod.empty")}</p>
              <button onClick={() => { setCat("All"); setSearch(""); }} className={`rounded-full border border-zinc-600 hover:border-amber-300 px-6 py-3 font-semibold ${focusRing}`}>
                {t("prod.reset")}
              </button>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>{view && <QuickView key={view.id} product={view} onClose={() => setView(null)} />}</AnimatePresence>
    </div>
  );
}