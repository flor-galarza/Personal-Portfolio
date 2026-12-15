"use client";

import { memo } from "react";
import { Card, CardFooter, Image } from "@heroui/react";

import { HighlightText } from "@/components/textAnimations/highlight-text";
import { SplittingText } from "@/components/textAnimations/splitting-text";
import { ProfileCardProps } from "@/components/about/types";
import { useLocale } from "@/hooks/use-locale";

export const ProfileCard = memo(function ProfileCard({
  image,
  name,
  title,
  description,
}: ProfileCardProps) {
  const locale = useLocale();

  return (
    <Card className="w-full max-w-6xl mx-auto p-0 md:p-0 mb-12 rounded-2xl shadow-md overflow-hidden bg-content1/90">
      <div className="flex flex-col mdplus:flex-row items-center md:items-start gap-8">
        {/* Left image card */}
        <div className="w-full md:w-[300px] relative h-[300px]">
          <Card isFooterBlurred className="w-full h-full">
            <Image
              alt={locale === "de" ? "Profilbild" : "Profile image"}
              className="z-0 object-cover"
              src={image}
            />
            <CardFooter className="absolute bg-background/90 bottom-0 z-10 border-t border-primary-300/30 backdrop-blur-sm">
              <div className="flex flex-col text-foreground">
                <HighlightText className="text-lg font-semibold " text={name} />
                <p className="text-sm text-foreground-600">{title}</p>
              </div>
            </CardFooter>
          </Card>
        </div>

        {/* Right Description */}
        <div className="text-muted-foreground text-sm leading-relaxed max-w-2xl px-6 py-4">
          {description.map((paragraph, index) => (
            <p key={index} className="mb-4">
              <SplittingText
                delay={index * 500}
                inView={true}
                inViewOnce={true}
                motionVariants={{ stagger: 0.08 }}
                text={paragraph}
                type="words"
              />
            </p>
          ))}
        </div>
      </div>
    </Card>
  );
});