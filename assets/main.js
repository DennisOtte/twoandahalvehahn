/* ===== Einstellungen ===== */
// Spotify-Show (aus eurem Embed-Code)
const SPOTIFY_EMBED = "https://open.spotify.com/embed/show/4mfvXHhAlaYaoSah3welQb?utm_source=generator&theme=0";

// Kontaktformular:
// Variante A (empfohlen): Formspree-Endpoint eintragen, z. B. "https://formspree.io/f/abcdwxyz"
const FORM_ENDPOINT = "";
// Variante B (Fallback, wenn FORM_ENDPOINT leer ist): öffnet das Mailprogramm des Besuchers
const KONTAKT_MAIL = "DEINE-MAIL@BEISPIEL.DE";
/* ========================= */

// Spotify-Player erst nach Klick laden (Datenschutz / Zwei-Klick-Lösung)
(function () {
  const box = document.getElementById("spotify-consent");
  const btn = document.getElementById("spotify-load");
  if (!box || !btn) return;

  function loadPlayer() {
    const iframe = document.createElement("iframe");
    iframe.src = SPOTIFY_EMBED;
    iframe.height = "352";
    iframe.title = "twoandahalvehahn auf Spotify";
    iframe.loading = "lazy";
    iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    box.replaceWith(iframe);
  }

  let remembered = false;
  try { remembered = localStorage.getItem("spotify-ok") === "1"; } catch (e) {}
  if (remembered) { loadPlayer(); return; }

  btn.addEventListener("click", function () {
    try { localStorage.setItem("spotify-ok", "1"); } catch (e) {}
    loadPlayer();
  });
})();

// Kontaktformular
(function () {
  const form = document.getElementById("kontakt-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = "Bitte fülle alle Felder aus und bestätige den Datenschutz-Hinweis.";
      return;
    }
    if (form._gotcha.value) return; // Spam-Bot

    const data = new FormData(form);

    if (!FORM_ENDPOINT) {
      const body = data.get("message") + "\n\n– " + data.get("name") + " (" + data.get("email") + ")";
      window.location.href = "mailto:" + KONTAKT_MAIL +
        "?subject=" + encodeURIComponent("Biertalk-Post von " + data.get("name")) +
        "&body=" + encodeURIComponent(body);
      return;
    }

    status.textContent = "Wird gesendet …";
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      status.textContent = "Danke! Deine Nachricht ist bei uns angekommen. Prost!";
    } catch (err) {
      status.textContent = "Das hat leider nicht geklappt. Versuch es bitte später nochmal.";
    }
  });
})();
