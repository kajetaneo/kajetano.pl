# kajetano.pl

Statyczna strona Kajetana Pilachowskiego (Kajetano) w Astro, hostowana za darmo na GitHub Pages.

## Gdzie co jest
- **Cała treść**: `src/content/site.json`. Teksty, liczby, usługi, portfolio, opinie, kontakt, social media i meta SEO. Prawie każda zmiana treści to edycja tylko tego pliku.
- **Wersja angielska** (`kajetano.pl/en/`): `src/content/site.en.json`, te same pola co `site.json`. Zmiana treści (nowy projekt, liczby, usługa) zwykle wymaga edycji **obu** plików. Teksty interfejsu (menu, stopka, przełącznik PL/EN) są w sekcjach `ui` i `lang`.
- **Zdjęcia**: `src/assets/img/`. W `site.json` podaje się samą nazwę pliku (np. `"image": "narwal-scena.jpg"`). Astro samo robi z nich AVIF/WebP w kilku rozmiarach. Nowe zdjęcie: wrzuć plik do folderu, wpisz nazwę i opis (`imageAlt`) w `site.json`.
- **Układ strony**: `src/components/Page.astro` (sekcje, wspólne dla PL i EN; `src/pages/index.astro` i `src/pages/en/index.astro` tylko podają treść), `src/layouts/Base.astro` (head, SEO, JSON-LD, favicony), `src/styles/global.css` (wygląd), `src/scripts/main.ts` (e-mail składany w JS, animacje, przełączanie zdjęć).
- **Pliki statyczne**: `public/` (favicony, `og.jpg` i `og-en.jpg` 1200×630, `robots.txt`, manifest). Obrazki do udostępniania generuje `bash scripts/og/render.sh` z szablonu `scripts/og/og.html` (po zmianie liczb na nich trzeba je wygenerować ponownie).
- **Gra Janusz Biznesu**: `public/janusz-biznesu/prywatnosc/index.html` (polityka prywatności, adres podany w sklepach i AdMob) i `public/app-ads.txt` (AdMob). Nie zmieniać adresów. Źródło tekstu: `~/Szwagropol/sklep/`.
- `_stara-strona/`: kopia mediów i HTML ze starego WordPressa. Nie trafia do repo (jest w `.gitignore`).

## Podgląd lokalnie
```bash
npm install      # tylko za pierwszym razem
npm run dev      # http://localhost:4321, odświeża się na żywo
npm run build && npm run preview   # wersja produkcyjna, http://localhost:4322
```

## Publikacja
`git push` na gałąź `main`. Workflow `.github/workflows/deploy.yml` buduje stronę i publikuje ją na GitHub Pages (ok. 1–2 min). Status: zakładka Actions w repo.

## Zasady
- Język polski, ton luźny, „peer-to-peer”.
- Analityka: Google Analytics 4 (`meta.gaId` w `site.json`) z Consent Mode, decyzja Kajetana z 21.12.2026. Domyślnie wszystko `denied`; ciasteczka `_ga` dopiero po „Akceptuję” na banerze (`src/scripts/consent.ts`, wybór w localStorage `kajetano-consent`). Stopka ma „Ustawienia ciasteczek” do zmiany decyzji, a polityka jest w sekcji `privacy` obu plików treści (strony `/prywatnosc/` i `/en/privacy/`). Żadnych innych trackerów ani ciasteczek reklamowych. Zmiana tego, co zbieramy, wymaga aktualizacji polityki.
- E-mail nie może być w HTML jako zwykły tekst: zostaje `data-u`/`data-d` + `js-mail` (fallback `kontakt(małpa)kajetano.pl`).
- Zachować tag weryfikacyjny Google (`meta.googleVerification` w `site.json`).
- Nie używać GIF-a z „The Office” ze starej strony (prawa autorskie).
- Po zmianach sprawdź `npm run build` (błąd = np. literówka w nazwie zdjęcia w `site.json`). Cel: Lighthouse 95+ w każdej kategorii.

## DNS i poczta (OVH)
- Domena `kajetano.pl` jest w OVH. Serwery DNS zostają w OVH.
- Strona: rekordy A/AAAA dla `kajetano.pl` na GitHub Pages i CNAME `www` → `kajetaneo.github.io`.
- **Nie ruszać rekordów MX, SPF ani innych TXT poczty.** Poczta `kontakt@kajetano.pl` jest na OVH E-mail Pro (opłacone do 1.06.2027). Ewentualna przeprowadzka na Zimbra Starter przed tą datą.
