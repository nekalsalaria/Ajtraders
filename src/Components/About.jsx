import { products } from "../data/products";
import { telLink, waLink } from "../data/shop";
import { useLang } from "../i18n/LangContext";
import { Icon, focusRing } from "./ui";

const RANG = ["#5BA4E6", "#8BC49A", "#F28DB2", "#F28C38", "#F2C94C", "#F2EBDD", "#D64545", "#A98BDB"];
const SELL = ["🏠", "🏗️", "🪣", "🧱", "🪵", "💧", "🖌️"];
const PROMISE = ["✅", "🤝", "₹", "🚚"];

export default function About() {
  const { t } = useLang();
  return (
    <div className="bg-zinc-950 text-white">
      <div className="flex h-2" aria-hidden="true">
        {RANG.map((c) => (<span key={c} className="flex-1" style={{ background: c }} />))}
      </div>

      <section className="px-5 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl sm:text-6xl font-bold leading-[1.05]">{t("about.title")}</h2>
            <p className="mt-6 text-zinc-300 text-lg leading-relaxed">{t("about.p1")}</p>
            <p className="mt-4 text-zinc-400 leading-relaxed">{t("about.p2")}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href={telLink} className={`inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 font-bold text-lg px-7 py-4 rounded-full ${focusRing}`}>
                <Icon name="phone" /> {t("nav.call")}
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 font-bold text-lg px-7 py-4 rounded-full ${focusRing}`}>
                <Icon name="chat" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8">
            <div className="font-display text-amber-300 text-6xl font-extrabold">{products.length}</div>
            <div className="text-zinc-400 mb-6">{t("about.stat")}</div>
            <h3 className="text-sm text-zinc-300 font-semibold mb-3">{t("about.sells")}</h3>
            <ul className="grid grid-cols-2 gap-3">
              {SELL.map((icon, i) => (
                <li key={i} className="flex items-center gap-2 bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-3 text-sm font-semibold">
                  <span aria-hidden="true">{icon}</span>
                  {t(`sell.${i + 1}`)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-red-700 px-5 py-14">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-4xl mb-2" aria-hidden="true">🎖️</div>
          <h3 className="font-display text-2xl sm:text-4xl font-bold mb-3">{t("about.dealer")}</h3>
          <p className="text-red-100 leading-relaxed">{t("about.dealerP")}</p>
        </div>
      </section>

      <section className="px-5 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-display text-3xl sm:text-5xl font-bold mb-10">{t("promise.title")}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROMISE.map((icon, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <div className="text-3xl mb-3" aria-hidden="true">{icon}</div>
                <h4 className="font-bold text-lg mb-1">{t(`promise.${i + 1}t`)}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">{t(`promise.${i + 1}d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}