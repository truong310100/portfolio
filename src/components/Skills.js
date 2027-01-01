import React from "react";
import { useTranslation } from "react-i18next";
import Section from "./Section";
import { skills } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const Skills = () => {
  const { t } = useTranslation();
  const pick = useLocalized();
  return (
    <Section id="skills" title={t("skills.title")}>
      <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt className="text-lg font-semibold">{t(`skills.${group}`)}</dt>
            <dd className="mt-1.5 leading-relaxed text-muted">{pick(items)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default Skills;
