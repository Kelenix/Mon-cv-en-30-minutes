// Mesure d'audience SaasClair (ADR-056) : pages vues et provenance, sans cookie ni adresse IP.
// Sans empreinte d'e-mail (`data-identify="off"`) : rien n'est relié à un compte, ce qui garde la
// dispense de consentement (ADR-052). Script non chargé pour un robot ni pour un navigateur qui
// demande à ne pas être suivi (Do Not Track, Global Privacy Control), comme le cookie de
// provenance du site.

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
  document.head.appendChild(s);
})();`;
