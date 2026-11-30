import "server-only";
import { getLocale, getTranslations } from "next-intl/server";
import logoBadgeFr from "@/assets/brand/logo-badge-fr.png";
import { env } from "@/core/env";
import {
  CREDIT_PACKS,
  CV_PRO_PRICE_CENTS,
  centsToEuros,
  PLAN_TIERS,
  PLANS,
} from "@/features/plans/catalog";
import { getPathname } from "@/i18n/navigation";
import { type AppLocale, routing } from "@/i18n/routing";

// Données structurées de l'accueil et des tarifs (US-39 c.1) : l'éditeur, le site et l'application,
// avec ses offres réelles (prix du catalogue). L'application est décrite dans la langue de la page.

const site = env.NEXT_PUBLIC_SITE_URL;
const euros = (cents: number) => centsToEuros(cents).toFixed(2);

/**
 * Nom du site et de l'éditeur pour les moteurs de recherche (ADR-053) : Google n'en retient qu'un
 * par domaine, donc le même dans toutes les langues. Le nom français (France d'abord, ADR-052 ;
 * c'est aussi celui du domaine), puis les noms des autres langues et le domaine.
 */
const SITE_NAME_LOCALE: AppLocale = "fr";

async function siteNames() {
  const brandName = async (locale: AppLocale) =>
    (await getTranslations({ locale, namespace: "brand" }))("name");
  const others = routing.locales.filter((l) => l !== SITE_NAME_LOCALE);
  return {
    name: await brandName(SITE_NAME_LOCALE),
    alternateName: [
      ...(await Promise.all(others.map(brandName))),
      new URL(site).host,
    ],
  };
}

async function application(pathname: "/" | "/tarifs") {
  const locale = await getLocale();
  const t = await getTranslations();
  return {
    t,
    node: {
      "@type": "WebApplication",
      name: t("brand.name"),
      url: `${site}${getPathname({ locale, href: pathname })}`,
      description: t("metadata.description"),
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: locale,
      publisher: { "@id": `${site}/#editeur` },
    },
  };
}

const free = (description: string) => ({
  "@type": "Offer",
  price: "0",
  priceCurrency: "EUR",
  description,
});

export async function homeStructuredData() {
  const { t, node } = await application("/");
  const names = await siteNames();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site}/#editeur`,
        ...names,
        url: site,
        logo: `${site}${logoBadgeFr.src}`,
      },
      {
        "@type": "WebSite",
        ...names,
        // Racine du domaine : Google lit le nom du site sur la page d'accueil du domaine.
        url: `${site}/`,
        inLanguage: routing.locales,
        publisher: { "@id": `${site}/#editeur` },
      },
      { ...node, offers: free(t("home.highlights.freeFirstCv")) },
    ],
  };
}

export async function pricingStructuredData() {
  const { t, node } = await application("/tarifs");
  const offer = (name: string, cents: number) => ({
    "@type": "Offer",
    name,
    price: euros(cents),
    priceCurrency: "EUR",
  });
  return {
    "@context": "https://schema.org",
    ...node,
    offers: [
      free(t("home.highlights.freeFirstCv")),
      ...PLAN_TIERS.map((tier) => ({
        ...offer(t(`plans.names.${tier}`), PLANS[tier].monthlyPriceCents),
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: euros(PLANS[tier].monthlyPriceCents),
          priceCurrency: "EUR",
          billingDuration: "P1M",
        },
      })),
      offer(t("pricing.withoutSubscription.cvPro.title"), CV_PRO_PRICE_CENTS),
      ...CREDIT_PACKS.map((pack) =>
        offer(t("credits.count", { count: pack.credits }), pack.priceCents),
      ),
    ],
  };
}
