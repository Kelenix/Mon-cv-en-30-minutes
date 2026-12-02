import {
  FileTextIcon,
  LogInIcon,
  ShieldCheckIcon,
  UserRoundIcon,
} from "lucide-react";
import NextLink from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { SaasClairIdentify } from "@/features/acquisition/presentation/measurement-consent";
import { isAdminEmail } from "@/features/admin/admins";
import { getCurrentUser } from "@/features/auth/session";
import { CreditsBadge } from "@/features/credits/presentation/credits-badge";
import { getCurrentWallet } from "@/features/credits/wallet";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { AccountMenu } from "./account-menu";

const linkClass = cn(buttonVariants({ variant: "ghost" }), "px-3");
/** Liens remplacés par le menu sur mobile, faute de place. */
const desktopLinkClass = cn(linkClass, "hidden sm:inline-flex");

/**
 * Largeur sous laquelle « Mes CV » et « Mon compte » n'affichent que leur icône ; le libellé reste
 * lu par les lecteurs d'écran. Mesuré le 30/11/2026 avec un solde à 3 chiffres : avec leurs
 * libellés, la barre déborde entre 640 et 767 px dans toutes les langues (110 à 250 px), et
 * jusqu'à 1279 px en anglais, en italien et en allemand.
 */
const LABEL_HIDDEN_BELOW: Record<AppLocale, string> = {
  fr: "max-md:sr-only",
  es: "max-md:sr-only",
  en: "max-xl:sr-only",
  it: "max-xl:sr-only",
  de: "max-xl:sr-only",
};

/**
 * Partie « compte » de l'en-tête, lue à la requête : « Se connecter » pour un visiteur ; « Mes
 * CV », solde de crédits (US-07) et « Mon compte » pour une personne connectée (sur mobile, le
 * solde et un menu). Un administrateur n'a que le lien vers l'administration : pas d'espace
 * compte (ADR-040).
 */
export async function AccountNav() {
  const t = await getTranslations();
  const user = await getCurrentUser();

  if (!user) {
    return (
      <Link href="/connexion" className={linkClass}>
        <LogInIcon aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">{t("nav.signIn")}</span>
      </Link>
    );
  }

  if (isAdminEmail(user.email)) {
    // Hors du routage par langue : lien Next.js simple, vers /admin.
    return (
      <NextLink href="/admin" className={linkClass}>
        <ShieldCheckIcon aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">{t("nav.admin")}</span>
      </NextLink>
    );
  }

  const wallet = await getCurrentWallet();
  const labelClass = LABEL_HIDDEN_BELOW[(await getLocale()) as AppLocale];
  return (
    <>
      {user.email ? (
        <SaasClairIdentify userId={user.id} email={user.email} />
      ) : null}
      <Link href="/cv" className={desktopLinkClass}>
        <FileTextIcon aria-hidden="true" />
        <span className={labelClass}>{t("nav.myCvs")}</span>
      </Link>
      {wallet ? (
        <CreditsBadge
          wallet={wallet}
          labels={{
            trigger: t("credits.balanceLabel", { count: wallet.total }),
            title: t("credits.title"),
            included: t("credits.included"),
            includedHint: t("credits.includedHint"),
            purchased: t("credits.purchased"),
            purchasedHint: t("credits.purchasedHint"),
            topUp: t("credits.topUp"),
          }}
        />
      ) : null}
      <Link href="/compte" className={desktopLinkClass}>
        <UserRoundIcon aria-hidden="true" />
        <span className={labelClass}>{t("nav.account")}</span>
      </Link>
      <div className="sm:hidden">
        <AccountMenu
          labels={{
            menu: t("nav.menu"),
            myCvs: t("nav.myCvs"),
            account: t("nav.account"),
            createCv: t("nav.createCv"),
            pricing: t("nav.pricing"),
          }}
        />
      </div>
    </>
  );
}

/** Réserve la place pendant la lecture de la session (aucun décalage de mise en page). */
export function AccountNavFallback() {
  return <span aria-hidden="true" className="inline-block h-11 w-11 sm:w-36" />;
}
