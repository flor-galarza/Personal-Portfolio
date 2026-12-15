"use client";

import { motion } from "framer-motion";
import { Card, CardBody, Progress } from "@heroui/react";
import { Icon } from "@iconify/react";

import { GradientText } from "@/components/textAnimations/gradient-text";
import { useLocalizedData } from "@/hooks/use-locale";

type ProgressColor =
  | "primary"
  | "secondary"
  | "default"
  | "success"
  | "warning"
  | "danger";

const colorStyleMap: Record<
  ProgressColor,
  { progressColor: ProgressColor; iconBg: string; iconText: string }
> = {
  primary: {
    progressColor: "primary",
    iconBg: "bg-primary-100",
    iconText: "text-primary-500",
  },
  secondary: {
    progressColor: "secondary",
    iconBg: "bg-secondary-100",
    iconText: "text-secondary-500",
  },
  default: {
    progressColor: "default",
    iconBg: "bg-default-100",
    iconText: "text-default-600",
  },
  success: {
    progressColor: "success",
    iconBg: "bg-success-100",
    iconText: "text-success-600",
  },
  warning: {
    progressColor: "warning",
    iconBg: "bg-warning-100",
    iconText: "text-warning-600",
  },
  danger: {
    progressColor: "danger",
    iconBg: "bg-danger-100",
    iconText: "text-danger-600",
  },
};

const resolveColor = (color?: string) => {
  if (color && color in colorStyleMap) {
    return colorStyleMap[color as ProgressColor];
  }

  return colorStyleMap.primary;
};

export const SkillsOverviewSection = () => {
  const { sectionTitle, sectionDescription, overview } = useLocalizedData().skills;

  return (
    <section className="py-20 bg-gradient-to-b from-background to-content2">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <GradientText
            className="text-3xl md:text-4xl font-bold mb-4 gradient"
            text={sectionTitle}
          />
          <p className="text-foreground-600 text-lg max-w-2xl mx-auto">
            {sectionDescription}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {overview.map((skill, index) => {
            const palette = resolveColor(skill.color);

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <Card className="border-none shadow-md">
                  <CardBody className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 rounded-full ${palette.iconBg}`}>
                        <Icon
                          className={`w-6 h-6 ${palette.iconText}`}
                          icon={skill.icon}
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{skill.name}</h3>
                        <p className="text-foreground-600">{skill.level}%</p>
                      </div>
                    </div>
                    <Progress
                      className="h-2"
                      color={palette.progressColor}
                      value={skill.level}
                    />
                  </CardBody>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
