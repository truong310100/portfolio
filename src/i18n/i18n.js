import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import en from "./en.json";
import vi from "./vi.json";

const LANGUAGE_KEY = "language";
const LANGUAGES = ["vi", "en"];

const detectLanguage = () => {
  const saved = localStorage.getItem(LANGUAGE_KEY);
  if (LANGUAGES.includes(saved)) return saved;
  return navigator.language?.toLowerCase().startsWith("vi") ? "vi" : "en";
};

const syncDocumentLanguage = (language) => {
  document.documentElement.lang = language;
};

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, vi: { translation: vi } },
  lng: detectLanguage(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});
syncDocumentLanguage(i18n.language);
i18n.on("languageChanged", syncDocumentLanguage);

export const toggleLanguage = () => {
  const next = i18n.language === "vi" ? "en" : "vi";
  localStorage.setItem(LANGUAGE_KEY, next);
  i18n.changeLanguage(next);
};

/** Trả về hàm chọn đúng ngôn ngữ cho dữ liệu dạng { vi, en } hoặc chuỗi thường. */
export const useLocalized = () => {
  const { i18n: instance } = useTranslation();
  return (value) => (typeof value === "string" ? value : value[instance.language] ?? value.en);
};

export default i18n;
