import { useSyncExternalStore } from "react";

// Accord pour relier l'inscription et les paiements à leur provenance dans SaasClair (ADR-057) :
// gardé six mois dans le navigateur, puis redemandé (recommandation CNIL). Sans accord, SaasClair
// ne fait que la mesure d'audience dispensée de consentement (ADR-056).

export type MeasurementChoice = "granted" | "denied";
type State = { choice: MeasurementChoice | null; open: boolean };

const KEY = "mon-cv-30s:mesure-saasclair";
export const CHOICE_MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;
const SERVER_STATE: State = { choice: null, open: false };
let state: State | undefined;
const listeners = new Set<() => void>();

/** Choix gardé encore valable (moins de six mois), sinon null. */
export function readChoice(
  stored: string | null,
  now = Date.now(),
): MeasurementChoice | null {
  try {
    const { choice, at } = JSON.parse(stored ?? "null") ?? {};
    const valid = choice === "granted" || choice === "denied";
    return valid && typeof at === "number" && now - at < CHOICE_MAX_AGE_MS
      ? choice
      : null;
  } catch {
    return null;
  }
}

/**
 * SaasClair peut être chargé : mêmes conditions que `SAASCLAIR_LOADER` (pas de robot, ni de
 * demande « Do Not Track » ou « Global Privacy Control »). Sinon, aucun bandeau.
 */
function measurementAllowed() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return !(nav.webdriver || nav.globalPrivacyControl || nav.doNotTrack === "1");
}

function current(): State {
  if (!state) {
    let choice: MeasurementChoice | null = null;
    try {
      choice = readChoice(localStorage.getItem(KEY));
    } catch {
      // Stockage indisponible : le bandeau sera simplement reproposé.
    }
    state = { choice, open: choice === null && measurementAllowed() };
  }
  return state;
}

function update(next: State) {
  state = next;
  for (const listener of listeners) listener();
}

export const measurementConsentStore = {
  /** « Gérer les cookies » : rouvre le choix. */
  manage() {
    if (measurementAllowed()) update({ ...current(), open: true });
  },
  choose(choice: MeasurementChoice) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
    } catch {
      // Choix gardé pour la visite seulement.
    }
    update({ choice, open: false });
  },
};

export function useMeasurementConsent() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    current,
    () => SERVER_STATE,
  );
}
