import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiCheck, FiMonitor, FiMoon, FiSun } from "react-icons/fi";
import { THEMES, useTheme } from "../contexts/ThemeContext";

const ICONS = { [THEMES.system]: FiMonitor, [THEMES.light]: FiSun, [THEMES.dark]: FiMoon };

/** Đóng bảng chọn khi bấm ra ngoài hoặc nhấn Escape. */
const useDismiss = (ref, isOpen, close) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onPointer = (event) => !ref.current.contains(event.target) && close();
    const onKey = (event) => event.key === "Escape" && close();
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [ref, isOpen, close]);
};

const ThemeOption = ({ value, isActive, onSelect }) => {
  const { t } = useTranslation();
  const Icon = ICONS[value];
  return (
    <li>
      <button
        type="button"
        aria-pressed={isActive}
        onClick={() => onSelect(value)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-brand/10 aria-pressed:text-accent"
      >
        <Icon aria-hidden size={16} /> {t(`themes.${value}`)}
        {isActive && <FiCheck aria-hidden className="ml-auto shrink-0" />}
      </button>
    </li>
  );
};

const ThemeMenu = ({ className }) => {
  const { t } = useTranslation();
  const { theme, changeTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const close = useCallback(() => setIsOpen(false), []);
  useDismiss(menuRef, isOpen, close);
  const Icon = ICONS[theme];
  const label = t("controls.theme", { name: t(`themes.${theme}`) });

  const select = (value) => {
    changeTheme(value);
    close();
    buttonRef.current.focus();
  };

  return (
    <div ref={menuRef} className="relative">
      <button ref={buttonRef} type="button" aria-expanded={isOpen} aria-label={label} title={label} onClick={() => setIsOpen(!isOpen)} className={className}>
        <Icon size={18} />
      </button>
      {isOpen && (
        <ul className="absolute right-0 top-full mt-2 w-max min-w-44 border border-line bg-surface shadow-lg">
          {Object.values(THEMES).map((value) => (
            <ThemeOption key={value} value={value} isActive={value === theme} onSelect={select} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default ThemeMenu;
