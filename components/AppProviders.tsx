"use client";

import { LanguageProvider } from "./LanguageProvider";
import { PortfolioStoreProvider } from "./PortfolioStoreProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <PortfolioStoreProvider>{children}</PortfolioStoreProvider>
    </LanguageProvider>
  );
}
