// Xuất CV (PDF) và ảnh chia sẻ (PNG) từ thư mục templates bằng Chrome trên máy.
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const render = (template, ...options) =>
  execFileSync(CHROME, ["--headless=new", "--allow-file-access-from-files", ...options, pathToFileURL(resolve(template)).href], { stdio: "ignore" });

render("templates/cv.html", "--no-pdf-header-footer", `--print-to-pdf=${resolve("src/assets/NguyenLamTruong-CV.pdf")}`);
render("templates/og.html", "--hide-scrollbars", "--window-size=1200,630", "--virtual-time-budget=3000", `--screenshot=${resolve("public/og.png")}`);
