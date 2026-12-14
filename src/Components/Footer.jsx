import { SHOP, telLink, waLink } from "../data/shop";
import { useLang } from "../i18n/LangContext";
import { Icon, focusRing } from "./ui.jsx";

const LINKS = [
  ["home", "nav.home"], ["about", "nav.about"], ["products", "nav.products"],
  ["tools", "nav.tools"], ["customers", "nav.customers"], ["faq", "nav.faq"], ["contact", "nav.contact"],
];

export default function Footer() {
  const { t } = useLang();
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <footer className="bg-black text-zinc-400 px-5 pt-14 pb-10 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-2xl font-extrabold text-white">AJ <span className="text-red-500">Traders</span></p>
          <p className="mt-3 text-sm leading-relaxed max-w-xs">{t("foot.tag")}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {LINKS.map(([id, key]) => (
              <li key={id}><a href={`#${id}`} onClick={(e) => go(e, id)} className={`hover:text-white ${focusRing}`}>{t(key)}</a></li>
            ))}
          </ul>
        </nav>
        <div className="text-sm space-y-3">
          <p>{SHOP.address}, {SHOP.state}</p>
          <div className="flex flex-wrap gap-3">
            <a href={telLink} className={`inline-flex items-center gap-2 rounded-full bg-red-600 text-white font-bold px-4 py-2.5 ${focusRing}`}><Icon name="phone" className="w-4 h-4" /> {SHOP.phoneDisplay}</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-full bg-green-600 text-white font-bold px-4 py-2.5 ${focusRing}`}><Icon name="chat" className="w-4 h-4" /> WhatsApp</a>
          </div>
        </div>
      </div>
      <p className="max-w-6xl mx-auto mt-10 pt-6 border-t border-zinc-900 text-xs text-zinc-600">
        {t("foot.rights", { y: new Date().getFullYear() })} {t("foot.dealer")}
      </p>
    </footer>
  );
}