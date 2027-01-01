import Reveal from "./Reveal";

const Section = ({ id, title, note, band = false, children }) => (
  <section id={id} className={`px-5 py-16 md:px-6 md:py-20 ${band ? "bg-band" : ""}`}>
    <div className="mx-auto max-w-6xl">
      <Reveal className="mb-12 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-brand lg:text-4xl">{title}</h2>
        {note && <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted">{note}</p>}
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
