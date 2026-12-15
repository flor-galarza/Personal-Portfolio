"use client";

import { useEffect } from "react";

import { useLocale } from "@/hooks/use-locale";

export const LocaleDocument = () => {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
};
