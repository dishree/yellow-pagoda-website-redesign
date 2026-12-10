import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import en from "../messages/en.json";
import ne from "../messages/ne.json";

const messages = { en, ne };

export function renderWithIntl(ui: React.ReactElement, locale: "en" | "ne" = "en") {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      {ui}
    </NextIntlClientProvider>,
  );
}