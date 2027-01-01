import { useTranslation } from "react-i18next";
import BorderedGrid, { CELL } from "./BorderedGrid";
import Reveal from "./Reveal";
import Section from "./Section";
import TechList from "./TechList";
import { skills } from "../data/portfolio";

const Skills = () => {
  const { t } = useTranslation();
  return (
    <Section id="skills" title={t("skills.title")} band>
      <BorderedGrid className="grid md:grid-cols-2">
        {skills.map(({ group, items }, index) => (
          <Reveal key={group} order={index % 2} className={`p-6 ${CELL}`}>
            <h3 className="text-lg font-bold">{t(`skills.${group}`)}</h3>
            <TechList names={items} size="lg" className="mt-4" />
          </Reveal>
        ))}
      </BorderedGrid>
    </Section>
  );
};

export default Skills;
