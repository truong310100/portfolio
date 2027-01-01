import React from "react";
import { useTranslation } from "react-i18next";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../contexts/ThemeContext";
import { toggleLanguage } from "../i18n/i18n";

const SECTIONS = ["work", "skills", "education", "contact"];
const CONTROL_CLASS =
  "flex h-10 min-w-10 items-center justify-center rounded-md px-2 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white";

const Header = () => {
  const { t, i18n } = useTranslation();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#12161f] text-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 md:h-16 md:px-8">
        <a href="#top" className="text-lg font-extrabold tracking-tight">
          Lam Trường
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label={t("nav.main")} className="mr-3 hidden gap-1 md:flex">
            {SECTIONS.map((id) => (
              <a key={id} href={`#${id}`} className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                {t(`nav.${id}`)}
              </a>
            ))}
          </nav>
          <button type="button" onClick={toggleLanguage} className={CONTROL_CLASS} aria-label={t("controls.language")} title={t("controls.language")}>
            {i18n.language === "vi" ? "EN" : "VI"}
          </button>
          <button type="button" onClick={toggleTheme} className={CONTROL_CLASS} aria-label={t(isDark ? "controls.toLight" : "controls.toDark")} title={t(isDark ? "controls.toLight" : "controls.toDark")}>
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
