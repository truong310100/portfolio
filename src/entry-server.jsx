import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import i18n, { LANGUAGE_PATHS } from "./i18n/i18n";
import { buildHead, buildLlmsText, buildSitemap } from "./seo";

const renderPage = async (template, language) => {
  await i18n.changeLanguage(language);
  const app = renderToString(<StrictMode><App /></StrictMode>);
  return template
    .replace('<html lang="vi">', `<html lang="${language}">`)
    .replace("<!--seo-->", () => buildHead(language))
    .replace("<!--app-->", () => app);
};

/** Trả về nội dung mọi file cần ghi vào thư mục build, theo đường dẫn. */
export const renderSite = async (template, date) => {
  const files = { "sitemap.xml": buildSitemap(date), "llms.txt": buildLlmsText() };
  for (const [language, path] of Object.entries(LANGUAGE_PATHS)) {
    files[`${path}index.html`] = await renderPage(template, language);
  }
  return files;
};
