import { expect, type Page, test } from "@playwright/test";
import fr from "../../messages/fr.json";
import { expectNoAccessibilityViolations, signUp } from "./support/accounts";

// Bandeau « Mesure de provenance » et SaasClair (ADR-056, ADR-057). Le navigateur de test se
// déclare comme robot : ici, il se présente comme un visiteur ordinaire, et le script de SaasClair
// est remplacé par un double qui note les appels, sans rien envoyer.

const t = fr.measurement;

async function asVisitor(page: Page) {
  await page.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, "webdriver", {
      get: () => false,
    });
  });
  await page.route("https://saasclair.com/s.js", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      // Appels gardés pour la session de l'onglet : ils survivent aux changements de page.
      body: `window.saasclair = function (command, value) {
        var calls = JSON.parse(sessionStorage.getItem("appels-saasclair") || "[]");
        calls.push([command, value]);
        sessionStorage.setItem("appels-saasclair", JSON.stringify(calls));
      };`,
    }),
  );
}

const banner = (page: Page) =>
  page.getByRole("region", { name: t.title, exact: true });

const saasclairCalls = (page: Page) =>
  page.evaluate(
    () =>
      JSON.parse(sessionStorage.getItem("appels-saasclair") ?? "[]") as [
        string,
        string,
      ][],
  );

test.describe("Mesure de provenance (ADR-057)", () => {
  test("le bandeau propose Accepter et Refuser, garde le choix et se rouvre depuis le pied de page", async ({
    page,
  }) => {
    await asVisitor(page);
    await page.goto("/fr");

    await expect(banner(page)).toBeVisible();
    await expect(banner(page).getByRole("button")).toHaveText([
      t.refuse,
      t.accept,
    ]);
    await expectNoAccessibilityViolations(page);
    await banner(page).getByRole("button", { name: t.refuse }).click();
    await expect(banner(page)).toBeHidden();

    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(banner(page)).toBeHidden();

    await page
      .getByRole("contentinfo")
      .getByRole("button", { name: fr.ads.consent.manage })
      .click();
    await expect(banner(page)).toBeVisible();
  });

  test("sans accord, le compte n'est pas relié à sa provenance", async ({
    page,
  }) => {
    await asVisitor(page);
    await page.goto("/fr");
    await banner(page).getByRole("button", { name: t.refuse }).click();

    await signUp(page);
    await page.goto("/fr/cv");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await saasclairCalls(page)).toEqual([]);
  });

  test("avec accord, le compte est relié une seule fois à sa provenance", async ({
    page,
  }) => {
    await asVisitor(page);
    await page.goto("/fr");
    await banner(page).getByRole("button", { name: t.accept }).click();

    const email = await signUp(page);
    await expect
      .poll(() => saasclairCalls(page))
      .toEqual([["identify", email]]);

    // Pages suivantes : déjà relié dans ce navigateur, plus d'envoi.
    await page.goto("/fr/cv");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await saasclairCalls(page)).toEqual([["identify", email]]);
  });
});
