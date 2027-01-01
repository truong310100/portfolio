import { useTranslation } from "react-i18next";
import ThemeMenu from "./ThemeMenu";
import logo from "../assets/logo-myt.webp";
import { languageUrl, otherLanguage, switchLanguage } from "../i18n/i18n";

const SECTIONS = ["experience", "work", "skills", "education"];
const CONTROL_CLASS =
  "flex h-10 min-w-10 items-center justify-center border border-line px-2 text-sm font-semibold transition-colors hover:border-brand hover:text-accent";

const Header = () => {
  const { t, i18n } = useTranslation();
  const nextLanguage = otherLanguage(i18n.language);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-surface">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-6">
        <a href="#top" className="shrink-0">
          <img src={logo} alt="MYT" width="247" height="120" className="h-9 w-auto" />
        </a>
        <div className="flex items-center gap-2">
          <nav aria-label={t("nav.main")} className="mr-3 hidden gap-1 md:flex">
            {SECTIONS.map((id) => (
              <a key={id} href={`#${id}`} className="px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-accent">
                {t(`nav.${id}`)}
              </a>
            ))}
          </nav>
          <a href={languageUrl(nextLanguage)} hrefLang={nextLanguage} onClick={switchLanguage} className={CONTROL_CLASS} aria-label={t("controls.language")} title={t("controls.language")}>
            {nextLanguage.toUpperCase()}
          </a>
          <ThemeMenu className={CONTROL_CLASS} />
          <a href="#contact" className="button h-10 px-5 text-sm">{t("nav.contact")}</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
