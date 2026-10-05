import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";
import { telLink, waLink } from "../data/shop";

const LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Products", id: "products" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[9999] transition-all duration-300 ${
          scrolled
            ? "bg-zinc-950/95 backdrop-blur border-b border-zinc-800 shadow-lg"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between"
        >
          <a href="#home" onClick={(e) => go(e, "home")} className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-800 overflow-hidden flex items-center justify-center">
              <img src={logo} alt="AJ Traders logo" className="w-full h-full object-contain" />
            </span>
            <span className="leading-none">
              <span className="block text-lg font-black text-white">
                AJ <span className="text-red-500">TRADERS</span>
              </span>
              <span className="block text-[10px] text-zinc-400 mt-0.5">Berger Paint Dealer</span>
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {LINKS.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  aria-current={active === id ? "page" : undefined}
                  className={`block px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    active === id
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={telLink}
              className="hidden md:inline-flex bg-red-600 hover:bg-red-700 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors"
            >
              📞 Call Karein
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Menu kholein"
              className="md:hidden w-11 h-11 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xl"
            >
              ☰
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[9998] bg-black/70"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-[9999] w-72 bg-zinc-950 border-l border-zinc-800 flex flex-col"
            >
              <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-800">
                <span className="font-black text-white">Menu</span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Band karein"
                  className="w-10 h-10 rounded-lg bg-zinc-800 text-zinc-300"
                >
                  ✕
                </button>
              </div>
              <div className="flex-1 p-4 flex flex-col gap-1">
                {LINKS.map(({ label, id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(e) => go(e, id)}
                    className={`px-4 py-4 rounded-xl text-base font-semibold ${
                      active === id ? "bg-zinc-800 text-white" : "text-zinc-400"
                    }`}
                  >
                    {label}
                  </a>
                ))}
              </div>
              <div className="p-4 pb-8 flex flex-col gap-3">
                <a href={telLink} className="text-center bg-red-600 text-white font-bold py-3.5 rounded-xl">
                  📞 Call Now
                </a>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center bg-green-600 text-white font-bold py-3.5 rounded-xl"
                >
                  💬 WhatsApp
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}