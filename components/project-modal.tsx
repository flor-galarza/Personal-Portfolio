"use client";

import { useEffect, useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Avatar,
  Tooltip,
  ScrollShadow,
} from "@heroui/react";
import { Icon } from "@iconify/react";

import { ProjectModalProps } from "@/components/projects/types";
import { useLocale } from "@/hooks/use-locale";
import { getUiText } from "@/data/locales";

export const ProjectModal = ({
  isOpen,
  onClose,
  project,
}: ProjectModalProps) => {
  const text = getUiText(useLocale());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setCurrentIndex(0);
    setZoom(1);
  }, [project?.id, isOpen]);

  if (!project) return null;

  const images = project.gallery ?? [];
  const hasImages = images.length > 0;
  const hasMultiple = images.length > 1;

  const handlePrev = () => {
    setZoom(1);
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setZoom(1);
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(Number((prev + 0.5).toFixed(2)), 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(Number((prev - 0.5).toFixed(2)), 1));
  };

  const handleResetZoom = () => {
    setZoom(1);
  };

  return (
    <Modal
      backdrop="blur"
      className="border border-primary-300/20 bg-content1/95 shadow-md rounded-xl overflow-hidden transition-colors"
      isOpen={isOpen}
      scrollBehavior="inside"
      size="4xl"
      onClose={onClose}
    >
      <ModalContent>
        <ModalHeader className="text-xl font-bold text-primary-500 dark:text-primary-300 border-b border-primary-300/20">
          {project.title}
        </ModalHeader>
        <ScrollShadow hideScrollBar size={60}>
          <ModalBody className="py-5">
            {hasImages && (
              <div className="mb-5 flex flex-col gap-2.5">
                {/* Controles de zoom y contador */}
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="text-xs font-medium text-foreground-500">
                    {text.imageOf(currentIndex + 1, images.length)}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <Button
                      isIconOnly
                      aria-label={text.zoomOut}
                      isDisabled={zoom <= 1}
                      size="sm"
                      variant="flat"
                      onPress={handleZoomOut}
                    >
                      <Icon className="text-base" icon="lucide:zoom-out" />
                    </Button>
                    <span className="text-xs font-medium min-w-[3.2rem] text-center text-foreground-700 dark:text-foreground-300">
                      {Math.round(zoom * 100)}%
                    </span>
                    <Button
                      isIconOnly
                      aria-label={text.zoomIn}
                      isDisabled={zoom >= 3}
                      size="sm"
                      variant="flat"
                      onPress={handleZoomIn}
                    >
                      <Icon className="text-base" icon="lucide:zoom-in" />
                    </Button>
                    {zoom > 1 && (
                      <Button
                        aria-label={text.reset}
                        size="sm"
                        variant="light"
                        onPress={handleResetZoom}
                      >
                        {text.reset}
                      </Button>
                    )}
                  </div>
                </div>

                {/* Visor de imagen centrada con flechas flotantes y scroll al hacer zoom */}
                <div className="relative w-full h-[58vh] md:h-[65vh] rounded-xl border border-primary-300/20 bg-content2/50 overflow-auto">
                  {hasMultiple && (
                    <>
                      <Button
                        isIconOnly
                        aria-label={text.previousImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-background/85 backdrop-blur-sm shadow-sm"
                        radius="full"
                        size="sm"
                        variant="flat"
                        onPress={handlePrev}
                      >
                        <Icon
                          className="text-lg"
                          icon="lucide:chevron-left"
                        />
                      </Button>

                      <Button
                        isIconOnly
                        aria-label={text.nextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-background/85 backdrop-blur-sm shadow-sm"
                        radius="full"
                        size="sm"
                        variant="flat"
                        onPress={handleNext}
                      >
                        <Icon
                          className="text-lg"
                          icon="lucide:chevron-right"
                        />
                      </Button>
                    </>
                  )}

                  <div className="min-h-full min-w-full flex items-center justify-center p-4">
                    <img
                      alt={`${project.title} preview ${currentIndex + 1}`}
                      className="max-w-full max-h-[54vh] md:max-h-[60vh] object-contain transition-transform duration-200 select-none"
                      src={images[currentIndex]}
                      style={{
                        transform: `scale(${zoom})`,
                        transformOrigin: "center center",
                      }}
                    />
                  </div>
                </div>

                {/* Miniaturas para saltar directo a cualquier foto */}
                {hasMultiple && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
                    {images.map((imgSrc, idx) => (
                      <button
                        key={`${imgSrc}-${idx}`}
                        aria-label={text.viewImage(idx + 1)}
                        className={`relative h-14 w-20 shrink-0 rounded-lg overflow-hidden border transition ${
                          idx === currentIndex
                            ? "border-primary-500 ring-2 ring-primary-500/40"
                            : "border-primary-300/20 opacity-65 hover:opacity-100"
                        }`}
                        type="button"
                        onClick={() => {
                          setZoom(1);
                          setCurrentIndex(idx);
                        }}
                      >
                        <img
                          alt={text.thumbnail(idx + 1)}
                          className="h-full w-full object-contain bg-content2/50"
                          src={imgSrc}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <p className="text-sm text-primary-500 mb-2 font-medium uppercase tracking-wide">
              {project.category}
            </p>

            <div className="text-foreground-600 leading-relaxed mb-6 whitespace-pre-line">
              {project.details}
            </div>

            {project.tech && (
              <div className="mb-6">
                <h4 className="font-semibold mb-4 text-foreground">
                  {text.technologiesUsed}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map(({ name, icon }) => (
                    <Tooltip key={name} showArrow content={name}>
                      <Avatar
                        showFallback
                        aria-label={name}
                        classNames={{
                          base: "bg-primary-500/10 ring-1 ring-primary-500/20",
                          icon: "text-primary-500",
                        }}
                        icon={<Icon icon={icon} width={22} />}
                      />
                    </Tooltip>
                  ))}
                </div>
              </div>
            )}
          </ModalBody>
        </ScrollShadow>

        {(project.github || project.live) && (
          <div className="flex justify-end mb-4 px-6 gap-3">
            {project.github && (
              <a
                aria-label={text.viewOnGithub}
                className="text-foreground-500 hover:text-foreground transition"
                href={project.github}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon height={22} icon="mdi:github" width={22} />
              </a>
            )}
            {project.live && (
              <a
                aria-label={text.viewLiveProject}
                className="text-foreground-500 hover:text-foreground transition"
                href={project.live}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon height={22} icon="mdi:web" width={22} />
              </a>
            )}
          </div>
        )}

        <ModalFooter className="flex flex-wrap gap-3 justify-end border-t border-primary-300/20">
          <Button
            className="text-foreground-500"
            color="primary"
            variant="light"
            onClick={onClose}
          >
            {text.close}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
