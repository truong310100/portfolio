import { useState } from "react";
import { useTranslation } from "react-i18next";
import emailjs from "@emailjs/browser";
import { FiMail } from "react-icons/fi";
import BorderedGrid, { CELL } from "./BorderedGrid";
import { external } from "./ProjectCard";
import Reveal from "./Reveal";
import Section from "./Section";
import { profile } from "../data/portfolio";

// EmailJS dùng khóa công khai phía trình duyệt, không phải khóa bí mật
const EMAILJS = { service: "service_k28dwf8", template: "template_b13v4jg", publicKey: "hPqBp9kNMw6fX0xfr" };
const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };
const STATUS = { idle: "idle", sending: "sending", success: "success", error: "error" };

const Field = ({ name, as: Tag = "input", value, onChange, ...rest }) => {
  const { t } = useTranslation();
  return (
    <div>
      <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-medium">{t(`contact.${name}`)}</label>
      <Tag id={`contact-${name}`} name={name} value={value} onChange={onChange} required className="field" {...rest} />
    </div>
  );
};

const ContactForm = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState(STATUS.idle);

  const field = (name) => ({ name, value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(STATUS.sending);
    try {
      await emailjs.send(EMAILJS.service, EMAILJS.template, form, EMAILJS.publicKey);
      setForm(EMPTY_FORM);
      setStatus(STATUS.success);
    } catch {
      setStatus(STATUS.error);
    }
  };

  const isSending = status === STATUS.sending;
  const hasResult = status === STATUS.success || status === STATUS.error;
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field {...field("name")} autoComplete="name" />
        <Field {...field("email")} type="email" autoComplete="email" />
      </div>
      <Field {...field("subject")} />
      <Field {...field("message")} as="textarea" rows="5" />
      <button type="submit" disabled={isSending} className="button h-12 px-8 disabled:opacity-60">
        {t(isSending ? "contact.sending" : "contact.send")}
      </button>
      <p role="status" className="min-h-6 text-sm font-medium">{hasResult && t(`contact.${status}`)}</p>
    </form>
  );
};

const ContactLink = ({ name, icon: Icon, color, ...anchor }) => (
  <li>
    <a {...anchor} className="group flex items-center gap-4 py-3 text-lg font-semibold transition-colors hover:text-accent">
      <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center bg-paper text-2xl transition-transform group-hover:scale-105 dark:bg-white/5">
        <Icon style={{ color }} />
      </span>
      {name}
    </a>
  </li>
);

const ContactLinks = () => (
  <ul className="-my-3">
    <ContactLink name="Email" icon={FiMail} color="#f6821f" href={`mailto:${profile.email}`} />
    {profile.socials.map(({ link, ...social }) => (
      <ContactLink key={link} {...social} {...external(link)} />
    ))}
  </ul>
);

const Contact = () => {
  const { t } = useTranslation();
  return (
    <Section id="contact" title={t("contact.title")} note={t("contact.intro")} band>
      <BorderedGrid className="grid md:grid-cols-[1fr_1.6fr]">
        <Reveal className={`p-6 md:p-10 ${CELL}`}>
          <ContactLinks />
        </Reveal>
        <Reveal order={1} className={`p-6 md:p-10 ${CELL}`}>
          <ContactForm />
        </Reveal>
      </BorderedGrid>
    </Section>
  );
};

export default Contact;
