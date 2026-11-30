import { useLocale, useTranslations } from "next-intl";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { GUIDE_LOCALES } from "@/features/guides/catalog";
import { Link } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { AccountNav, AccountNavFallback } from "./account-nav";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

/** Pages de contenu gratuites, mises en avant sur la deuxième ligne de l'en-tête. */
const CONTENT_LINKS = [
  { href: "/modeles", label: "templates" },
  { href: "/conseils", label: "guides" },
  { href: "/test-cv-ats", label: "atsCheck" },
] as const satisfies readonly { href: AppPathname; label: string }[];

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();

  return (
    <header
      className="border-b border-border bg-background"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="container-page flex h-16 items-center justify-between gap-2 sm:gap-4 lg:h-20">
        <Logo />
        <nav
          aria-label={t("main")}
          className="flex items-center gap-1 lg:gap-2 lg:[&_a]:text-lg lg:[&_button]:text-lg"
        >
          {/* Sur mobile, le lien Tarifs reste accessible depuis le pied de page. */}
          <Link
            href="/tarifs"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "hidden px-4 sm:inline-flex",
            )}
          >
            {t("pricing")}
          </Link>
          <LanguageSwitcher />
          <Suspense fallback={<AccountNavFallback />}>
            <AccountNav />
          </Suspense>
          {/* Appel à l'action toujours visible sur ordinateur (§4.4). */}
          <Link
            href="/creer"
            className={cn(buttonVariants(), "ml-2 hidden lg:inline-flex")}
          >
            {t("createCv")}
          </Link>
        </nav>
      </div>
      {/* Deuxième ligne, sur tous les écrans : la première est déjà pleine en allemand ou une fois
          connecté. « Conseils » : seulement dans les langues qui ont des articles. */}
      <nav aria-label={t("resources")} className="container-page pb-2">
        <ul className="-ml-2 flex flex-wrap gap-x-1 sm:-ml-3">
          {CONTENT_LINKS.filter(
            (link) =>
              link.href !== "/conseils" || GUIDE_LOCALES.includes(locale),
          ).map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "px-2 text-sm font-normal whitespace-nowrap sm:px-3 sm:text-base",
                )}
              >
                {t(link.label)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
