// Mesure d'audience SaasClair (ADR-056) : pages vues et provenance, sans cookie ni adresse IP.
// Détection automatique des e-mails coupée (`data-identify="off"`) : un compte n'est relié à sa
// provenance qu'avec l'accord du bandeau « Mesure de provenance » (ADR-057). Script non chargé
// pour un robot ni pour un navigateur qui demande à ne pas être suivi (Do Not Track, Global
// Privacy Control), comme le cookie de provenance du site.

export const SAASCLAIR_ORIGIN = "https://saasclair.com";
const SAASCLAIR_SITE_ID = "71559784";

/** Script en ligne qui charge celui de SaasClair si le visiteur peut être compté. */
export const SAASCLAIR_LOADER = `(function () {
  var n = navigator;
  if (n.webdriver || n.globalPrivacyControl || n.doNotTrack === "1") return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "${SAASCLAIR_ORIGIN}/s.js";
  s.dataset.site = "${SAASCLAIR_SITE_ID}";
  s.dataset.identify = "off";
  s.onload = function () {
    window.dispatchEvent(new Event("saasclair:ready"));
  };
  document.head.appendChild(s);
})();`;
