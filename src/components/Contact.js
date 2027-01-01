import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import emailjs from "emailjs-com";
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
      <button type="submit" disabled={isSending} className="rounded-md bg-[#0f6b4e] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0c5740] disabled:opacity-60">
        {t(isSending ? "contact.sending" : "contact.send")}
      </button>
      <p role="status" className="min-h-6 text-sm font-medium">{hasResult && t(`contact.${status}`)}</p>
    </form>
  );
};

const Contact = () => {
  const { t } = useTranslation();
  const links = [["GitHub", profile.github], ["Facebook", profile.facebook], ["Instagram", profile.instagram]];
  return (
    <Section id="contact" title={t("contact.title")} note={t("contact.intro")}>
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <a href={`mailto:${profile.email}`} className="text-link break-all text-lg md:text-xl">{profile.email}</a>
          <ul className="mt-6 space-y-3">
            {links.map(([label, href]) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className="text-link">{label}</a></li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
};

export default Contact;
