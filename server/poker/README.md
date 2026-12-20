# Pokerturnering

Turneringsklokke og styring for pokerturneringer. Én enhet styrer, og storskjerm, telefoner og en skjerm på hvert bord følger med samtidig.

Appen ligger også på https://lundworks.github.io/tools/poker/. Der virker den på én enhet om gangen. Serveren under trengs bare for deling mellom flere skjermer.

I repoet `lundworks/tools`:

| Fil | Hva |
|---|---|
| `poker/` | Selve appen (én HTML-fil, skrifter, ikoner, manifest og service worker). Samme filer som GitHub Pages viser. |
| `server/poker/server.js` | Liten synk-server i Node.js, uten avhengigheter |
| `server/poker/docker-compose.yml` | Oppsett for Container Manager på Synology. Leser appen fra `../../poker`. |
| `server/poker/data/` | Her lagres turneringer og spillerbilder (lages automatisk, ikke i git) |

## 1. Installer på Synology

1. Installer **Container Manager** fra Pakkesenteret.
2. Kopier hele repoet til NAS-en, for eksempel `/volume1/docker/tools` (last ned som ZIP fra GitHub, eller `git clone`). Mappestrukturen må være som i repoet.
3. Åpne Container Manager → **Prosjekt** → **Opprett**.
   - Navn: `pokerturnering`
   - Sti: `/volume1/docker/tools/server/poker`
   - Kilde: «Bruk eksisterende docker-compose.yml»
4. Fullfør. Container Manager henter `node:22-alpine` og starter appen.
5. Test hjemme: åpne `http://<NAS-IP>:8090` i nettleseren.

Får du skrivefeil i loggen (`EACCES` i `data`), gi brukeren `Everyone` lese- og skrivetilgang til `data`-mappa i File Station, eller kjør `chmod 777 data` over SSH.

## 2. Gjør den tilgjengelig utenfor hjemmet

Telefonene på spillestedet må nå serveren over internett. Velg én av disse:

**A. Cloudflare Tunnel (anbefalt hvis domenet ligger hos Cloudflare).**
Gratis og uten åpne porter i ruteren. Opprett en tunnel i Cloudflare Zero Trust → Networks → Tunnels, kjør `cloudflared` som en container på NAS-en, og pek `poker.dittdomene.no` til `http://<NAS-IP>:8090`.

**B. Omvendt proxy i DSM.**
Kontrollpanel → Innloggingsportal → Avansert → **Omvendt proxy** → Opprett:
- Kilde: `HTTPS`, vertsnavn `poker.dittdomene.no`, port `443`
- Mål: `HTTP`, `localhost`, port `8090`

Lag sertifikat med Let's Encrypt under Kontrollpanel → Sikkerhet → Sertifikat, og videresend port 443 i ruteren til NAS-en. Dette åpner NAS-en mot internett: hold DSM oppdatert, slå på 2-trinns innlogging og ikke videresend port 5000/5001.

Bruk et eget **underdomene** (`poker.dittdomene.no`), ikke en undermappe som `dittdomene.no/poker`. Lenk til det fra nettsiden din.

HTTPS er nødvendig for at appen skal kunne installeres på Hjem-skjermen, holde skjermen våken og virke uten nett.

## 3. Bruk

- **Én enhet alene:** åpne siden. Turneringen lagres i nettleseren.
- **Flere enheter:** Admin → **Enheter** → **Start deling**. Du får QR-koder for:
  - **Styr fra telefon** – full styring. Del bare med de som skal styre.
  - **Storskjerm** – bare visning, til TV eller PC.
  - **Bordvisning** – én per bord, til en telefon eller et nettbrett på bordet.
- Trykk på storskjermen for hurtigknappene **Utslag**, **Rebuy** og **Add-on**.
- Appen foreslår flyttinger, bord som skal brytes og finalebordet. Du godtar med ett trykk, og flyttingen vises på alle skjermer.
- Legg til et bilde per spiller under **Spillere**. Det vises på storskjermen når spilleren ryker ut.

## 4. Personvern og lagring

- Ingen kontoer og ingen sporing. Appen henter ingenting fra andre nettsteder; skriftene ligger i `public/fonts`.
- Delte turneringer og bilder ligger i `data/` på NAS-en din og slettes automatisk etter 60 dager uten bruk (`ROOM_TTL_DAYS`).
- Alle med en visningslenke kan se turneringen, men ikke endre den. Styringsnøkkelen ligger bare i styringslenken.
- Eksporter turneringen under Innstillinger etter kvelden hvis du vil ta vare på den.

## 5. Oppdatere

Hent nyeste versjon av repoet (`git pull`, eller last ned ZIP og erstatt `poker/` og `server/poker/server.js`), og start prosjektet på nytt i Container Manager. `data/` beholdes.

## 6. Uten Docker

`node server.js` (Node 18 eller nyere). Miljøvariabler: `PORT` (8080), `DATA_DIR` (`./data`), `ROOM_TTL_DAYS` (60).
