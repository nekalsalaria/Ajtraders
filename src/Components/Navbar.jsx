import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";
import { telLink, waLink } from "../data/shop";
import { useLang } from "../i18n/LangContext";
import { useEnquiry } from "../context/EnquiryContext";
import { Icon, focusRing } from "./ui";

const LINKS = [
  ["home", "nav.home"],
  ["about", "nav.about"],
  ["products", "nav.products"],
  ["tools", "nav.tools"],
  ["customers", "nav.customers"],
  ["contact", "nav.contact"],
];

export default function Navbar() {
  const { t, toggle } = useLang();
  const { count, openList } = useEnquiry();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const ListBtn = ({ className = "" }) => (
    <button
      onClick={() => { setOpen(false); openList(); }}
      aria-label={t("nav.list")}
      className={`relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-zinc-800/80 border border-zinc-700 text-white ${focusRing} ${className}`}
    >
      <Icon name="list" />
      {count > 0 && (
        <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-amber-300 text-zinc-950 text-xs font-bold flex items-center justify-center">{count}</span>
      )}
    </button>
  );

  const LangBtn = ({ className = "" }) => (
    <button onClick={toggle} className={`h-11 px-3.5 rounded-xl bg-zinc-800/80 border border-zinc-700 text-sm font-bold text-white ${focusRing} ${className}`}>
      {t("lang.switch")}
    </button>
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[9999] transition-all duration-300 ${
          scrolled ? "bg-zinc-950/95 backdrop-blur border-b border-zinc-800 shadow-lg" : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav aria-label="Main" className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-3">
          <a href="#home" onClick={(e) => go(e, "home")} className={`flex items-center gap-3 rounded-xl ${focusRing}`}>
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-800 overflow-hidden flex items-center justify-center">
              <img src={logo} alt="AJ Traders logo" className="w-full h-full object-contain" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg font-extrabold text-white">
                AJ <span className="text-red-500">Traders</span>
              </span>
              <span className="block text-[11px] text-zinc-400 mt-0.5">{t("nav.brandSub")}</span>
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {LINKS.map(([id, key]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  aria-current={active === id ? "page" : undefined}
                  className={`block px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${focusRing} ${
                    active === id ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LangBtn className="hidden sm:inline-flex items-center" />
            <ListBtn />
            <a href={telLink} className={`hidden lg:inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-sm font-bold px-4 h-11 rounded-xl transition-colors ${focusRing}`}>
              <Icon name="phone" className="w-4 h-4" /> {t("nav.call")}
            </a>
            <button onClick={() => setOpen(true)} aria-label={t("nav.menu")} className={`lg:hidden w-11 h-11 rounded-xl bg-zinc-800 border border-zinc-700 text-white flex items-center justify-center ${focusRing}`}>
              <Icon name="menu" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[9998] bg-black/70" />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-[9999] w-72 bg-zinc-950 border-l border-zinc-800 flex flex-col"
            >
              <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-800">
                <span className="font-display font-bold text-white">{t("nav.menuTitle")}</span>
                <button onClick={() => setOpen(false)} aria-label={t("nav.close")} className={`w-10 h-10 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center ${focusRing}`}>
                  <Icon name="close" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-1">
                {LINKS.map(([id, key]) => (
                  <a
                    key={id} href={`#${id}`} onClick={(e) => go(e, id)}
                    className={`px-4 py-3.5 rounded-xl text-base font-semibold ${active === id ? "bg-zinc-800 text-white" : "text-zinc-400"}`}
                  >
                    {t(key)}
                  </a>
                ))}
                <LangBtn className="mt-3 self-start" />
              </div>
              <div className="p-4 pb-8 flex flex-col gap-3">
                <a href={telLink} className="text-center bg-red-600 text-white font-bold py-3.5 rounded-xl">{t("nav.callNow")}</a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="text-center bg-green-600 text-white font-bold py-3.5 rounded-xl">WhatsApp</a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}