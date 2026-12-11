#!/usr/bin/env python3
"""Bramka landing-quality (decyzje 969, 975 e, 976): statyczny landing w `landing/` przed wdrozeniem.

Sprawdza bez sieci i bez paczek npm (Python standardowy):
  1. brak placeholderow w nawiasach kwadratowych w tekscie stron i w skrypcie (poza SVG i kodem),
  2. kazdy link i zasob lokalny istnieje; linki zewnetrzne tylko do dozwolonych hostow, wylacznie https,
  3. brak zasobow ladowanych z innych domen (src, link rel=stylesheet/preload/icon),
  4. brak animacji i ruchu w CSS (wymog zalozycielki, 975 e),
  5. `_headers` ma CSP bez zewnetrznych zrodel skryptow, HSTS i nosniff,
  6. brak trackerow (gtag, fbq, googletagmanager, facebook.net) bez osobnej decyzji,
  7. linki sklepow w CONFIG puste albo https do apps.apple.com / play.google.com.
Uzycie: python3 scripts/check-landing.py [katalog] ; kod 1 przy bledzie.
"""
from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

DOZWOLONE_HOSTY = {"enya-app.com", "start.enya-app.com", "apps.apple.com", "play.google.com"}
TRACKERY = re.compile(r"googletagmanager|connect\.facebook\.net|google-analytics|fbq\(\s*['\"]init|plausible\.io|umami", re.I)
RUCH = re.compile(r"@keyframes|animation\s*:|animation-name|transition\s*:|scroll-behavior\s*:\s*smooth", re.I)
PLACEHOLDER = re.compile(r"\[[^\]\n<>{}()=]{2,80}\]")


class Zbieracz(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.linki: list[tuple[str, str, str]] = []  # (tag, atrybut, wartosc)
        self.tekst: list[str] = []
        self._w_svg = 0
        self._w_kodzie = 0

    def handle_starttag(self, tag, attrs):
        if tag == "svg":
            self._w_svg += 1
        if tag in ("script", "style"):
            self._w_kodzie += 1
        for nazwa, wartosc in attrs:
            if nazwa in ("href", "src") and wartosc is not None:
                rel = dict(attrs).get("rel", "") or ""
                self.linki.append((tag + (":" + rel if rel else ""), nazwa, wartosc))
            if nazwa in ("alt", "aria-label", "title", "content") and wartosc:
                self.tekst.append(wartosc)

    def handle_endtag(self, tag):
        if tag == "svg" and self._w_svg:
            self._w_svg -= 1
        if tag in ("script", "style") and self._w_kodzie:
            self._w_kodzie -= 1

    def handle_data(self, data):
        if not self._w_svg and not self._w_kodzie:
            self.tekst.append(data)


def sprawdz(katalog: Path) -> list[str]:
    bledy: list[str] = []
    strony = sorted(katalog.glob("*.html"))
    if not (katalog / "index.html").is_file():
        return [f"{katalog}: brak index.html"]
    for strona in strony:
        rel = strona.relative_to(katalog)
        z = Zbieracz()
        z.feed(strona.read_text(encoding="utf-8"))
        for fragment in z.tekst:
            for m in PLACEHOLDER.finditer(fragment):
                bledy.append(f"{rel}: placeholder w tekscie: {m.group(0)}")
        for tag, atrybut, url in z.linki:
            czesci = urlsplit(url)
            if czesci.scheme in ("mailto", "tel"):
                if "[" in url:
                    bledy.append(f"{rel}: placeholder w linku {url}")
                continue
            if czesci.scheme == "http":
                bledy.append(f"{rel}: link bez https: {url}")
                continue
            if czesci.scheme == "https":
                if czesci.hostname not in DOZWOLONE_HOSTY:
                    bledy.append(f"{rel}: host spoza listy dozwolonych: {url}")
                if atrybut == "src" or tag.startswith("link:"):
                    if not tag.startswith("link:canonical"):
                        bledy.append(f"{rel}: zasob ladowany z zewnatrz: {url}")
                continue
            if czesci.scheme:
                bledy.append(f"{rel}: nieobslugiwany schemat: {url}")
                continue
            sciezka = czesci.path
            if not sciezka:
                continue  # sama kotwica
            cel = (katalog / sciezka.lstrip("/")) if sciezka.startswith("/") else (strona.parent / sciezka)
            if not cel.exists():
                bledy.append(f"{rel}: brak pliku dla {url}")
        if TRACKERY.search(strona.read_text(encoding="utf-8")):
            bledy.append(f"{rel}: tracker bez decyzji (969 sek. 7)")
    for css in katalog.rglob("*.css"):
        for nr, linia in enumerate(css.read_text(encoding="utf-8").splitlines(), 1):
            if RUCH.search(linia):
                bledy.append(f"{css.relative_to(katalog)}:{nr}: animacja albo ruch (975 e): {linia.strip()[:80]}")
    for js in katalog.rglob("*.js"):
        tekst = js.read_text(encoding="utf-8")
        if TRACKERY.search(re.sub(r"/\*.*?\*/", "", tekst, flags=re.S)):
            bledy.append(f"{js.relative_to(katalog)}: tracker bez decyzji (969 sek. 7)")
        for m in re.finditer(r"'([^'\n]*\[[^'\n]*\][^'\n]*)'", tekst):
            bez_selektorow = re.sub(r"\[(data-|aria-|name=|type=)[^\]]*\]", "", m.group(1))
            if PLACEHOLDER.search(bez_selektorow):
                bledy.append(f"{js.relative_to(katalog)}: placeholder w tekscie: {m.group(1)[:80]}")
        for klucz in ("appStoreUrl", "playUrl"):
            m = re.search(klucz + r":\s*'([^']*)'", tekst)
            if m and m.group(1):
                host = urlsplit(m.group(1)).hostname
                if not m.group(1).startswith("https://") or host not in ("apps.apple.com", "play.google.com"):
                    bledy.append(f"{js.relative_to(katalog)}: {klucz} musi byc pusty albo https do sklepu")
    naglowki = katalog / "_headers"
    if not naglowki.is_file():
        bledy.append("brak _headers")
    else:
        h = naglowki.read_text(encoding="utf-8")
        csp = re.search(r"Content-Security-Policy:\s*(.+)", h)
        if not csp:
            bledy.append("_headers: brak Content-Security-Policy")
        elif not re.search(r"script-src 'self'(;|$)", csp.group(1)):
            bledy.append("_headers: script-src musi byc dokladnie 'self'")
        for wymagany in ("Strict-Transport-Security", "X-Content-Type-Options: nosniff", "frame-ancestors 'none'"):
            if wymagany not in h:
                bledy.append(f"_headers: brak {wymagany}")
    return bledy


def main() -> int:
    katalog = Path(sys.argv[1] if len(sys.argv) > 1 else "landing")
    bledy = sprawdz(katalog)
    for b in bledy:
        print(f"check-landing: {b}")
    if bledy:
        print(f"check-landing: {len(bledy)} bledow")
        return 1
    print(f"check-landing: OK ({katalog})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
