import { useTranslation } from "react-i18next";
import { FiArrowUpRight } from "react-icons/fi";
import TechList from "./TechList";
import { useLocalized } from "../i18n/i18n";

export const external = (href) => ({ href, target: "_blank", rel: "noopener noreferrer" });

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

const Contributions = ({ items }) => {
  const { t } = useTranslation();
  const pick = useLocalized();
  return (
    <>
      <p className="mt-5 font-semibold">{t("work.contributions")}</p>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-accent">
        {items.map((item) => (
          <li key={item.en}>{pick(item)}</li>
        ))}
      </ul>
    </>
  );
};

const LargeTech = ({ names }) => {
  const { t } = useTranslation();
  return (
    <>
      <p className="mt-6 font-semibold">{t("work.tech")}</p>
      <TechList names={names} size="lg" className="mt-3" />
    </>
  );
};

/** Dự án cá nhân chỉ ghi vai trò và công nghệ; dự án công ty có thêm danh sách công việc. */
const ProjectDetails = ({ project, title }) => {
  const { t } = useTranslation();
  const pick = useLocalized();
  const { contributions, image, link, links, role, tech } = project;
  return (
    <div>
      <p className="font-semibold">{t("work.role")}</p>
      <p className="mt-2 leading-relaxed text-muted">{pick(role)}</p>
      {contributions ? <Contributions items={contributions} /> : <LargeTech names={tech} />}
      {links && <ProjectLinks links={links} />}
      {image && contributions && <TechList names={tech} className="mt-5" />}
      {link && (
        <a {...external(link)} className="button group mt-6 h-11 px-6 text-sm">
          {t("work.visit", { name: title })} <FiArrowUpRight aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  );
};

/** Nội dung một thẻ trong slider. Hệ thống nội bộ không có ảnh công khai nên icon công nghệ đứng dưới phần giới thiệu. */
const ProjectCard = ({ project }) => {
  const title = useLocalized()(project.title);
  return (
    <div className="grid content-start gap-x-12 gap-y-6 p-6 md:grid-cols-2 md:p-10">
      <div className="space-y-5">
        {project.image && (
          <img src={project.image} alt="" width="1120" height="700" loading="lazy" className="h-auto w-full border border-line" />
        )}
        <ProjectIntro project={project} title={title} />
        {!project.image && <TechList names={project.tech} />}
      </div>
      <ProjectDetails project={project} title={title} />
    </div>
  );
};

export default ProjectCard;
