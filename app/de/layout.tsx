import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Portfolio auf Deutsch | Florencia Galarza Maumary",
  description:
    "Portfolio von Florencia Galarza Maumary – Data Science, Projektkoordination und Full-Stack-Entwicklung.",
  openGraph: {
    locale: "de_DE",
  },
};

export default function GermanLayout({ children }: { children: ReactNode }) {
  return children;
}
