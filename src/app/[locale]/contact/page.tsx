import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import ContactForm from "@/components/ContactForm";
import { availability, contact } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const l = locale as Locale;

  const links = [
    { label: t("email"), value: contact.email, href: `mailto:${contact.email}` },
    { label: "WhatsApp", value: contact.whatsappLabel, href: `https://wa.me/${contact.whatsapp}` },
    { label: "LinkedIn", value: "santiago-fonseca-galvis", href: contact.linkedin },
    { label: "Behance", value: "QAD Studios", href: contact.behance },
  ];

  return (
    <>
      <PageIntro eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />

      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] md:gap-16">
        <ContactForm
          labels={{
            name: t("form.name"),
            email: t("form.email"),
            type: t("form.type"),
            types: { job: t("form.types.job"), "3d": t("form.types.3d"), web: t("form.types.web"), automation: t("form.types.automation"), other: t("form.types.other") },
            message: t("form.message"),
            send: t("form.send"),
            sending: t("form.sending"),
            sent: t("form.sent"),
            error: t("form.error"),
            required: t("form.required"),
            invalidEmail: t("form.invalidEmail"),
          }}
          fallbackEmail={contact.email}
        />

        <aside>
          <p className="flex items-start gap-2 text-sm">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#5FB37A]" aria-hidden="true" />
            {availability[l]}
          </p>
          <ul className="mt-8 space-y-4">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-line p-4 transition-colors hover:border-accent"
                >
                  <span className="font-mono text-xs text-muted">{link.label}</span>
                  <span className="mt-1 block break-all text-text group-hover:text-accent">{link.value} ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
