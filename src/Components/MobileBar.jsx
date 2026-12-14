import { telLink, waLink } from "../data/shop";
import { useLang } from "../i18n/LangContext";
import { Icon } from "./ui.jsx";

export default function MobileBar() {
  const { t } = useLang();
  return (
    <div
      className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-zinc-950/95 backdrop-blur border-t border-zinc-800 p-3 flex gap-3"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a href={telLink} className="flex-1 inline-flex items-center justify-center gap-2 bg-red-600 active:bg-red-500 font-bold py-3 rounded-full">
        <Icon name="phone" /> {t("mobile.call")}
      </a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 active:bg-green-500 font-bold py-3 rounded-full">
        <Icon name="chat" /> WhatsApp
      </a>
    </div>
  );
}