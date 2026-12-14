import { useState } from "react";
import { waLink } from "../data/shop";
import { useLang } from "../i18n/LangContext";
import { Icon, focusRing } from "./ui";

// Approx. coverage in sq ft per litre, per coat. Real coverage is printed on the tin.
const COVERAGE = { emulsion: 110, exterior: 90, primer: 120, enamel: 130 };
const DOOR = 20; // sq ft deducted per door
const WINDOW = 15; // sq ft deducted per window
const WASTE = 1.1; // 10% extra
const PACKS = [20, 10, 4, 1];

const FIELD =
  "w-full bg-zinc-950 border border-zinc-700 focus:border-amber-300 rounded-xl px-4 py-3 text-white text-base outline-none";

const num = (x) => Math.max(0, parseFloat(x) || 0);

function Num({ id, label, value, onChange }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-zinc-300 font-semibold mb-1.5">{label}</label>
      <input id={id} type="number" inputMode="decimal" min="0" value={value} onChange={(e) => onChange(e.target.value)} className={FIELD} />
    </div>
  );
}

export default function Calculator() {
  const { t } = useLang();
  const [v, setV] = useState({ l: "12", w: "10", h: "10", doors: "2", windows: "2", coats: "2", type: "emulsion", ceiling: false });
  const set = (k) => (val) => setV((p) => ({ ...p, [k]: val }));

  const l = num(v.l), w = num(v.w), h = num(v.h);
  const walls = 2 * (l + w) * h + (v.ceiling ? l * w : 0);
  const area = Math.max(0, walls - num(v.doors) * DOOR - num(v.windows) * WINDOW);
  const coats = Math.max(1, num(v.coats));
  const litres = area > 0 ? Math.max(1, Math.ceil((area * coats * WASTE) / COVERAGE[v.type])) : 0;

  let rem = litres;
  const tins = PACKS.map((size) => {
    const n = Math.floor(rem / size);
    rem -= n * size;
    return [size, n];
  }).filter(([, n]) => n > 0);

  const msg = `Namaste AJ Traders, mere kamre ka size ${l} x ${w} x ${h} ft hai (${t(`type.${v.type}`)}, ${coats} coat). Calculator ke hisaab se lagbhag ${litres} litre paint chahiye. Rate bataiye.`;

  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8">
      <h3 className="font-display text-2xl sm:text-3xl font-bold">{t("calc.title")}</h3>
      <p className="mt-2 text-zinc-400">{t("calc.sub")}</p>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <Num id="c-l" label={t("calc.length")} value={v.l} onChange={set("l")} />
        <Num id="c-w" label={t("calc.width")} value={v.w} onChange={set("w")} />
        <Num id="c-h" label={t("calc.height")} value={v.h} onChange={set("h")} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3">
        <Num id="c-d" label={t("calc.doors")} value={v.doors} onChange={set("doors")} />
        <Num id="c-wi" label={t("calc.windows")} value={v.windows} onChange={set("windows")} />
        <div>
          <label htmlFor="c-co" className="block text-sm text-zinc-300 font-semibold mb-1.5">{t("calc.coats")}</label>
          <select id="c-co" value={v.coats} onChange={(e) => set("coats")(e.target.value)} className={FIELD}>
            <option value="1">1</option><option value="2">2</option><option value="3">3</option>
          </select>
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="c-t" className="block text-sm text-zinc-300 font-semibold mb-1.5">{t("calc.type")}</label>
        <select id="c-t" value={v.type} onChange={(e) => set("type")(e.target.value)} className={FIELD}>
          {Object.keys(COVERAGE).map((k) => (<option key={k} value={k}>{t(`type.${k}`)}</option>))}
        </select>
      </div>

      <label className="mt-4 flex items-center gap-3 text-zinc-300 cursor-pointer">
        <input type="checkbox" checked={v.ceiling} onChange={(e) => set("ceiling")(e.target.checked)} className="w-5 h-5 accent-amber-300" />
        {t("calc.ceiling")}
      </label>

      <div className="mt-6 rounded-2xl bg-zinc-950 border border-zinc-800 p-5" aria-live="polite">
        {litres > 0 ? (
          <>
            <p className="text-zinc-400 text-sm">{t("calc.result")}</p>
            <p className="font-display text-5xl font-extrabold text-amber-300 mt-1">
              {litres} <span className="text-2xl font-bold text-zinc-300">{t("calc.litres")}</span>
            </p>
            <p className="mt-3 text-sm text-zinc-400">{t("calc.area", { n: Math.round(area) })}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {tins.map(([size, n]) => (
                <span key={size} className="rounded-full bg-zinc-800 border border-zinc-700 px-3 py-1.5 text-sm font-semibold">{n} × {size} L</span>
              ))}
            </div>
          </>
        ) : (
          <p className="text-zinc-400">{t("calc.empty")}</p>
        )}
      </div>
      <p className="mt-3 text-xs text-zinc-500 leading-relaxed">{t("calc.note")}</p>

      {litres > 0 && (
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className={`mt-5 inline-flex w-full items-center justify-center gap-2 bg-green-600 hover:bg-green-500 font-bold py-3.5 rounded-xl ${focusRing}`}>
          <Icon name="chat" /> {t("calc.ask")}
        </a>
      )}
    </div>
  );
}