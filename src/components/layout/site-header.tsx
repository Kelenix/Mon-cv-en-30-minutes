import { useLocale, useTranslations } from "next-intl";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { GUIDE_LOCALES } from "@/features/guides/catalog";
import { Link } from "@/i18n/navigation";
import type { AppLocale, AppPathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { AccountNav, AccountNavFallback } from "./account-nav";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

/** Pages de contenu gratuites, dans la barre de l'en-tête, juste après le logo. */
const CONTENT_LINKS = [
  { href: "/modeles", label: "templates" },
  { href: "/conseils", label: "guides" },
  { href: "/test-cv-ats", label: "atsCheck" },
] as const satisfies readonly { href: AppPathname; label: string }[];

/**
 * Place minimale pour afficher ces liens : leur largeur dans chaque langue, arrondie au-dessus
 * (mesurée le 30/11/2026 : 396 px en français, 409 en allemand, 284 à 295 ailleurs). Un test e2e
 * vérifie que les liens tiennent dans ce seuil.
 */
const SHOW_LINKS_FROM: Record<AppLocale, string> = {
  fr: "@min-[25rem]:flex",
  de: "@min-[26rem]:flex",
  en: "@min-[19rem]:flex",
  it: "@min-[19rem]:flex",
  es: "@min-[19rem]:flex",
};

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();

  return (
    <header
      className="border-b border-border bg-background"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="container-page flex h-16 items-center lg:h-20">
        <Logo />
        {/* Liens affichés seulement si l'espace libre entre le logo et la navigation les contient
            (il dépend de la langue et du compte connecté) ; sinon, ils restent dans le pied de
            page. « Conseils » : seulement dans les langues qui ont des articles. */}
        <nav
          aria-label={t("resources")}
          // Masqués, les liens ne laissent que l'écart d'origine entre le logo et la navigation
          // (8 px, puis 16 px) ; la marge intérieure évite de rogner leur contour de focus.
          className="@container min-w-0 flex-1 overflow-hidden px-1 py-1 sm:ml-2"
        >
          <ul
            className={cn("hidden items-center gap-1", SHOW_LINKS_FROM[locale])}
          >
            {CONTENT_LINKS.filter(
              (link) =>
                link.href !== "/conseils" || GUIDE_LOCALES.includes(locale),
            ).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    buttonVariants({ variant: "ghost" }),
                    "px-3 font-normal",
                  )}
                >
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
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
    </header>
  );
}
