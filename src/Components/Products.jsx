import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "../data/products";
import { waLink } from "../data/shop";

const CATEGORIES = [
  { value: "All", label: "Sabhi" },
  { value: "Interior", label: "Andar ke liye (Interior)" },
  { value: "Exterior", label: "Bahar ke liye (Exterior)" },
  { value: "Other", label: "Primer, Putty, Enamel" },
];

function ProductCard({ product }) {
  const [open, setOpen] = useState(false);
  const rows = [
    ["Warranty", product.warranty],
    ["Finish", product.finish],
    ["Coverage", product.coverage],
  ].filter(([, v]) => v && v !== "—");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      className="rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden flex flex-col"
    >
      <div className="h-1.5" style={{ background: product.accent }} />
      <div className="aspect-square bg-white">
        <img
          src={product.image}
          alt={`${product.name} Berger paint`}
          loading="lazy"
          className="w-full h-full object-contain p-3"
        />
      </div>

      <div className="p-4 flex flex-col gap-3 grow">
        <div className="text-center">
          <h3 className="text-white font-bold text-lg leading-tight">{product.name}</h3>
          <p className="text-zinc-500 text-sm mt-1">
            {product.category === "Interior" ? "Andar ke liye" : product.category === "Both" ? "Andar aur bahar dono" : product.category === "Other" ? "Primer / Putty / Enamel" : "Bahar ke liye"}
            {product.warranty && product.warranty !== "—" ? ` · ${product.warranty} warranty` : ""}
          </p>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="text-sm font-semibold text-zinc-300 border border-zinc-700 rounded-xl py-3 hover:border-zinc-500"
        >
          {open ? "Details band karein ▲" : "Poori jaankari dekhein ▼"}
        </button>

        {open && (
          <div className="text-sm text-zinc-300 space-y-3">
            <p className="leading-relaxed text-zinc-400">{product.description}</p>
            <ul className="space-y-1">
              {product.usp.map((u) => (
                <li key={u} className="flex gap-2">
                  <span style={{ color: product.accent }}>✔</span>
                  {u}
                </li>
              ))}
            </ul>
            {rows.length > 0 && (
              <dl className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800">
                {rows.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-zinc-500 text-xs">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}

        <a
          href={waLink(`Namaste AJ Traders, mujhe ${product.name} ka rate aur availability bataiye.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto block text-center font-bold text-white py-3.5 rounded-xl"
          style={{ background: product.accent }}
        >
          💬 Rate poochein
        </a>
      </div>
    </motion.article>
  );
}

export default function Products() {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");

  const q = search.trim().toLowerCase();
  const filtered = products.filter(
    (p) =>
      (cat === "All" || p.category === cat || p.category === "Both") &&
      (q === "" || p.name.toLowerCase().includes(q) || p.series.toLowerCase().includes(q))
  );

  return (
    <main className="bg-zinc-950 min-h-screen text-white">
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl sm:text-5xl font-black mb-3">
          Berger Paints <span className="text-red-500">ki Poori Range</span>
        </h2>
        <p className="text-zinc-400 text-lg max-w-xl mx-auto">
          {products.length} products — andar aur bahar dono ke liye. Kisi par bhi tap karke poori jaankari dekhein.
        </p>
      </section>

      {/* top-16 = navbar ki unchai, taaki filter navbar ke peeche na chhupe */}
      <div className="sticky top-16 z-30 bg-zinc-950/95 backdrop-blur border-y border-zinc-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.value}
                onClick={() => setCat(c.value)}
                aria-pressed={cat === c.value}
                className={`px-4 py-2.5 rounded-full text-sm font-bold border transition-colors ${
                  cat === c.value
                    ? "bg-red-600 border-red-600 text-white"
                    : "border-zinc-700 text-zinc-300 hover:border-zinc-500"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <input
            type="search"
            aria-label="Paint khojein"
            placeholder="Paint ka naam likhein..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 focus:border-red-500 rounded-xl px-4 py-3 text-white outline-none w-full md:w-64"
          />
        </div>
      </div>

      <section className="py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-zinc-500 text-sm mb-5">{filtered.length} product mile</p>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-zinc-500">
              <div className="text-5xl mb-3">🔍</div>
              <p>Koi paint nahi mila. Doosra naam try karein ya "Sabhi" chunein.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}