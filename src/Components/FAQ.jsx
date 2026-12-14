import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../i18n/LangContext";
import { SectionHead, Icon, focusRing } from "./ui.jsx";

const COUNT = 8;

export default function FAQ() {
  const { t } = useLang();
  const [open, setOpen] = useState(1);

  return (
    <div className="bg-zinc-950 text-white px-5 py-16 sm:py-24 border-t border-zinc-900">
      <div className="max-w-3xl mx-auto">
        <SectionHead title={t("faq.title")} sub={t("faq.sub")} />
        <div className="divide-y divide-zinc-800 border-y border-zinc-800">
          {Array.from({ length: COUNT }, (_, i) => i + 1).map((n) => {
            const isOpen = open === n;
            return (
              <div key={n}>
                <h3>
                  <button
                    id={`faq-q-${n}`} aria-expanded={isOpen} aria-controls={`faq-a-${n}`}
                    onClick={() => setOpen(isOpen ? null : n)}
                    className={`w-full flex items-center justify-between gap-4 py-5 text-left font-semibold text-lg ${focusRing}`}
                  >
                    {t(`faq.${n}q`)}
                    <Icon name="chevron" className={`w-5 h-5 shrink-0 text-amber-300 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${n}`} role="region" aria-labelledby={`faq-q-${n}`}
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }} className="overflow-hidden"
                    >
                      <p className="pb-6 text-zinc-400 leading-relaxed">{t(`faq.${n}a`)}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}