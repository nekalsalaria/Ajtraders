import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { D } from "./translations";

const Ctx = createContext(null);
const KEY = "aj-lang";

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem(KEY) === "en" ? "en" : "hi"; } catch { return "hi"; }
  });

  useEffect(() => {
    try { localStorage.setItem(KEY, lang); } catch {}
    document.documentElement.lang = lang === "hi" ? "hi-Latn" : "en-IN";
  }, [lang]);

  const t = useCallback(
    (key, vars) => {
      const entry = D[key];
      if (!entry) return key;
      let s = entry[lang === "hi" ? 0 : 1];
      if (vars) for (const k in vars) s = s.split(`{${k}}`).join(vars[k]);
      return s;
    },
    [lang]
  );

  const value = useMemo(
    () => ({ lang, t, toggle: () => setLang((l) => (l === "hi" ? "en" : "hi")) }),
    [lang, t]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);