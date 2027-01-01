import React from "react";
import { useTranslation } from "react-i18next";
import Section from "./Section";
import { education } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const Education = () => {
  const { t } = useTranslation();
  const pick = useLocalized();
  return (
    <Section id="education" title={t("education.title")}>
      <ul className="space-y-7">
        {education.map(({ title, place, time }) => (
          <li key={title.en} className="grid gap-x-10 gap-y-1 md:grid-cols-[1fr_15rem]">
            <div>
              <h3 className="text-lg font-semibold">{pick(title)}</h3>
              <p className="text-muted">{pick(place)}</p>
            </div>
            <p className="text-sm text-muted md:pt-1.5">{pick(time)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Education;
