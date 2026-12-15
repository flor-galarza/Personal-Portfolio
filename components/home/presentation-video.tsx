"use client";

import { motion } from "framer-motion";

import { useLocale } from "@/hooks/use-locale";
import { getUiText } from "@/data/locales";

const VIDEO_URL: string | null = null;

export const PresentationVideoSection = () => {
  const text = getUiText(useLocale());

  return (
    <section className="py-20 bg-gradient-to-b from-content2 to-background">
      <motion.div
        className="container mx-auto px-4 max-w-5xl"
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-8">
          {text.videoTitle}
        </h2>
        <div className="aspect-video overflow-hidden rounded-2xl border border-primary-300/20 bg-content1 shadow-xl">
          {VIDEO_URL ? (
            <iframe
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              className="h-full w-full"
              src={VIDEO_URL}
              title={text.videoTitle}
            />
          ) : (
            <div className="flex h-full items-center justify-center px-6 text-center text-foreground-600">
              {text.videoUnavailable}
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
};
