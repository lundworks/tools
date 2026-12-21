# tools

Små nettverktøy samlet på én side: https://lundworks.github.io/tools/

| Verktøy | Adresse | Kilde |
|---|---|---|
| Pokerturnering (klokke og styring) | [/tools/poker/](https://lundworks.github.io/tools/poker/) | `poker/` |
| Fart gjennom romtiden (relativitet) | [/tools/romtid/](https://lundworks.github.io/tools/romtid/) | `romtid/` |
| Printfeil i 3D-print (feilsøking og Cura) | [/tools/printfeil/](https://lundworks.github.io/tools/printfeil/) | `printfeil/` |
| Stjernens siste tid (stjernedød, sorte hull og romtid) | [/tools/stjernedod/](https://lundworks.github.io/tools/stjernedod/) | `stjernedod/` |

## Oppbygning

- `index.html`: forsiden.
- `poker/`: pokerklokka. Ren HTML/JS. Lagrer i nettleseren og virker uten server.
- `romtid/`: interaktivt Epstein-diagram om spesiell relativitet. Én HTML-fil, ingen server.
- `printfeil/`: animerte 3D-printfeil med Cura-innstillinger. Én HTML-fil, ingen server.
- `stjernedod/`: animasjon av en stjernes siste faser, fra heliumfusjon til hvit dverg, nøytronstjerne eller roterende sort hull, pluss teorier om universer født i sorte hull. Én HTML-fil og egne skrifter, ingen server.
- `server/poker/`: valgfri synk-server for å styre fra telefon og vise på flere skjermer samtidig. Kjøres på egen maskin, for eksempel Synology. Se `server/poker/README.md`.

Alt under rota publiseres med GitHub Pages fra `main`. Nytt verktøy: lag en mappe med en `index.html`, og legg til et kort på forsiden.
