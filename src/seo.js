import portrait from "./assets/portrait.webp";
import { education, experience, profile, projectGroups, skills } from "./data/portfolio";
import i18n, { LANGUAGE_PATHS, localize } from "./i18n/i18n";

const SITE = "https://truong310100.github.io/portfolio/";
const LANGUAGES = Object.keys(LANGUAGE_PATHS);
const SHARE_IMAGE = { url: `${SITE}og.png`, width: 1200, height: 630 };
const LOCALES = { vi: "vi_VN", en: "en_US" };

/** Từ khóa chung không có sẵn trong danh sách kỹ năng. Google bỏ qua thẻ keywords, nhưng một số công cụ tuyển dụng vẫn đọc. */
const ROLE_KEYWORDS = ["Backend Engineer", "Backend Developer", "DevOps", "JavaScript", "RESTful API", "Microservices", "CI/CD", "RAG", "MCP"];
const KEYWORDS = [...ROLE_KEYWORDS, ...skills.flatMap(({ items }) => items)];

const pageUrl = (language) => SITE + LANGUAGE_PATHS[language];
const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const buildPerson = (language) => {
  const pick = (value) => localize(value, language);
  const [current] = experience;
  return {
    "@type": "Person",
    "@id": `${SITE}#person`,
    name: profile.name.vi,
    alternateName: profile.name.en,
    url: SITE,
    image: new URL(portrait, SITE).href,
    email: `mailto:${profile.email}`,
    jobTitle: ["Backend Engineer", `${pick(current.role)}, ${pick(current.department)}`],
    worksFor: { "@type": "Organization", name: "HungHau Holdings" },
    alumniOf: { "@type": "CollegeOrUniversity", name: pick(education[0].place) },
    address: { "@type": "PostalAddress", addressLocality: pick({ vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City" }), addressCountry: "VN" },
    award: education.filter(({ isAward }) => isAward).map(({ title, place, time }) => `${pick(title)}, ${place}, ${time}`),
    knowsAbout: KEYWORDS,
    sameAs: profile.socials.map(({ link }) => link),
  };
};

/** Dữ liệu có cấu trúc theo schema.org để Google và các công cụ AI hiểu đây là trang hồ sơ của ai. */
const buildStructuredData = (language) =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: pageUrl(language),
    name: i18n.t("seo.title"),
    inLanguage: language,
    mainEntity: buildPerson(language),
  }).replace(/</g, "\\u003c");

const meta = (key, value, content) => `<meta ${key}="${value}" content="${escapeHtml(String(content))}" />`;
const alternate = (language, url) => `<link rel="alternate" hreflang="${language}" href="${url}" />`;

/** Các thẻ trong <head> cho một ngôn ngữ. i18n phải đang ở đúng ngôn ngữ đó. */
export const buildHead = (language) => {
  const title = i18n.t("seo.title");
  const description = i18n.t("seo.description");
  return [
    `<title>${escapeHtml(title)}</title>`,
    meta("name", "description", description),
    meta("name", "keywords", KEYWORDS.join(", ")),
    `<link rel="canonical" href="${pageUrl(language)}" />`,
    ...LANGUAGES.map((item) => alternate(item, pageUrl(item))),
    alternate("x-default", SITE),
    `<link rel="alternate" type="text/markdown" href="${SITE}llms.txt" />`,
    meta("property", "og:type", "profile"),
    meta("property", "og:url", pageUrl(language)),
    meta("property", "og:locale", LOCALES[language]),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:image", SHARE_IMAGE.url),
    meta("property", "og:image:width", SHARE_IMAGE.width),
    meta("property", "og:image:height", SHARE_IMAGE.height),
    meta("property", "og:image:alt", title),
    meta("name", "twitter:card", "summary_large_image"),
    `<script type="application/ld+json">${buildStructuredData(language)}</script>`,
  ].join("\n    ");
};

const sitemapAlternates = LANGUAGES.map((language) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${pageUrl(language)}"/>`).join("\n");

export const buildSitemap = (date) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGUAGES.map((language) => `  <url>\n    <loc>${pageUrl(language)}</loc>\n    <lastmod>${date}</lastmod>\n${sitemapAlternates}\n  </url>`).join("\n")}
</urlset>
`;

const english = (value) => localize(value, "en");
const projectSection = ({ title, time, link, description, contributions = [], scope, tech }) =>
  [
    `### ${english(title)} (${english(time)})`,
    "",
    english(description),
    "",
    ...contributions.map((item) => `- ${english(item)}`),
    scope && `- My part: ${english(scope)}`,
    `- Technologies: ${tech.join(", ")}`,
    link && `- Website: ${link}`,
  ].filter((line) => line !== undefined && line !== false).join("\n");

/** Bản tóm tắt dạng Markdown cho trợ lý AI, theo đề xuất llmstxt.org. */
export const buildLlmsText = () => {
  const [company, personal] = projectGroups;
  return `# ${profile.name.vi} (${profile.name.en})

> ${i18n.t("seo.description", { lng: "en" })}

- Portfolio: ${pageUrl("vi")} (Vietnamese), ${pageUrl("en")} (English)
- Email: ${profile.email}
${profile.socials.map(({ name, link }) => `- ${name}: ${link}`).join("\n")}

## Experience at HungHau Holdings

${experience.map(({ role, department, time, summary }) => `- **${english(role)}, ${english(department)}** (${english(time)}): ${english(summary)}`).join("\n")}

## Company projects

${company.featured.map(projectSection).join("\n\n")}

## Personal projects

${personal.featured.map(projectSection).join("\n\n")}

## Skills

${skills.map(({ group, items }) => `- ${i18n.t(`skills.${group}`, { lng: "en" })}: ${items.join(", ")}`).join("\n")}

## Education and recognition

${education.map(({ title, place, time }) => `- ${english(title)}, ${english(place)} (${english(time)})`).join("\n")}
`;
};
