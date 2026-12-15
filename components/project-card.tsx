"use client";

import { memo } from "react";
import { Card, CardBody, CardFooter, Button, Image } from "@heroui/react";
import { Icon } from "@iconify/react";

import { ProjectCardProps } from "@/components/projects/types";
import { useLocale } from "@/hooks/use-locale";
import { getUiText } from "@/data/locales";

export const ProjectCard = memo(function ProjectCard({
  project,
  onViewDetails,
}: ProjectCardProps) {
  const text = getUiText(useLocale());

  return (
    <Card
      isFooterBlurred
      isHoverable
      className="
        border-none bg-content1/90
        shadow-md dark:shadow-primary-900/20
        rounded-xl overflow-hidden h-full w-full
        transition-colors
      "
      radius="lg"
    >
      <CardBody className="p-0 flex flex-col h-full">
        <div className="relative w-full aspect-[16/10] overflow-hidden">
          <Image
            isZoomed
            removeWrapper
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover"
            classNames={{
              img: "w-full h-full object-cover",
              zoomedWrapper: "w-full h-full",
            }}
            loading="lazy"
            src={project.image}
          />
          <CardFooter
            className="
    justify-center
    bg-black/40 
    border-white/20 border-1
    overflow-hidden py-2.5 absolute before:rounded-xl rounded-large
    bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10
    backdrop-blur-sm
  "
          >
            <p className="text-xs font-medium text-white tracking-wider uppercase z-10">
              {project.category}
            </p>
          </CardFooter>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-semibold mb-2 text-foreground">
            {project.title}
          </h3>
          <p className="text-foreground-600 mb-4 flex-grow text-sm leading-relaxed">
            {project.description}
          </p>
          <Button
            aria-label={text.viewDetails}
            className="w-full md:w-auto border-secondary-300 text-secondary-500 hover:bg-secondary-100 dark:text-secondary-300 dark:hover:bg-secondary-100/20 transition-colors"
            color="secondary"
            endContent={<Icon icon="lucide:arrow-right" />}
            variant="bordered"
            onClick={onViewDetails}
          >
            {text.viewDetails}
          </Button>
        </div>
      </CardBody>
    </Card>
  );
});
