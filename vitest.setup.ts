import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, vi } from "vitest";

vi.mock("./i18n/navigation", () => ({
  Link: ({
    href,
    locale,
    children,
    ...props
  }: {
    href: string;
    locale?: string;
    children?: React.ReactNode;
    [key: string]: unknown;
  }) =>
    createElement(
      "a",
      { href: locale && locale !== "en" ? `/${locale}${href}` : href, ...props },
      children,
    ),
  usePathname: vi.fn(() => "/"),
  useRouter: vi.fn(() => ({ replace: vi.fn() })),
}));

afterEach(cleanup);