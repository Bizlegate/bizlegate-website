import { describe, expect, it } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { LanguageProvider, useLanguage } from "./language.tsx";
import { localizePath, splitLangPath } from "./locale-paths.ts";

describe("locale paths", () => {
  it("maps English pages to /zh-tw/ and back", () => {
    expect(localizePath("/", "zh")).toBe("/zh-tw/");
    expect(localizePath("/services", "zh")).toBe("/zh-tw/services");
    expect(localizePath("/services", "en")).toBe("/services");
    expect(localizePath("/admin", "zh")).toBe("/admin");
    expect(splitLangPath("/zh-tw/")).toEqual({ lang: "zh", basePath: "/" });
    expect(splitLangPath("/zh-tw")).toEqual({ lang: "zh", basePath: "/" });
    expect(splitLangPath("/zh-tw/process")).toEqual({
      lang: "zh",
      basePath: "/process",
    });
    expect(splitLangPath("/inquire/")).toEqual({
      lang: "en",
      basePath: "/inquire",
    });
    expect(splitLangPath("/admin")).toEqual({ lang: null, basePath: "/admin" });
  });
});

function Probe() {
  const { lang, toggle } = useLanguage();
  const { pathname } = useLocation();
  return (
    <button type="button" onClick={toggle}>
      {lang} {pathname}
    </button>
  );
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <Routes>
          <Route path="*" element={<Probe />} />
        </Routes>
      </LanguageProvider>
    </MemoryRouter>,
  );
}

describe("LanguageProvider", () => {
  it("takes the language from the URL and switches to the matching page", () => {
    window.localStorage.clear();
    renderAt("/zh-tw/services");
    const button = screen.getByRole("button");
    expect(button.textContent).toBe("zh /zh-tw/services");
    act(() => button.click());
    expect(button.textContent).toBe("en /services");
    act(() => button.click());
    expect(button.textContent).toBe("zh /zh-tw/services");
  });

  it("keeps one URL on pages without a language of their own", () => {
    window.localStorage.clear();
    renderAt("/admin");
    const button = screen.getByRole("button");
    expect(button.textContent).toBe("en /admin");
    act(() => button.click());
    expect(button.textContent).toBe("zh /admin");
  });
});
