import { useTranslation } from "react-i18next";
import BorderedGrid, { CELL, IconTile } from "./BorderedGrid";
import Reveal from "./Reveal";
import Section from "./Section";
import { experience } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const Experience = () => {
  const { t } = useTranslation();
  const pick = useLocalized();
  return (
    <Section id="experience" title={t("experience.title")} note={t("experience.company")} band>
      <BorderedGrid as="ol" className="grid md:grid-cols-3">
        {experience.map(({ icon, role, department, time, summary }, index) => (
          <Reveal as="li" key={department.en} order={index} className={`flex flex-col gap-3 p-6 ${CELL}`}>
            <IconTile icon={icon} />
            <p className="mt-1 text-sm font-semibold text-accent">{pick(time)}</p>
            <div>
              <h3 className="text-xl font-bold">{pick(role)}</h3>
              <p className="font-medium text-muted">{pick(department)}</p>
            </div>
            <p className="text-sm leading-relaxed text-muted">{pick(summary)}</p>
          </Reveal>
        ))}
      </BorderedGrid>
    </Section>
  );
};

export default Experience;
