# tools

Små nettverktøy samlet på én side: https://lundworks.github.io/tools/

| Verktøy | Adresse | Kilde |
|---|---|---|
| Pokerturnering (klokke og styring) | [/tools/poker/](https://lundworks.github.io/tools/poker/) | `poker/` |
| Printfeil i 3D-print (feilsøking og Cura) | [/tools/printfeil/](https://lundworks.github.io/tools/printfeil/) | `printfeil/` |
| Bordkart (rom, bord og bordplassering) | [/tools/bordkart/](https://lundworks.github.io/tools/bordkart/) | `bordkart/` |
| Japanskreisen (læringsplan og kana-trener) | [/tools/japansk/](https://lundworks.github.io/tools/japansk/) | `japansk/` |
| Gitargrep (akkorder med lyd og søk) | [/tools/gitargrep/](https://lundworks.github.io/tools/gitargrep/) | `gitargrep/` |

| Rom og tid | Adresse | Kilde |
|---|---|---|
| Universets historie (interaktiv tidslinje) | [/tools/universet/](https://lundworks.github.io/tools/universet/) | `universet/` |
| Stjernens siste tid (stjernedød, sorte hull og romtid) | [/tools/stjernedod/](https://lundworks.github.io/tools/stjernedod/) | `stjernedod/` |
| Fart gjennom romtiden (relativitet) | [/tools/romtid/](https://lundworks.github.io/tools/romtid/) | `romtid/` |

| Spill | Adresse | Kilde |
|---|---|---|
| Kneika (bilspill med fysikk og oppgraderinger) | [/tools/games/kneika/](https://lundworks.github.io/tools/games/kneika/) | `games/kneika/` |
| Stabbur (fallende klosser) | [/tools/games/stabbur/](https://lundworks.github.io/tools/games/stabbur/) | `games/stabbur/` |
| Floken (pilpuslespill) | [/tools/games/floken/](https://lundworks.github.io/tools/games/floken/) | `games/floken/` |

## Oppbygning

- `index.html`: forsiden. Spill først, så verktøy, og «Rom og tid» lukket nederst. `#rom-og-tid` i adressen åpner den delen. Japanskreisen står ikke på forsiden.
- `forside/`: bilder fra verktøyene og skriftene til navnene på forsiden.
- `poker/`: pokerklokka. Ren HTML/JS. Lagrer i nettleseren og virker uten server.
- `romtid/`: interaktivt Epstein-diagram om spesiell relativitet. Én HTML-fil og egne skrifter, ingen server.
- `printfeil/`: animerte 3D-printfeil med Cura-innstillinger. Én HTML-fil, ingen server.
- `stjernedod/`: animasjon av en stjernes siste faser, fra heliumfusjon til hvit dverg, nøytronstjerne eller roterende sort hull, pluss teorier om universer født i sorte hull. Én HTML-fil og egne skrifter, ingen server.
- `universet/`: tidslinje med 13 epoker, fra den ukjente starten til fremtiden, med animert tegning, beregnet tid, temperatur og størrelse, åpne spørsmål og en egen del om Black Hole Stars. Én HTML-fil og egen skrift, ingen server.
- `bordkart/`: rom og saler med bord, deltakerliste (også innliming fra Excel), automatisk og manuell bordplassering, og utskrift av bordkart, navneliste, bordlister, bordkort, bordnummer og kjøkkenliste. «Finn plassen din»-skjerm for nettbrett ved inngangen. Én HTML-fil og egen skrift, ingen server. Lagrer i nettleseren og kan lagre/åpne arrangementet som fil.
- `japansk/`: læringsplan for japansk i fire nivåer (kana, N5, N4, N3) med avkrysning, fremgang som stasjoner opp Fuji og kana-trener. `japansk/n5/` er Grunnmur-kurset for Nivå 1 (JLPT N5): 13 leksjoner med grammatikk, eksempelsetninger, ord, kanji med furigana, øvinger og lesetekster, og det krysser av g3 og g4. `japansk/kana/` er kana-kurset for Nivå 0: 18 leksjoner med huskeregler, talesyntese, øvinger, ord, repetisjon med mellomrom, lesetekster og mestertest. Kurset krysser av stegene k1–k4 på planen (samme localStorage). To HTML-filer og egne skrifter (delmengder av Figtree og Zen Maru Gothic), ingen server. Lagrer fremgangen i nettleseren.
- `gitargrep/`: oppslag for gitargrep i standard stemming: 29 akkordtyper på 12 grunntoner, pluss vanlige grep med annen basstone. Viser alle plassene på halsen, spiller grepet med simulerte strenger og søker på akkordnavn, flere akkorder på rad og bånd (`x32010`). `data.js` lages av `kilde/bygg.mjs`, som kontrollregner hvert grep mot tonene i akkorden (grunnlag: chords-db, MIT). Ingen server.
- `games/`: spill, med egen del på forsiden. `games/index.html` sender videre dit.
- `games/kneika/`: bilspill med 2D-fysikk (Planck.js) og 3D-grafikk (three.js), sju baner (Lista, Heia, Vidda, Støperiet, Månen, Sola, Jupiter), ni kjøretøy, fire powerups, boost-felt og fem oppgraderinger. Kildekoden ligger i `src/`: `sim.js` har fysikk, baner, priser og inntekter, `bilde.js` har grafikken, `kjoretoy.js` har modellene av kjøretøyene, `element.js` har hindre og powerups, `spill.js` har menyer og styring. Etter endringer: `npm install && npm run bygg` i mappen lager `spill.js` på nytt. `?test` i adressen gir 10 millioner kr og egen lagring. Ingen server, lagrer i nettleseren.
- `games/stabbur/`: klossespill med 3D-grafikk (three.js), to spilltyper (Maraton og 40 linjer), hold, fem neste brikker, skyggebrikke, kombo, 20 startnivåer og toppliste i nettleseren. `src/motor.js` har reglene, `src/bilde.js` grafikken, `src/steder.js` bakgrunnene, `src/bot.js` demospilleren i menyen, `src/musikk.js` den egenskrevne 8-bit-låta som følger nivåtempoet og `src/spill.js` menyer, styring og lyd. Etter endringer: `npm install && npm run bygg` i mappen, og øk `?v=` i `index.html`.
- `games/floken/`: pilpuslespill med 20 baner. Én HTML-fil og egen skrift, ingen server. Lagrer fremgangen i nettleseren.
- `server/poker/`: valgfri synk-server for å styre fra telefon og vise på flere skjermer samtidig. Kjøres på egen maskin, for eksempel Synology. Se `server/poker/README.md`.

Alt under rota publiseres med GitHub Pages fra `main`. Nytt verktøy: lag en mappe med en `index.html`, og legg til en flate på forsiden, med bilde i `forside/`. Nytt spill: samme oppskrift, men mappen ligger under `games/` og flaten under «Spill». Sider om fysikk og kosmos har flaten under «Rom og tid».
