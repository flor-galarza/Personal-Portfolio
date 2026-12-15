"use client";

import { ProfileCard } from "@/components/about/profile-card";
import { EducationTimeline } from "@/components/about/timelines/education-timeline";
import { ExperienceTimeline } from "@/components/about/timelines/experience-timeline";
import { Skills } from "@/components/about/skills";
import { PageHeader } from "@/components/page-header";
import { useLocale, useLocalizedData } from "@/hooks/use-locale";
import { getUiText } from "@/data/locales";

export default function AboutPage() {
  const data = useLocalizedData();
  const locale = useLocale();
  const { education, experience, profile } = data.about;
  const tech = data.about.technologies;
  const text = getUiText(locale);

  return (
    <section className="py-20 px-6 md:px-12 max-w-5xl mx-auto text-foreground">
      <PageHeader texts={data.morphingTexts.about} />
      <ProfileCard
        description={profile.description}
        image={profile.image}
        name={profile.name}
        title={profile.title}
      />

      <EducationTimeline education={education} title={text.education} />
      <ExperienceTimeline experience={experience} title={text.experience} />
      <Skills tech={tech} />
    </section>
  );
}
