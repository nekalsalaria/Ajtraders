import { useState } from "react";
import { SHOP, telLink, waLink } from "../data/shop";

// Dukaan ka time (24 ghante). shop.js ke "hours" se milakar rakhein.
// 0 = Ravivar, 1 = Somvar ... 6 = Shanivar
const OPEN_HOURS = { 0: [10, 16], 1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [9, 19] };

function useOpenNow() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const [from, to] = OPEN_HOURS[now.getDay()];
  const h = now.getHours() + now.getMinutes() / 60;
  return h >= from && h < to;
}

const CARDS = [
  { icon: "📞", title: "Call Karein", line: SHOP.phoneDisplay, label: "Abhi Call Karein", href: telLink, color: "#DC2626" },
  { icon: "💬", title: "WhatsApp", line: "Photo bhejein, rate poochein", label: "WhatsApp Karein", href: waLink(), color: "#16A34A" },
  { icon: "📍", title: "Dukaan Par Aayein", line: `${SHOP.address}, ${SHOP.state}`, label: "Raasta Dekhein", href: SHOP.mapLink, color: "#D97706" },
];

const FIELD =
  "w-full bg-zinc-950 border border-zinc-700 focus:border-yellow-400 rounded-2xl px-4 py-3.5 text-white text-base placeholder-zinc-500 outline-none";

function EnquiryForm() {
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
        <label htmlFor="name" className="block text-zinc-300 text-sm font-semibold mb-1.5">Aapka Naam</label>
        <input id="name" name="name" required value={form.name} onChange={onChange} placeholder="Ramesh Kumar" className={FIELD} />
      </div>
      <div>
        <label htmlFor="phone" className="block text-zinc-300 text-sm font-semibold mb-1.5">Phone Number</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" required value={form.phone} onChange={onChange} placeholder="98765 XXXXX" className={FIELD} />
      </div>
      <div>
        <label htmlFor="message" className="block text-zinc-300 text-sm font-semibold mb-1.5">Aapka Sandesh</label>
        <textarea id="message" name="message" required rows={4} value={form.message} onChange={onChange} placeholder="Kaunsa paint chahiye? Kitne square feet?" className={`${FIELD} resize-none`} />
      </div>
      <button type="submit" className="w-full bg-green-600 hover:bg-green-500 font-black text-lg py-4 rounded-2xl transition-colors">
        💬 WhatsApp par bhejein
      </button>
      <p className="text-zinc-500 text-xs text-center">Button dabane par WhatsApp khulega, sandesh pehle se likha hoga.</p>
    </form>
  );
}

export default function Contact() {
  const isOpen = useOpenNow();

  return (
    <main className="bg-zinc-950 text-white">
      <section className="px-5 pt-16 pb-10 text-center">
        <h2 className="text-4xl sm:text-5xl font-black">
          AJ Traders se <span className="text-yellow-400">Baat Karein</span>
        </h2>
        <p className="mt-3 text-zinc-400 text-lg max-w-xl mx-auto">
          Paint chunna ho, matra jaanni ho ya delivery poochni ho, hum madad ke liye taiyaar hain.
        </p>
        <p
          className={`inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full text-sm font-bold ${
            isOpen ? "bg-green-600/20 text-green-400" : "bg-red-600/20 text-red-400"
          }`}
        >
          <span className={`w-2.5 h-2.5 rounded-full ${isOpen ? "bg-green-400" : "bg-red-400"}`} />
          {isOpen ? "Dukaan abhi khuli hai" : "Dukaan abhi band hai. WhatsApp par sandesh chhod dein"}
        </p>
      </section>

      <section className="px-5 pb-12">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-4">
          {CARDS.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="block bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-6 transition-colors"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4"
                style={{ background: `${c.color}22`, border: `1px solid ${c.color}44` }}
                aria-hidden="true"
              >
                {c.icon}
              </div>
              <h3 className="font-black text-xl mb-1">{c.title}</h3>
              <p className="text-zinc-400 text-sm min-h-10">{c.line}</p>
              <span className="mt-4 inline-block text-sm font-bold rounded-xl px-4 py-2.5" style={{ background: `${c.color}22`, color: c.color }}>
                {c.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="px-5 pb-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-black mb-4">Dukaan Yahan Hai</h3>
            <div className="rounded-2xl overflow-hidden border border-zinc-800 aspect-video bg-zinc-900">
              <iframe
                src={SHOP.mapSrc}
                title="AJ Traders ka map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <div className="font-black text-lg">{SHOP.name}</div>
              <p className="text-zinc-400 text-sm mt-1">{SHOP.address}</p>
              <p className="text-zinc-500 text-sm">{SHOP.state}</p>
              <a href={SHOP.mapLink} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-yellow-400 hover:text-yellow-300 font-semibold underline underline-offset-2">
                Google Maps mein kholein
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-black mb-4">Sandesh Bhejein</h3>
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 px-5 py-12 text-center">
        <h3 className="text-3xl font-black mb-6">Dukaan Kab Khuli Hai</h3>
        <div className="flex flex-col gap-3 max-w-md mx-auto">
          {SHOP.hours.map((h) => (
            <div key={h.day} className="flex justify-between gap-6 bg-zinc-800 border border-zinc-700 rounded-xl px-5 py-3.5 text-left">
              <span className="text-zinc-300">{h.day}</span>
              <span className="font-black">{h.time}</span>
            </div>
          ))}
        </div>
        <p className="text-zinc-500 text-sm mt-5">Tyohaar ke din time alag ho sakta hai, pehle call karke pooch lein.</p>
      </section>
    </main>
  );
}