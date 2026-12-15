"use client";

import { useState, useMemo, useEffect } from "react";

import { PageHeader } from "@/components/page-header";
import { ProjectsTabs } from "@/components/projects/projects-tabs";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { useLocale, useLocalizedData } from "@/hooks/use-locale";
import { getUiText } from "@/data/locales";

const ProjectsPage = () => {
  const locale = useLocale();
  const data = useLocalizedData();
  const allLabel = getUiText(locale).allCategories;
  const allProjects = data.projects.work;

  const categories = useMemo(
    () => [allLabel, ...new Set(allProjects.map((project) => project.category))],
    [allProjects, allLabel],
  );

  const [selectedCategory, setSelectedCategory] = useState<string>(allLabel);

  useEffect(() => {
    setSelectedCategory(allLabel);
  }, [allLabel]);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === allLabel
        ? allProjects
        : allProjects.filter(
            (project) => project.category === selectedCategory,
          ),
    [selectedCategory, allProjects, allLabel],
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <PageHeader texts={data.morphingTexts.projects} />

      <ProjectsTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <ProjectsGrid projects={filteredProjects} />
    </div>
  );
};

export default ProjectsPage;
