# tools

Små nettverktøy samlet på én side: https://lundworks.github.io/tools/

| Verktøy | Adresse | Kilde |
|---|---|---|
| Pokerturnering (klokke og styring) | [/tools/poker/](https://lundworks.github.io/tools/poker/) | `poker/` |

## Oppbygning

- `index.html`: forsiden.
- `poker/`: pokerklokka. Ren HTML/JS. Lagrer i nettleseren og virker uten server.
- `server/poker/`: valgfri synk-server for å styre fra telefon og vise på flere skjermer samtidig. Kjøres på egen maskin, for eksempel Synology. Se `server/poker/README.md`.

Alt under rota publiseres med GitHub Pages fra `main`. Nytt verktøy: lag en mappe med en `index.html`, og legg til et kort på forsiden.
