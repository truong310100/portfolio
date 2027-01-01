import { external } from "./ProjectCard";
import { profile } from "../data/portfolio";
import { useLocalized } from "../i18n/i18n";

const Footer = () => {
  const pick = useLocalized();
  return (
    <footer className="border-t border-line bg-surface px-5 py-6 md:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-muted md:flex-row">
        <p suppressHydrationWarning>© {new Date().getFullYear()} {pick(profile.name)}</p>
        <ul className="flex gap-8 font-medium">
          {profile.socials.map(({ name, link }) => (
            <li key={name}><a {...external(link)} className="transition-colors hover:text-accent">{name}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
