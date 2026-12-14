import { useLang } from "../i18n/LangContext";
import { SectionHead } from "./ui.jsx";
import Calculator from "./Calculator.jsx";
import ShadeHelper from "./ShadeHelper";

export default function Tools() {
  const { t } = useLang();
  return (
    <div className="bg-zinc-950 text-white px-5 py-16 sm:py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <SectionHead title={t("tools.title")} sub={t("tools.sub")} />
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <Calculator />
          <ShadeHelper />
        </div>
      </div>
    </div>
  );
}