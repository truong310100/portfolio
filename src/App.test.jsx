import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { projectGroups, skills } from "./data/portfolio";
import technologies from "./data/technologies";
import { languageUrl } from "./i18n/i18n";

const heading = (name) => screen.getByRole("heading", { level: 1, name });

test("đổi ngôn ngữ giữa tiếng Anh và tiếng Việt", () => {
  render(<App />);
  expect(heading("Nguyễn Lam Trường")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Switch to English" }));
  expect(heading("Nguyen Lam Truong")).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("en");
  expect(window.location.pathname).toBe(languageUrl("en"));
  fireEvent.click(screen.getByRole("link", { name: "Chuyển sang tiếng Việt" }));
  expect(window.location.pathname).toBe(languageUrl("vi"));
});

const chooseTheme = (name) => {
  fireEvent.click(screen.getByRole("button", { name: /^(giao diện|theme):/i }));
  fireEvent.click(screen.getByRole("button", { name }));
};

test("mặc định theo hệ thống, chọn nền tối thì ghi nhớ", () => {
  render(<App />);
  expect(screen.getByRole("button", { name: /: (theo hệ thống|system)$/i })).toBeInTheDocument();
  chooseTheme(/^(tối|dark)$/i);
  expect(document.documentElement).toHaveClass("dark");
  expect(localStorage.getItem("theme")).toBe("dark");
  chooseTheme(/^(theo hệ thống|system)$/i);
  expect(document.documentElement).not.toHaveClass("dark");
  expect(localStorage.getItem("theme")).toBeNull();
});

test("mọi link dự án đều là https", () => {
  const items = projectGroups.flatMap(({ featured, more }) => [...featured, ...featured.flatMap(({ links = [] }) => links), ...more.flatMap(({ items: list }) => list)]);
  items.filter(({ link }) => link).forEach(({ link }) => expect(link).toMatch(/^https:\/\//));
});

test("chọn tên dự án thì slider lướt tới đúng thẻ", () => {
  Element.prototype.scrollTo = vi.fn();
  render(<App />);
  const slider = screen.getByRole("region", { name: /dự án công ty|company projects/i });
  const track = within(slider).getAllByRole("list").find((list) => list.classList.contains("slider"));
  expect(track.children).toHaveLength(projectGroups[0].featured.length);
  Object.defineProperty(track.children[2], "offsetLeft", { value: 2000 });
  fireEvent.click(within(slider).getByRole("button", { name: "CRM" }));
  expect(track.scrollTo).toHaveBeenCalledWith({ left: 2000 });
  delete Element.prototype.scrollTo;
});

test("mọi icon công nghệ đều được dùng", () => {
  const used = [...skills.flatMap(({ items }) => items), ...projectGroups.flatMap(({ featured }) => featured.flatMap(({ tech }) => tech))];
  Object.entries(technologies).forEach(([name, { icon, logo }]) => {
    expect(icon ?? logo).toBeDefined();
    expect(used).toContain(name);
  });
});
