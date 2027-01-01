import React from "react";
import { useTranslation } from "react-i18next";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import Section from "./Section";
import { projectGroups } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const moreLabels = { company: "work.moreCompany", personal: "work.morePersonal" };

const external = (href) => ({ href, target: "_blank", rel: "noopener noreferrer" });

const ProjectIntro = ({ project, title }) => {
  const pick = useLocalized();
  return (
    <div>
      <h4 className="text-2xl font-bold md:text-3xl">{title}</h4>
      <p className="mt-1 text-sm font-medium text-muted">{pick(project.time)}</p>
      <p className="mt-4 leading-relaxed">{pick(project.description)}</p>
    </div>
  );
};

const ProjectLinks = ({ links }) => {
  const { t } = useTranslation();
  return (
    <>
      <p className="mt-5 font-semibold">{t("work.links")}</p>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
        {links.map(({ name, link }) => (
          <li key={link}>
            <a {...external(link)} className="text-link">{name}</a>
          </li>
        ))}
      </ul>
    </>
  );
};

const ProjectDetails = ({ project, title }) => {
  const { t } = useTranslation();
  const pick = useLocalized();
  return (
    <div>
      <p className="font-semibold">{t("work.role")}</p>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-accent">
        {project.contributions.map((item) => (
          <li key={item.en}>{pick(item)}</li>
        ))}
      </ul>
      {project.links && <ProjectLinks links={project.links} />}
      <p className="mt-5 text-sm text-muted">{project.tech}</p>
      {project.link && (
        <a {...external(project.link)} className="text-link mt-4 inline-flex items-center gap-1.5">
          {t("work.visit", { name: title })} <FiArrowUpRight aria-hidden />
        </a>
      )}
    </div>
  );
};

// Hệ thống nội bộ không có ảnh công khai: phần giới thiệu thế chỗ cho ảnh.
const FeaturedProject = ({ project }) => {
  const title = useLocalized()(project.title);
  const intro = <ProjectIntro project={project} title={title} />;
  const details = <ProjectDetails project={project} title={title} />;
  if (!project.image) {
    return (
      <li className="grid gap-x-12 gap-y-5 rounded-lg border border-line p-6 md:grid-cols-[1.25fr_1fr] md:p-10">
        {intro}
        {details}
      </li>
    );
  }
  return (
    <li className="grid items-center gap-x-12 gap-y-6 md:grid-cols-[1.25fr_1fr]">
      <img src={project.image} alt="" width="1120" height="700" loading="lazy" className="h-auto w-full rounded-lg border border-line" />
      <div className="space-y-5">
        {intro}
        {details}
      </div>
    </li>
  );
};

const MoreWork = ({ id, years }) => {
  const { t } = useTranslation();
  const pick = useLocalized();
  const count = years.reduce((total, { items }) => total + items.length, 0);
  return (
    <details className="group mt-16 border-y border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-semibold transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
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
  return (
    <div>
      <h3 className="text-xl font-semibold text-accent md:text-2xl">{t(`work.${group.id}`)}</h3>
      <ul className="mt-8 space-y-16 md:space-y-20">
        {group.featured.map((project) => (
          <FeaturedProject key={project.tech} project={project} />
        ))}
      </ul>
      <MoreWork id={group.id} years={group.more} />
    </div>
  );
};

const Work = () => {
  const { t } = useTranslation();
  return (
    <Section id="work" title={t("work.title")}>
      <div className="space-y-20 md:space-y-28">
        {projectGroups.map((group) => (
          <ProjectGroup key={group.id} group={group} />
        ))}
      </div>
    </Section>
  );
};

export default Work;
