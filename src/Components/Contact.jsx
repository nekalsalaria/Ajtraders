import { useEffect, useState } from "react";
import { SHOP, telLink, waLink } from "../data/shop";
import { OPEN_HOURS, DAYS, fmtHour, isOpenNow, istNow } from "../data/hours";
import { useLang } from "../i18n/LangContext";
import { Icon, focusRing } from "./ui";

function useOpenNow() {
  const [open, setOpen] = useState(isOpenNow);
  useEffect(() => {
    const id = setInterval(() => setOpen(isOpenNow()), 60000);
    return () => clearInterval(id);
  }, []);
  return open;
}

const FIELD =
  "w-full bg-zinc-950 border border-zinc-700 focus:border-amber-300 rounded-2xl px-4 py-3.5 text-white text-base placeholder-zinc-500 outline-none";

function EnquiryForm() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const text = `Namaste AJ Traders,\n\nNaam: ${form.name}\nPhone: ${form.phone}\n\nSandesh:\n${form.message}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-zinc-300 text-sm font-semibold mb-1.5">{t("ct.name")}</label>
        <input id="name" name="name" autoComplete="name" required value={form.name} onChange={onChange} placeholder="Ramesh Kumar" className={FIELD} />
      </div>
      <div>
        <label htmlFor="phone" className="block text-zinc-300 text-sm font-semibold mb-1.5">{t("ct.phone")}</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required value={form.phone} onChange={onChange} placeholder="98765 XXXXX" className={FIELD} />
      </div>
      <div>
        <label htmlFor="message" className="block text-zinc-300 text-sm font-semibold mb-1.5">{t("ct.message")}</label>
        <textarea id="message" name="message" required rows={4} value={form.message} onChange={onChange} placeholder={t("ct.msgPh")} className={`${FIELD} resize-none`} />
      </div>
      <button type="submit" className={`w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 font-bold text-lg py-4 rounded-2xl transition-colors ${focusRing}`}>
        <Icon name="chat" /> {t("ct.send")}
      </button>
      <p className="text-zinc-500 text-xs text-center">{t("ct.sendNote")}</p>
    </form>
  );
}

export default function Contact() {
  const { t } = useLang();
  const isOpen = useOpenNow();
  const today = istNow().getDay();

  const CARDS = [
    { icon: "📞", title: t("ct.callTitle"), line: SHOP.phoneDisplay, label: t("nav.callNow"), href: telLink, color: "#DC2626" },
    { icon: "💬", title: "WhatsApp", line: t("ct.waLine"), label: t("ct.waBtn"), href: waLink(), color: "#16A34A" },
    { icon: "📍", title: t("ct.visitTitle"), line: `${SHOP.address}, ${SHOP.state}`, label: t("ct.mapBtn"), href: SHOP.mapLink, color: "#D97706" },
  ];

  return (
    <div className="bg-zinc-950 text-white border-t border-zinc-900">
      <section className="px-5 pt-16 sm:pt-24 pb-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl sm:text-6xl font-bold leading-[1.05] max-w-3xl">{t("ct.title")}</h2>
          <p className="mt-4 text-zinc-400 text-lg max-w-xl">{t("ct.sub")}</p>
          <p className={`inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full text-sm font-bold ${isOpen ? "bg-green-600/20 text-green-400" : "bg-red-600/20 text-red-400"}`}>
            <span className={`w-2.5 h-2.5 rounded-full ${isOpen ? "bg-green-400" : "bg-red-400"}`} />
            {isOpen ? t("ct.open") : t("ct.closed")}
          </p>
        </div>
      </section>

      <section className="px-5 pb-12">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-4">
          {CARDS.map((c) => (
            <a
              key={c.title} href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
              className={`block bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-6 transition-colors ${focusRing}`}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4" style={{ background: `${c.color}22`, border: `1px solid ${c.color}44` }} aria-hidden="true">{c.icon}</div>
              <h3 className="font-display font-bold text-xl mb-1">{c.title}</h3>
              <p className="text-zinc-400 text-sm">{c.line}</p>
              <span className="mt-4 inline-block text-sm font-bold rounded-xl px-4 py-2.5" style={{ background: `${c.color}22`, color: c.color }}>{c.label}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display text-2xl font-bold mb-4">{t("ct.findUs")}</h3>
            <div className="rounded-2xl overflow-hidden border border-zinc-800 aspect-video bg-zinc-900">
              <iframe src={SHOP.mapSrc} title={t("ct.mapTitle")} width="100%" height="100%" style={{ border: 0 }} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="mt-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <div className="font-bold text-lg">{SHOP.name}</div>
              <p className="text-zinc-400 text-sm mt-1">{SHOP.address}</p>
              <p className="text-zinc-500 text-sm">{SHOP.state}</p>
              <a href={SHOP.mapLink} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 mt-3 text-amber-300 hover:text-amber-200 font-semibold underline underline-offset-4 ${focusRing}`}>
                <Icon name="pin" className="w-4 h-4" /> {t("ct.openMap")}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold mb-4">{t("ct.formTitle")}</h3>
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 px-5 py-14">
        <div className="max-w-md mx-auto">
          <h3 className="font-display text-3xl font-bold mb-6 text-center">{t("ct.hoursTitle")}</h3>
          <div className="flex flex-col gap-2.5">
            {[1, 2, 3, 4, 5, 6, 0].map((d) => {
              const [from, to] = OPEN_HOURS[d];
              const isToday = d === today;
              return (
                <div key={d} className={`flex justify-between items-center gap-6 rounded-xl px-5 py-3.5 border ${isToday ? "bg-zinc-800 border-amber-300/60" : "bg-zinc-800/60 border-zinc-700"}`}>
                  <span className="text-zinc-200">
                    {t(`day.${DAYS[d]}`)}
                    {isToday && <span className="ml-2 text-xs font-bold text-amber-300">{t("ct.today")}</span>}
                  </span>
                  <span className="font-bold">{fmtHour(from)} – {fmtHour(to)}</span>
                </div>
              );
            })}
          </div>
          <p className="text-zinc-500 text-sm mt-5 text-center">{t("ct.hoursNote")}</p>
        </div>
      </section>
    </div>
  );
}