// Ghi sẵn nội dung trang vào file HTML để công cụ tìm kiếm và trợ lý AI đọc được mà không cần chạy JavaScript.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderSite } from "../node_modules/.prerender/entry-server.js";

const BUILD_DIR = "build";

const hashInlineScripts = (html) =>
  [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, code]) => `'sha256-${createHash("sha256").update(code).digest("base64")}'`);

/** GitHub Pages không cho đặt header nên chính sách bảo mật nội dung (CSP) nằm trong thẻ meta. */
const addSecurityPolicy = (html) => {
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${hashInlineScripts(html).join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "connect-src 'self' https://api.emailjs.com",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
  ].join("; ");
  return html.replace('<meta charset="utf-8" />', `<meta charset="utf-8" />\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`);
};

const template = addSecurityPolicy(await readFile(join(BUILD_DIR, "index.html"), "utf8"));
const files = await renderSite(template, new Date().toISOString().slice(0, 10));

for (const [path, content] of Object.entries(files)) {
  const target = join(BUILD_DIR, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
}
