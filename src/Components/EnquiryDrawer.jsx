import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { waLink } from "../data/shop";
import { useLang } from "../i18n/LangContext";
import { useEnquiry } from "../context/EnquiryContext";
import { Icon, focusRing } from "./ui";

export default function EnquiryDrawer() {
  const { t } = useLang();
  const { items, count, setQty, remove, clear, isOpen, openList, closeList } = useEnquiry();
  const [name, setName] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && closeList();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, closeList]);

  const send = () => {
    const lines = items.map((i, n) => `${n + 1}. ${i.name} x ${i.qty}`).join("\n");
    const who = name.trim() ? `\n\nNaam: ${name.trim()}` : "";
    const text = `Namaste AJ Traders,\n\nMujhe in paints ka rate aur availability chahiye:\n\n${lines}${who}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {count > 0 && !isOpen && (
        <button
          onClick={openList}
          className={`fixed right-4 bottom-24 sm:bottom-6 z-[9990] inline-flex items-center gap-2 rounded-full bg-amber-300 text-zinc-950 font-bold pl-4 pr-5 py-3 shadow-xl shadow-black/50 active:scale-95 transition ${focusRing}`}
        >
          <Icon name="list" />
          {t("list.open")}
          <span className="ml-1 min-w-6 h-6 px-1.5 rounded-full bg-zinc-950 text-amber-300 text-sm flex items-center justify-center">{count}</span>
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeList}
              className="fixed inset-0 z-[10000] bg-black/70"
            />
            <motion.aside
              role="dialog" aria-modal="true" aria-label={t("list.title")}
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 bottom-0 z-[10001] w-full max-w-md bg-zinc-950 border-l border-zinc-800 flex flex-col"
            >
              <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-800 shrink-0">
                <h2 className="font-display text-xl font-bold">{t("list.title")}</h2>
                <button onClick={closeList} aria-label={t("nav.close")} className={`w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center ${focusRing}`}>
                  <Icon name="close" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                {items.length === 0 ? (
                  <p className="text-zinc-400 mt-10 text-center leading-relaxed">{t("list.empty")}</p>
                ) : (
                  <ul className="space-y-3">
                    {items.map((i) => (
                      <li key={i.id} className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-3">
                        <span className="flex-1 font-semibold leading-tight">{i.name}</span>
                        <div className="flex items-center gap-1">
                          <button onClick={() => setQty(i.id, i.qty - 1)} aria-label="-" className={`w-9 h-9 rounded-lg bg-zinc-800 flex items-center justify-center ${focusRing}`}><Icon name="minus" className="w-4 h-4" /></button>
                          <span className="w-8 text-center font-bold">{i.qty}</span>
                          <button onClick={() => setQty(i.id, i.qty + 1)} aria-label="+" className={`w-9 h-9 rounded-lg bg-zinc-800 flex items-center justify-center ${focusRing}`}><Icon name="plus" className="w-4 h-4" /></button>
                        </div>
                        <button onClick={() => remove(i.id)} aria-label={t("list.remove")} className={`w-9 h-9 rounded-lg text-zinc-500 hover:text-red-400 flex items-center justify-center ${focusRing}`}><Icon name="trash" className="w-4 h-4" /></button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div className="p-5 border-t border-zinc-800 space-y-3 shrink-0" style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}>
                  <label htmlFor="list-name" className="block text-sm text-zinc-300 font-semibold">{t("list.name")}</label>
                  <input
                    id="list-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ramesh Kumar"
                    className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-300 rounded-xl px-4 py-3 outline-none placeholder-zinc-500"
                  />
                  <button onClick={send} className={`w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 font-bold text-lg py-4 rounded-2xl transition-colors ${focusRing}`}>
                    <Icon name="chat" /> {t("list.send")}
                  </button>
                  <button onClick={clear} className="w-full text-sm text-zinc-500 hover:text-zinc-300 py-1">{t("list.clear")}</button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}