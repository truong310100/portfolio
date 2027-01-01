import React from "react";
import { useTranslation } from "react-i18next";
import { FiDownload, FiGithub, FiMail } from "react-icons/fi";
import portraitDark from "../assets/portrait-dark.webp";
import portraitLight from "../assets/portrait-light.webp";
import { useTheme } from "../contexts/ThemeContext";
import { profile } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const SECONDARY_CLASS =
  "inline-flex items-center gap-2 font-medium text-ink/85 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink";

const HeroActions = () => {
  const { t } = useTranslation();
  return (
    <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
      <a href="#work" className="rounded-md bg-ink px-6 py-3 font-semibold text-paper transition-colors hover:bg-ink/85">
        {t("hero.seeWork")}
      </a>
      <a href={profile.github} className={SECONDARY_CLASS}>
        <FiGithub aria-hidden /> GitHub
      </a>
      <a href={`mailto:${profile.email}`} className={SECONDARY_CLASS}>
        <FiMail aria-hidden /> Email
      </a>
      <a href={profile.cv} download="NguyenLamTruong-CV.pdf" className={SECONDARY_CLASS}>
        <FiDownload aria-hidden /> {t("hero.cv")}
      </a>
    </div>
  );
};

const Hero = () => {
  const { t } = useTranslation();
  const pick = useLocalized();
  const { isDark } = useTheme();

  return (
    <div id="top" className="hero overflow-hidden pt-14 md:pt-16">
      <div className="mx-auto grid max-w-6xl items-end px-5 md:min-h-[38rem] md:grid-cols-[1.1fr_1fr] md:px-8">
        <div className="pb-4 pt-14 md:self-center md:py-16">
          <h1 className="text-balance text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">{pick(profile.name)}</h1>
          <p className="mt-6 text-lg font-semibold md:text-xl">{t("hero.role")}</p>
          <p className="mt-3 max-w-lg leading-relaxed text-ink/80 md:text-lg md:leading-relaxed">{t("hero.intro")}</p>
          <HeroActions />
        </div>
        <img src={isDark ? portraitDark : portraitLight} alt={t("hero.portrait")} width="746" height="1040" className="mx-auto mt-6 block h-auto w-full max-w-[19rem] md:mt-10 md:max-w-[27rem]" />
      </div>
    </div>
  );
};

export default Hero;
