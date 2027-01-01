import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { projectGroups } from "./data/portfolio";

const heading = (name) => screen.getByRole("heading", { level: 1, name });

test("đổi ngôn ngữ giữa tiếng Anh và tiếng Việt", () => {
  render(<App />);
  expect(heading("Nguyen Lam Truong")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Chuyển sang tiếng Việt" }));
  expect(heading("Nguyễn Lam Trường")).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("vi");
});

test("đổi nền tối và ghi nhớ lựa chọn", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /nền tối|dark background/i }));
  expect(document.documentElement).toHaveClass("dark");
  expect(localStorage.getItem("theme")).toBe("dark");
});

test("mọi link dự án đều là https", () => {
  const items = projectGroups.flatMap(({ featured, more }) => [...featured, ...featured.flatMap(({ links = [] }) => links), ...more.flatMap(({ items: list }) => list)]);
  items.filter(({ link }) => link).forEach(({ link }) => expect(link).toMatch(/^https:\/\//));
});
