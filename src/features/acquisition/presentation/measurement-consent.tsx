"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import {
  measurementConsentStore,
  useMeasurementConsent,
} from "./measurement-consent-store";

declare global {
  interface Window {
    /** Défini par le script SaasClair une fois chargé (`SAASCLAIR_LOADER`). */
    saasclair?: (command: "identify", email: string) => void;
  }
}

/**
 * Bandeau « Mesure de provenance » (ADR-057) : « Accepter » et « Refuser » au même niveau. Il
 * s'ouvre en fondu à la première visite, puis tous les six mois, ou avec « Gérer les cookies ».
 */
export function MeasurementConsentBanner() {
  const t = useTranslations("measurement");
  const { open } = useMeasurementConsent();
  if (!open) return null;

  return (
    <section
      aria-labelledby="mesure-provenance"
      className="fixed inset-x-0 bottom-0 z-50 animate-in border-t border-border bg-background shadow-card-hover duration-300 fade-in"
    >
      <div className="container-page grid gap-4 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="grid gap-1">
          <h2 id="mesure-provenance" className="text-lg font-semibold">
            {t("title")}
          </h2>
          <p className="text-muted-foreground">
            {t("text")}{" "}
            <Link
              href="/cookies"
              className="font-medium text-primary-strong underline underline-offset-4"
            >
              {t("more")}
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => measurementConsentStore.choose("denied")}>
            {t("refuse")}
          </Button>
          <Button onClick={() => measurementConsentStore.choose("granted")}>
            {t("accept")}
          </Button>
        </div>
      </div>
    </section>
  );
}

/**
 * Avec l'accord du visiteur seulement : relie son compte à sa provenance dans SaasClair, une fois
 * par navigateur. SaasClair ne reçoit que l'empreinte SHA-256 de l'e-mail, calculée par son script.
 */
export function SaasClairIdentify({
  userId,
  email,
}: {
  userId: string;
  email: string;
}) {
  const { choice } = useMeasurementConsent();

  useEffect(() => {
    if (choice !== "granted") return;
    const key = `mon-cv-30s:saasclair-relie:${userId}`;
    try {
      if (localStorage.getItem(key)) return;
    } catch {
      return;
    }
    const identify = () => {
      // Script absent ou inactif (visiteur qui s'y oppose, poste local) : rien n'est envoyé.
      if (!window.saasclair) return;
      window.saasclair("identify", email);
      try {
        localStorage.setItem(key, "1");
      } catch {
        // Relié de nouveau à la prochaine page : sans conséquence.
      }
    };
    if (window.saasclair) {
      identify();
      return;
    }
    window.addEventListener("saasclair:ready", identify, { once: true });
    return () => window.removeEventListener("saasclair:ready", identify);
  }, [choice, userId, email]);

  return null;
}
