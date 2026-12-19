import { type FormEvent, useState } from "react";
import {
  ArrowUpRight,
  CircleCheck,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { profile } from "@/data/site";
import { useLanguage } from "@/i18n/language";
import { getCinemaCopy } from "@/i18n/cinema-copy";
import { WHATSAPP_NUMBER, buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Cta } from "./cta";
import { Split } from "./reveal";

const empty = { name: "", email: "", message: "" };

export function Contact() {
  const { language, t } = useLanguage();
  const copy = getCinemaCopy(language);
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);
  const channels = [
    {
      label: t.contact.channels.email,
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
    },
    {
      label: t.contact.channels.phone,
      value: profile.phone,
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      Icon: Phone,
    },
    {
      label: t.contact.channels.github,
      value: profile.github.handle,
      href: profile.github.url,
      Icon: Github,
    },
    {
      label: t.contact.channels.linkedin,
      value: profile.linkedin.handle,
      href: profile.linkedin.url,
      Icon: Linkedin,
    },
    {
      label: t.contact.channels.instagram,
      value: profile.instagram.handle,
      href: profile.instagram.url,
      Icon: Instagram,
    },
    {
      label: t.contact.channels.facebook,
      value: profile.facebook.handle,
      href: profile.facebook.url,
      Icon: Facebook,
    },
  ];

  const update = (key: keyof typeof empty, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setSent(false);
  };
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) return;
    window.open(
      buildWhatsAppUrl(buildWhatsAppMessage({ name, email, message })),
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
    setForm(empty);
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <header className="section-head">
        <p className="eyebrow" data-reveal>
          {t.contact.kicker}
        </p>
        <div>
          <h2 className="title" id="contact-title">
            <Split text={t.contact.title} accent={1} />
          </h2>
          <p className="section-head__intro" data-reveal>
            {t.contact.intro}
          </p>
        </div>
      </header>
      <div className="contact__body">
        <div data-reveal>
          <p className="contact__hello">{copy.hello}</p>
          <ul className="channels">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  <Icon aria-hidden="true" />
                  <small>{label}</small>
                  <b dir="ltr">{value}</b>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form className="form" onSubmit={onSubmit} data-reveal>
          <label>
            {t.contact.name}
            <input
              name="name"
              required
              autoComplete="name"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder={t.contact.namePlaceholder}
            />
          </label>
          <label>
            {t.contact.email}
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              dir="ltr"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              placeholder={t.contact.emailPlaceholder}
            />
          </label>
          <label>
            {t.contact.message}
            <textarea
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={(event) => update("message", event.target.value)}
              placeholder={t.contact.messagePlaceholder}
            />
          </label>
          <Cta type="submit" label={t.contact.submit} icon={<ArrowUpRight />} />
          <p className="form__note" role="status" data-sent={sent || undefined}>
            {sent ? <CircleCheck aria-hidden="true" /> : null}
            {sent ? t.contact.success : t.contact.note}
          </p>
        </form>
      </div>
    </section>
  );
}
