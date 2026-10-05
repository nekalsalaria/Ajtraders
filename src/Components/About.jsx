import { products } from "../data/products";
import { telLink, waLink } from "../data/shop";

const RANG = ["#5BA4E6", "#8BC49A", "#F28DB2", "#F28C38", "#F2C94C", "#F2EBDD", "#D64545", "#A98BDB"];

const SELL = [
  ["🏠", "Interior Paints"],
  ["🏗️", "Exterior Paints"],
  ["🪣", "Primers"],
  ["🧱", "Wall Putty"],
  ["🪵", "Wood Finishes"],
  ["💧", "Waterproofing"],
  ["🖌️", "Painting Accessories"],
];

const PROMISE = [
  ["✅", "100% Asli Products", "Authorised dealer hone ke naate har dabba asli Berger ka milta hai."],
  ["🤝", "Sahi Salah", "Kaunsa paint kis deewar ke liye theek hai, hum imaandaari se batate hain."],
  ["₹", "Sahi Daam", "Seedha dealer se, beech ka koi mark-up nahi."],
  ["🚚", "Samay par Delivery", "Delivery ka alag se koi extra charge nahi."],
];

export default function About() {
  return (
    <main className="bg-zinc-950 text-white">
      {/* rang patti */}
      <div className="flex h-2" aria-hidden="true">
        {RANG.map((c) => (
          <span key={c} className="flex-1" style={{ background: c }} />
        ))}
      </div>

      <section className="px-5 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-black leading-tight">
              Chadwal ki apni <span className="text-yellow-400">paint dukaan</span>
            </h2>
            <p className="mt-5 text-zinc-300 text-lg leading-relaxed">
              AJ Traders Chandwan, Chadwal (Kathua, J&amp;K) ka authorised Berger Paints dealer hai. Ghar, dukaan ya poori building, har kaam ke liye hum sahi paint chunne mein aapki madad karte hain.
            </p>
            <p className="mt-4 text-zinc-400 leading-relaxed">
              Paint bechne ke saath hum batate bhi hain ki kaunsa paint kis deewar par lagega, kitna lagega aur kaunsi finish theek rahegi.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a href={telLink} className="bg-red-600 hover:bg-red-500 font-bold text-lg px-7 py-4 rounded-2xl text-center">
                📞 Call Karein
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-500 font-bold text-lg px-7 py-4 rounded-2xl text-center"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8">
            <div className="text-yellow-400 text-5xl font-black">{products.length}</div>
            <div className="text-zinc-400 mb-5">Berger products dukaan mein dekhne ke liye</div>
            <div className="text-sm text-zinc-500 mb-3">Hamare yahan milta hai</div>
            <ul className="grid grid-cols-2 gap-3">
              {SELL.map(([icon, label]) => (
                <li key={label} className="flex items-center gap-2 bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-3 text-sm font-semibold">
                  <span aria-hidden="true">{icon}</span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-red-700 px-5 py-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-4xl mb-2" aria-hidden="true">🎖️</div>
          <h3 className="text-2xl sm:text-3xl font-black mb-2">Authorised Berger Paints Dealer</h3>
          <p className="text-red-100 leading-relaxed">
            Berger Paints ko log 100 saal se bharose ke saath use kar rahe hain. Manufacturer warranty aur asli maal ki guarantee hamare yahan se milti hai.
          </p>
        </div>
      </section>

      <section className="px-5 py-16">
        <h3 className="text-3xl font-black text-center mb-10">Hamara Vaada</h3>
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROMISE.map(([icon, t, d]) => (
            <div key={t} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <div className="text-3xl mb-3" aria-hidden="true">{icon}</div>
              <h4 className="font-bold text-lg mb-1">{t}</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}