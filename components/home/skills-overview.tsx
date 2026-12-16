"use client";

import { motion } from "framer-motion";
import { Card, CardBody } from "@heroui/react";
import { Icon } from "@iconify/react";

import { GradientText } from "@/components/textAnimations/gradient-text";
import { useLocalizedData } from "@/hooks/use-locale";

export const SkillsOverviewSection = () => {
  const { eyebrow, sectionTitle, sectionDescription, highlights, areas } =
    useLocalizedData().skills;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background via-content2/50 to-background py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <motion.div
          className="mx-auto mb-12 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary-500">
            {eyebrow}
          </p>
          <GradientText
            className="mb-4 text-3xl font-bold md:text-4xl"
            text={sectionTitle}
          />
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-foreground-600">
            {sectionDescription}
          </p>
        </motion.div>

        <div className="mx-auto mb-8 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.value}
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <Card className="h-full border border-primary-300/15 bg-content1/90 shadow-lg">
                <CardBody className="flex flex-row items-center gap-4 p-5 sm:p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-500/10 text-primary-500">
                    <Icon aria-hidden="true" className="h-6 w-6" icon={highlight.icon} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                      {highlight.value}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground-600">
                      {highlight.label}
                    </p>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {areas.map((area, index) => (
            <motion.div
              key={area.title}
              className="h-full"
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <Card className="h-full border-none bg-content1/90 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
                <CardBody className="flex h-full flex-col p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary-500/10 text-secondary-500">
                    <Icon aria-hidden="true" className="h-6 w-6" icon={area.icon} />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">
                    {area.title}
                  </h3>
                  <p className="mb-6 flex-1 leading-relaxed text-foreground-600">
                    {area.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {area.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-primary-300/20 bg-primary-500/5 px-3 py-1 text-xs font-medium text-foreground-600"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
