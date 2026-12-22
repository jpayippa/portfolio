import { act, render, screen } from "@testing-library/react";
import { RevealOnView } from "@/components/RevealOnView";

const VIEWPORT = 660;

/** Lays the observed element out at `top` and applies the browser's margin and threshold rules. */
function stubLayout(height: number) {
  let check: (top: number) => void = () => {};

  class FakeIntersectionObserver {
    private connected = false;

    constructor(
      private callback: IntersectionObserverCallback,
      private options: IntersectionObserverInit = {},
    ) {}

    observe() {
      this.connected = true;
      check = (top) => {
        if (!this.connected) return;
        const [marginTop = "0px", , marginBottom = marginTop] = (
          this.options.rootMargin ?? "0px"
        ).split(" ");
        const toPx = (value: string) =>
          value.endsWith("%") ? (parseFloat(value) / 100) * VIEWPORT : parseFloat(value);
        const rootTop = -toPx(marginTop);
        const rootBottom = VIEWPORT + toPx(marginBottom);
        const visible = Math.min(top + height, rootBottom) - Math.max(top, rootTop);
        const isIntersecting =
          visible >= 0 && visible / height >= Number(this.options.threshold ?? 0);
        this.callback(
          [{ isIntersecting } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver,
        );
      };
    }

    disconnect() {
      this.connected = false;
    }
  }

  vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
  return (top: number) => act(() => check(top));
}

describe("RevealOnView", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([200, 2400, 20000])("reveals a %ipx tall child once it scrolls into view", (height) => {
    const scrollTo = stubLayout(height);
    render(
      <RevealOnView>
        <p>Content</p>
      </RevealOnView>,
    );
    const isWaiting = () => screen.getByText("Content").closest("[data-waiting]") !== null;

    scrollTo(VIEWPORT + 100);
    expect(isWaiting()).toBe(true);

    scrollTo(VIEWPORT / 2);
    scrollTo(0);
    expect(isWaiting()).toBe(false);

    scrollTo(VIEWPORT + 100);
    expect(isWaiting()).toBe(false);
  });
});
