"use client";

import { usePathname } from "next/navigation";

import { getData, type Locale } from "@/data/locales";

export const useLocale = (): Locale =>
  usePathname()?.startsWith("/de") ? "de" : "en";

export const useLocalizedData = () => getData(useLocale());
