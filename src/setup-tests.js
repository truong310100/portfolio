import "@testing-library/jest-dom/vitest";

// jsdom chưa có hai API này
class FakeObserver {
  observe() {}
  disconnect() {}
}
globalThis.IntersectionObserver ??= FakeObserver;
globalThis.ResizeObserver ??= FakeObserver;
