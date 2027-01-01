import { useTranslation } from "react-i18next";
import { FiArrowRight, FiDownload, FiGithub, FiMail } from "react-icons/fi";
import portrait from "../assets/portrait.webp";
import { profile } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const HeroActions = () => {
  const { t } = useTranslation();
  return (
    <div className="rise rise-3 mt-9">
      <a href="#work" className="button group h-14 w-full max-w-sm text-base">
        {t("hero.seeWork")} <FiArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
      </a>
      <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
        <a href={profile.github} className="quiet-link"><FiGithub aria-hidden className="text-lg text-brand" /> GitHub</a>
        <a href={`mailto:${profile.email}`} className="quiet-link"><FiMail aria-hidden className="text-lg text-brand" /> Email</a>
        <a href={profile.cv} download="NguyenLamTruong-CV.pdf" className="quiet-link"><FiDownload aria-hidden className="text-lg text-brand" /> {t("hero.cv")}</a>
      </div>
    </div>
  );
};

const Hero = () => {
  const { t } = useTranslation();
  const [familyName, ...givenNames] = useLocalized()(profile.name).split(" ");
  return (
    <section id="top" className="hero px-5 pt-28 md:px-6 md:pt-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.3fr_1fr] md:gap-12">
        <div className="md:pb-16">
          <h1 className="text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="rise block">{familyName}</span>{" "}
            <span className="rise rise-1 block text-brand">{givenNames.join(" ")}</span>
          </h1>
          <div className="rise rise-2">
            <p className="mt-6 text-lg font-bold md:text-xl">{t("hero.role")}</p>
            <p className="mt-1 font-medium text-muted">{t("hero.position")}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted md:text-lg md:leading-relaxed">{t("hero.intro")}</p>
          </div>
          <HeroActions />
        </div>
        <img src={portrait} alt={t("hero.portrait")} width="674" height="1020" fetchPriority="high" className="rise rise-2 mx-auto block h-auto w-full max-w-[19rem] self-end md:max-w-[25rem]" />
      </div>
    </section>
  );
};

export default Hero;
