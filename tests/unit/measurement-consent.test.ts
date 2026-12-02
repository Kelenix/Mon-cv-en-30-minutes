import { describe, expect, it } from "vitest";
import {
  CHOICE_MAX_AGE_MS,
  readChoice,
} from "@/features/acquisition/presentation/measurement-consent-store";

// Choix du bandeau « Mesure de provenance » (ADR-057) : gardé six mois, puis redemandé.
describe("choix de la mesure de provenance", () => {
  const now = Date.UTC(2026, 11, 2);
  const stored = (choice: string, at: number) => JSON.stringify({ choice, at });

  it("garde un choix de moins de six mois", () => {
    expect(readChoice(stored("granted", now - 1000), now)).toBe("granted");
    expect(readChoice(stored("denied", now - 1000), now)).toBe("denied");
  });

  it("redemande après six mois", () => {
    expect(readChoice(stored("granted", now - CHOICE_MAX_AGE_MS), now)).toBe(
      null,
    );
  });

  it("ignore un choix absent ou illisible", () => {
    expect(readChoice(null, now)).toBe(null);
    expect(readChoice("granted", now)).toBe(null);
    expect(readChoice(stored("peut-être", now), now)).toBe(null);
    expect(readChoice(JSON.stringify({ choice: "granted" }), now)).toBe(null);
  });
});
