import { useTranslation } from "react-i18next";
import { FiAward, FiBookOpen } from "react-icons/fi";
import BorderedGrid, { CELL, IconTile } from "./BorderedGrid";
import Reveal from "./Reveal";
import Section from "./Section";
import { education } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const Education = () => {
  const { t } = useTranslation();
  const pick = useLocalized();
  return (
    <Section id="education" title={t("education.title")}>
      <BorderedGrid as="ul" className="grid sm:grid-cols-2 lg:grid-cols-3">
        {education.map(({ title, place, time, isAward }, index) => (
          <Reveal as="li" key={title.en} order={index} className={`flex flex-col gap-3 p-6 ${CELL}`}>
            <IconTile icon={isAward ? FiAward : FiBookOpen} />
            <h3 className="mt-1 font-bold">{pick(title)}</h3>
            <p className="text-sm text-muted">{pick(place)}</p>
            <p className="mt-auto text-sm font-semibold text-accent">{pick(time)}</p>
          </Reveal>
        ))}
      </BorderedGrid>
    </Section>
  );
};

export default Education;
