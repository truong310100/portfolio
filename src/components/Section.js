import React from "react";

const Section = ({ id, title, note, children }) => (
  <section id={id} className="border-t border-line py-16 first:border-t-0 md:py-24">
    <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
    {note && <p className="mt-3 max-w-xl leading-relaxed text-muted">{note}</p>}
    <div className="mt-10">{children}</div>
  </section>
);

export default Section;
