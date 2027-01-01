import React from "react";
import { profile } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const Footer = () => {
  const pick = useLocalized();
  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-6xl px-5 py-8 text-sm text-muted md:px-8">
        © {new Date().getFullYear()} {pick(profile.name)}
      </p>
    </footer>
  );
};

export default Footer;
