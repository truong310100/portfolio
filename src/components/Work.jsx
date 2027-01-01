import { useTranslation } from "react-i18next";
import { FiChevronDown } from "react-icons/fi";
import { external } from "./ProjectCard";
import ProjectSlider from "./ProjectSlider";
import Reveal from "./Reveal";
import Section from "./Section";
import { projectGroups } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const moreLabels = { company: "work.moreCompany", personal: "work.morePersonal" };

const MoreWork = ({ id, years }) => {
  const { t } = useTranslation();
  const pick = useLocalized();
  const count = years.reduce((total, { items }) => total + items.length, 0);
  return (
    <details className="group mt-8 border border-line bg-surface px-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
        {t(moreLabels[id], { count })}
        <FiChevronDown aria-hidden className="shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="space-y-10 pb-10 pt-4">
        {years.map(({ year, items }) => (
          <div key={year} className="grid gap-4 md:grid-cols-[6rem_1fr]">
            <h4 className="text-xl font-semibold">{year}</h4>
            <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2 md:pt-1">
              {items.map(({ text, link }) => (
                <li key={text.en} className="leading-relaxed text-muted">
                  {link ? <a {...external(link)} className="text-link">{pick(text)}</a> : pick(text)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
};

const ProjectGroup = ({ group }) => {
  const { t } = useTranslation();
  const label = t(`work.${group.id}`);
  return (
    <Reveal>
      <h3 className="mb-8 flex items-center gap-4 text-sm font-semibold uppercase tracking-wider text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        {label}
      </h3>
      <ProjectSlider projects={group.featured} label={label} />
      <MoreWork id={group.id} years={group.more} />
    </Reveal>
  );
};

const Work = () => {
  const { t } = useTranslation();
  return (
    <Section id="work" title={t("work.title")}>
      <div className="space-y-16 md:space-y-24">
        {projectGroups.map((group) => (
          <ProjectGroup key={group.id} group={group} />
        ))}
      </div>
    </Section>
  );
};

export default Work;
