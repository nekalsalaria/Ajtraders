import { useState } from "react";
import { waLink } from "../data/shop";
import { useLang } from "../i18n/LangContext";
import { Icon, focusRing } from "./ui";

// Colour inspirations (not official Berger shade codes: the shop confirms the closest match).
const PALETTES = {
  living: [["Warm Ivory", "#EFE6D4"], ["Soft Sand", "#DCC9A3"], ["Terracotta", "#C9754F"], ["Sage", "#A9BFA0"], ["Slate Blue", "#7C93AD"], ["Charcoal", "#4A4E55"]],
  bedroom: [["Lavender Mist", "#CFC3E6"], ["Powder Blue", "#BFD7EA"], ["Blush", "#F0C7CF"], ["Pale Mint", "#CFE6D8"], ["Dove Grey", "#C9CBD0"], ["Cream", "#F5EEDC"]],
  kids: [["Sunshine", "#F7D154"], ["Sky", "#7FC4F0"], ["Bubblegum", "#F59BBF"], ["Lime", "#B7DC6B"], ["Peach", "#F8B98F"], ["Aqua", "#6FD3CC"]],
  kitchen: [["Butter", "#F6E7A8"], ["Mint", "#BFE3CD"], ["Soft White", "#F4F1EA"], ["Coral", "#F08F7A"], ["Aqua Green", "#8FCFC0"], ["Light Grey", "#D5D8DB"]],
  exterior: [["Warm White", "#F3EEE3"], ["Terracotta", "#B9644B"], ["Sandstone", "#CDB48C"], ["Olive", "#8D9A6B"], ["Sky Blue", "#9CC3E0"], ["Brick Red", "#A4443C"]],
};

function Preview({ color, exterior }) {
  return (
    <svg viewBox="0 0 320 200" className="w-full rounded-2xl border border-zinc-800" role="img" aria-label="Preview">
      <defs>
        <linearGradient id="shade-light" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset="1" stopColor="#000" stopOpacity=".14" />
        </linearGradient>
      </defs>
      {exterior ? (
        <>
          <rect width="320" height="200" fill="#1c2733" />
          <rect y="160" width="320" height="40" fill="#2f3b2a" />
          <rect x="70" y="70" width="180" height="95" fill={color} />
          <rect x="70" y="70" width="180" height="95" fill="url(#shade-light)" />
          <polygon points="55,72 160,22 265,72" fill="#3a2f2b" />
          <rect x="145" y="108" width="30" height="57" fill="#4b3a2e" />
          <rect x="90" y="95" width="34" height="30" fill="#bcd6e8" />
          <rect x="196" y="95" width="34" height="30" fill="#bcd6e8" />
        </>
      ) : (
        <>
          <rect width="320" height="200" fill={color} />
          <rect width="320" height="200" fill="url(#shade-light)" />
          <polygon points="0,150 320,150 320,200 0,200" fill="#3b342d" />
          <rect x="30" y="148" width="260" height="6" fill="#fff" opacity=".35" />
          <rect x="205" y="35" width="80" height="68" rx="3" fill="#cfe5f3" stroke="#f5f5f4" strokeWidth="5" />
          <path d="M245 35v68M205 69h80" stroke="#f5f5f4" strokeWidth="3" />
          <rect x="35" y="104" width="130" height="48" rx="10" fill="#2a2f3a" />
          <rect x="35" y="88" width="130" height="30" rx="10" fill="#363c49" />
          <rect x="48" y="40" width="64" height="40" rx="2" fill="#f5f5f4" opacity=".9" />
          <rect x="53" y="45" width="54" height="30" fill="#8f9bab" opacity=".7" />
        </>
      )}
    </svg>
  );
}

export default function ShadeHelper() {
  const { t } = useLang();
  const [room, setRoom] = useState("living");
  const [pick, setPick] = useState(PALETTES.living[0]);
  const [custom, setCustom] = useState("#C9754F");
  const [useCustom, setUseCustom] = useState(false);

  const choose = (r) => { setRoom(r); setPick(PALETTES[r][0]); setUseCustom(false); };
  const color = useCustom ? custom : pick[1];
  const name = useCustom ? t("shade.custom") : pick[0];
  const msg = `Namaste AJ Traders, mujhe ${t(`room.${room}`)} ke liye "${name}" (${color}) jaisa shade chahiye. Closest Berger shade kaunsa milega?`;

  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8">
      <h3 className="font-display text-2xl sm:text-3xl font-bold">{t("shade.title")}</h3>
      <p className="mt-2 text-zinc-400">{t("shade.sub")}</p>

      <div className="mt-6 flex gap-2 overflow-x-auto aj-hide-scroll" role="tablist" aria-label={t("shade.title")}>
        {Object.keys(PALETTES).map((r) => (
          <button
            key={r} role="tab" aria-selected={room === r} onClick={() => choose(r)}
            className={`shrink-0 px-4 py-2.5 rounded-full text-sm font-bold border transition-colors ${focusRing} ${
              room === r ? "bg-amber-300 border-amber-300 text-zinc-950" : "border-zinc-700 text-zinc-300 hover:border-zinc-500"
            }`}
          >
            {t(`room.${r}`)}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <Preview color={color} exterior={room === "exterior"} />
        <p className="mt-3 flex items-center gap-2 text-sm text-zinc-300">
          <span className="w-4 h-4 rounded-full border border-white/30" style={{ background: color }} aria-hidden="true" />
          <span className="font-semibold">{name}</span>
          <span className="text-zinc-500">{color.toUpperCase()}</span>
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-end gap-3">
        {PALETTES[room].map(([n, hex]) => (
          <button
            key={hex} type="button" aria-pressed={!useCustom && pick[1] === hex} aria-label={n} title={n}
            onClick={() => { setPick([n, hex]); setUseCustom(false); }}
            className={`aj-chip w-11 h-20 rounded-t-lg rounded-b-sm border border-white/20 ${focusRing}`}
            style={{ background: hex }}
          />
        ))}
        <label className="ml-auto flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
          {t("shade.pick")}
          <input
            type="color" value={custom}
            onChange={(e) => { setCustom(e.target.value); setUseCustom(true); }}
            className="w-11 h-11 rounded-lg bg-transparent border border-zinc-700 cursor-pointer"
          />
        </label>
      </div>

      <p className="mt-4 text-xs text-zinc-500 leading-relaxed">{t("shade.note")}</p>
      <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className={`mt-5 inline-flex w-full items-center justify-center gap-2 bg-green-600 hover:bg-green-500 font-bold py-3.5 rounded-xl ${focusRing}`}>
        <Icon name="chat" /> {t("shade.ask")}
      </a>
    </div>
  );
}