import { useEffect, useState } from "react";
import { SHOP, waLink } from "../data/shop";

/* ─────────────────────────────────────────────────────────────
   ASLI customers ki photos: src/customers/ folder mein daalo (jpg/png/webp).
   Wo apne aap neeche gallery mein dikhengi. Folder khaali ho to sirf
   "Aap bhi apna ghar dikhayein" wala card dikhega.

   ASLI reviews: customer ki ijazat se neeche likho, jaise:
   { name: "Ramesh Kumar", place: "Chadwal", text: "Paint bahut achha laga." }
   ───────────────────────────────────────────────────────────── */
const REVIEWS = [];

const imgs = import.meta.glob("../customers/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});
const PHOTOS = Object.values(imgs);

export default function Customer() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <main className="bg-zinc-950 text-white px-5 py-16 sm:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl font-black">
            Hamare <span className="text-yellow-400">Customers</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-lg max-w-xl mx-auto">
            Chadwal aur Kathua ke aas-paas ke ghar jinhe AJ Traders ke paint se rang mila.
          </p>
        </div>

        {PHOTOS.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-12">
            {PHOTOS.map((src, n) => (
              <button
                key={src}
                onClick={() => setOpen(n)}
                aria-label={`Photo ${n + 1} bada karein`}
                className="overflow-hidden rounded-2xl border border-zinc-800"
              >
                <img
                  src={src}
                  alt={`AJ Traders ke paint se rangaa ghar ${n + 1}`}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-500"
                />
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
                  <span className="text-zinc-500"> · {r.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="max-w-xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-7 text-center">
          <div className="text-4xl mb-2" aria-hidden="true">📸</div>
          <h3 className="text-2xl font-black mb-2">Aap bhi apna ghar dikhayein</h3>
          <p className="text-zinc-400 mb-5">
            Humare paint se ghar rangwaya hai? Photo WhatsApp par bhejiye, hum yahan lagayenge. Aur Google par review likhkar dusre logon ki madad kijiye.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={waLink("Namaste AJ Traders, mai apne ghar ki photo bhejna chahta hoon.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 font-bold px-6 py-3.5 rounded-2xl"
            >
              💬 Photo bhejein
            </a>
            <a
              href={SHOP.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-600 hover:border-yellow-400 font-semibold px-6 py-3.5 rounded-2xl"
            >
              ⭐ Google par review dein
            </a>
          </div>
        </div>
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[10000] bg-black/90 flex items-center justify-center p-4"
        >
          <img src={PHOTOS[open]} alt="" className="max-h-full max-w-full rounded-2xl" />
          <button
            onClick={() => setOpen(null)}
            aria-label="Band karein"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-zinc-800 text-xl"
          >
            ✕
          </button>
        </div>
      )}
    </main>
  );
}