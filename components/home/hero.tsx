"use client";

import type { PressEvent } from "@react-aria/interactions";

import { motion } from "framer-motion";
import { Button, Link } from "@heroui/react";
import { Icon } from "@iconify/react";

import { Hole } from "@/components/backgrounds/hole/hole";
import { getData, getUiText } from "@/data/locales";
import { useLocale } from "@/hooks/use-locale";

export const HeroSection = ({
  showBackground = true,
  name,
  title,
  subtitle,
}: {
  showBackground?: boolean;
  name?: string;
  title?: string;
  subtitle?: string;
}) => {
  const locale = useLocale();
  const hero = getData(locale).home.hero;
  const text = getUiText(locale);

  const scrollToWork = (_e: PressEvent) => {
    const workSection = document.getElementById("work-section");

    if (workSection) {
      workSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-[calc(100vh-64px)] flex items-center justify-center relative overflow-hidden bg-background">
      {showBackground && <Hole />}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 to-transparent" />
      <div className="container mx-auto px-4 z-10">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            className="text-left mb-6 flex flex-col gap-1 bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-lg md:text-2xl font-medium tracking-normal">
              {text.greeting}
            </span>
            <span className="text-4xl md:text-6xl font-bold leading-tight">
              {name || hero.name}
            </span>
          </motion.h1>

          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="text-foreground-600 text-lg md:text-xl mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {title || hero.title}: {subtitle || hero.subtitle}
          </motion.p>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              download
              aria-label={text.downloadCv}
              className="w-full sm:w-auto"
              href="/CV_EN.pdf"
            >
              <Button
                fullWidth
                aria-label={text.downloadCv}
                color="primary"
                endContent={<Icon icon="lucide:download" />}
                size="lg"
                variant="shadow"
              >
                {text.downloadCv}
              </Button>
            </Link>
            <Link
              download
              aria-label="Download German CV in PDF format"
              className="w-full sm:w-auto"
              href="/CV_DE.pdf"
            >
              <Button
                fullWidth
                className="w-full sm:w-auto"
                color="secondary"
                endContent={<Icon icon="lucide:download" />}
                size="lg"
                variant="bordered"
              >
                {text.germanCv}
              </Button>
            </Link>
            <Button
              fullWidth
              aria-label={text.viewWork}
              className="w-full sm:w-auto"
              color="primary"
              endContent={<Icon icon="lucide:arrow-down" />}
              size="lg"
              variant="bordered"
              onPress={scrollToWork}
            >
              {text.viewWork}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
