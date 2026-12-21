# Landing ENYA (`start.enya-app.com`)

Statyczna strona bez kroku budowania. Hosting: Cloudflare Pages, projekt `enya-landing`, domena
`start.enya-app.com` (decyzja 976). Aplikacja web zostaje na `enya-app.com`; przycisk "Zagraj" prowadzi tam z
parametrami `utm_*` i `miasto`.

## Zasady (decyzje 969, 975 e, 976)

- Bez animacji i ruchu (wymog zalozycielki), bez cookies, bez trackerow i bez banera zgody. Dodanie analityki
  albo piksela wymaga osobnej decyzji i banera zgody przed pierwszym zapisem na urzadzeniu.
- Zero placeholderow w nawiasach kwadratowych. Linki sklepow tylko z dzialajacym adresem (pusty adres ukrywa przycisk).
- Formularz partnerow nie ma serwera: otwiera gotowa wiadomosc do `kontakt@enya-app.com` (mailto).
- Regulamin i polityka prywatnosci: tymczasowo dokumenty aplikacji (`_redirects`), do czasu dokumentow prawnika (969 B2).
- Tresc strony nalezy do zalozycielki; ryzyka R1-R9 z przegladu 969 przyjela 2026-11-19 (975 e).

## Pliki

| Plik | Rola |
|---|---|
| `index.html` | strona (PL domyslnie, `?lang=en` po angielsku, `?miasto=` i `utm_*` przechodza do gry) |
| `assets/js/main.js` | `CONFIG` na gorze: `webUrl`, `appStoreUrl`, `playUrl`, `contactEmail`, `festive` |
| `assets/css/style.css`, `assets/fonts/`, `assets/img/` | wyglad, fonty lokalne (OFL), zdjecia Unsplash (`CREDITS.md`) |
| `_headers` | CSP, HSTS, nosniff, Permissions-Policy, cache; `noindex` na adresie `*.pages.dev` |
| `_redirects` | regulamin i polityka do dokumentow aplikacji; `/graj` do gry |
| `404.html`, `robots.txt`, `sitemap.xml` | strona bledu i indeksowanie |

## Bramka i wdrozenie

- `python3 scripts/check-landing.py landing` (CI, job bramek, i `npm run gates`).
- Paczka do wgrania: `bash scripts/pakuj-landing.sh` tworzy `landing-<sha>.zip` z drzewa commita (bez lokalnych zmian).
- Wgranie i domena: `docs/runbooks/landing.md`.

## Do zmiany w czasie

| Kiedy | Co |
|---|---|
| Google Play publicznie (okolo 2026-12-12, decyzja 971) | `CONFIG.playUrl` |
| App Store po zatwierdzeniu | `CONFIG.appStoreUrl` |
| dokumenty prawnika (969 B2) | wlasne `regulamin.html` i `polityka-prywatnosci.html`, usunac wpisy z `_redirects` |
| po 2027-01-31 (pilotaz przedluzony z 15.01) | `CONFIG.festive = false`, nowy przekaz (969 sek. 7) |
