import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

const THEME_KEY = "theme";
export const THEMES = { system: "system", light: "light", dark: "dark" };
const ThemeContext = createContext(null);
const listeners = new Set();

const subscribeTheme = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Chỉ lưu khi người xem tự chọn sáng hoặc tối; chưa lưu gì nghĩa là theo hệ thống. */
const savedTheme = () => THEMES[localStorage.getItem(THEME_KEY)] ?? THEMES.system;

const changeTheme = (theme) => {
  if (theme === THEMES.system) localStorage.removeItem(THEME_KEY);
  else localStorage.setItem(THEME_KEY, theme);
  listeners.forEach((listener) => listener());
};

const darkQuery = () => window.matchMedia?.("(prefers-color-scheme: dark)");
const isSystemDark = () => darkQuery()?.matches ?? false;
const subscribeSystem = (listener) => {
  const query = darkQuery();
  query?.addEventListener("change", listener);
  return () => query?.removeEventListener("change", listener);
};

/** Giá trị khi xuất sẵn HTML là "theo hệ thống", vì lúc đó chưa biết người xem chọn gì. */
export const ThemeProvider = ({ children }) => {
  const theme = useSyncExternalStore(subscribeTheme, savedTheme, () => THEMES.system);
  const systemDark = useSyncExternalStore(subscribeSystem, isSystemDark, () => false);

  useEffect(() => {
    const current = savedTheme();
    document.documentElement.classList.toggle("dark", current === THEMES.system ? isSystemDark() : current === THEMES.dark);
  }, [theme, systemDark]);

  return <ThemeContext.Provider value={{ theme, changeTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
