# twoandahalvehahn – Website

Onepager des Podcasts twoandahalvehahn. Gehostet bei All-Inkl.

## So funktioniert's
Jede Änderung auf dem Branch `main` wird automatisch per FTP zu All-Inkl hochgeladen
(siehe `.github/workflows/deploy.yml`). Unter „Actions“ siehst du, ob der Upload geklappt hat.

## Einstellungen
- Spotify-Player: oben in `assets/main.js`
- Kontaktformular: `kontakt.php` (schickt an podcast@twoandahalvehahn.de, braucht PHP – läuft bei All-Inkl)
- Impressum: `impressum.html`
- Datenschutz: `datenschutz.html`

## Benötigte GitHub-Secrets
Settings → Secrets and variables → Actions:
- `FTP_SERVER` – z. B. `w0123456.kasserver.com`
- `FTP_USERNAME` – FTP-Benutzer aus dem KAS (am besten ein eigener, der nur auf den Website-Ordner zugreifen darf)
- `FTP_PASSWORD`
