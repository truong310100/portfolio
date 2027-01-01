import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import en from "./en.json";
import vi from "./vi.json";

/** Mỗi ngôn ngữ có địa chỉ riêng để công cụ tìm kiếm đọc được cả hai. */
export const LANGUAGE_PATHS = { vi: "", en: "en/" };

export const languageUrl = (language) => `${import.meta.env.BASE_URL}${LANGUAGE_PATHS[language]}`;

const detectLanguage = () => (/\/en\/?$/.test(globalThis.location?.pathname ?? "") ? "en" : "vi");

const syncDocument = (language) => {
  if (typeof document === "undefined") return;
  document.documentElement.lang = language;
  document.title = i18n.t("seo.title");
};

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, vi: { translation: vi } },
  lng: detectLanguage(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});
syncDocument(i18n.language);
i18n.on("languageChanged", syncDocument);

export const otherLanguage = (language) => (language === "vi" ? "en" : "vi");

/** Đổi ngôn ngữ tại chỗ để giữ vị trí đang đọc; mở tab mới thì vẫn là link bình thường. */
export const switchLanguage = (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  const next = otherLanguage(i18n.language);
  window.history.replaceState(null, "", languageUrl(next));
  i18n.changeLanguage(next);
};

/** Chọn đúng ngôn ngữ cho dữ liệu dạng { vi, en } hoặc chuỗi thường. */
export const localize = (value, language) => (typeof value === "string" ? value : value[language] ?? value.en);

export const useLocalized = () => {
  const { i18n: instance } = useTranslation();
  return (value) => localize(value, instance.language);
};

export default i18n;
