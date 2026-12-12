import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="mx-auto mt-32 max-w-6xl border-t border-line px-5 py-8 text-sm text-muted md:px-8">
      © {new Date().getFullYear()} Santiago Fonseca · QAD Studios. {t("rights")}
    </footer>
  );
}
