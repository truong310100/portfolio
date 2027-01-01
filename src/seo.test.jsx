// @vitest-environment node
import { renderSite } from "./entry-server";

const TEMPLATE = '<html lang="vi"><head><!--seo--></head><body><div id="root"><!--app--></div></body></html>';

test("mỗi ngôn ngữ có trang riêng với đủ nội dung và dữ liệu có cấu trúc", async () => {
  const files = await renderSite(TEMPLATE, "2027-01-02");
  const pages = { vi: [files["index.html"], "Kinh nghiệm"], en: [files["en/index.html"], "Experience"] };
  Object.entries(pages).forEach(([language, [html, heading]]) => {
    expect(html).toContain(`<html lang="${language}">`);
    expect(html).toContain(`${heading}</h2>`);
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    expect(data).toMatchObject({ "@type": "ProfilePage", inLanguage: language, mainEntity: { name: "Nguyễn Lam Trường" } });
  });
  expect(files["sitemap.xml"].match(/<loc>/g)).toHaveLength(2);
  expect(files["llms.txt"]).toContain("### myU (2025 – 2026)");
});
