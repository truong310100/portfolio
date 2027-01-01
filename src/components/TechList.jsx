import technologies from "../data/technologies";

const SIZES = {
  md: { item: "gap-2 px-2.5 py-1.5 text-sm", icon: "h-5 w-5", logo: "h-5" },
  lg: { item: "min-h-[3.25rem] gap-3 px-3.5 py-2.5", icon: "h-7 w-7", logo: "h-7" },
};

const TechMark = ({ name, size }) => {
  const { icon: Icon, color, logo } = technologies[name] ?? {};
  if (logo) return <img src={logo} alt="" loading="lazy" className={`${size.logo} w-auto max-w-[3.5rem] object-contain dark:bg-white dark:p-0.5`} />;
  return Icon ? <Icon aria-hidden className={`${size.icon} shrink-0`} style={{ color }} /> : null;
};

const TechList = ({ names, size = "md", className = "" }) => (
  <ul className={`flex flex-wrap gap-2 ${className}`}>
    {names.map((name, index) => (
      <li key={name} style={{ "--order": index }} className={`tech-item inline-flex items-center bg-paper font-medium dark:bg-white/5 ${SIZES[size].item}`}>
        <TechMark name={name} size={SIZES[size]} />
        {name}
      </li>
    ))}
  </ul>
);

export default TechList;
