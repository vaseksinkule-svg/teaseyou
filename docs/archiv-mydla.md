# Mýdla a balzámy v archivu

Od 2. 12. 2026 nejsou mýdla a balzámy na webu. Václav zatím neví, jak budou
pokračovat, tak se nic nemazalo natrvalo.

## Kde jsou

- **Větev `archiv/mydla`** na GitHubu je web přesně ve stavu před odebráním
  (commit `0d9b744`, „Ruční písmo, zaoblené karty a nové karty směsí (#53)“).
  Je tam všechno: stránka Mýdla a balzámy, sekce na úvodu, „Ze stejných
  surovin“ u detailu, odkazy u surovin, formulář „Dej mi vědět“, kresby
  mýdla a plechovky (SVG v `script.js` a `index.html`) a texty v cs, en a sk.
- **Administrace** (`admin/`) zůstala beze změny. Záložka Mýdla a balzámy
  dál ukazuje produkty a zájemce, jde je stáhnout do CSV i smazat.
- **Databáze**: tabulky `craft_products` a `craft_waitlist` i funkce
  `join_craft_waitlist()` zůstávají v `supabase/setup.sql`. Web je jen
  přestal používat.

## Co z webu zmizelo

- `index.html`: odkazy v menu, horní liště a patičce, sekce `#craft-home`
  na úvodu, `#detail-craft` u detailu, stránka `#craft-page`, SVG vzory
  `soap-*` a `tin-*`, řádek o `teaseyou_notify_email` a `teaseyou_notified`
  v tabulce Co si web pamatuje.
- `script.js`: vestavěné ukázky `BUILTIN_CRAFT`, načítání `craft_products`,
  vykreslení stránky, karet a formuláře, texty `nav_craft*` a `craft_*`.
- `i18n-sk.js`: slovenské texty `craft_*`.
- `style.css`: blok MÝDLA A BALZÁMY.
- `sitemap.xml`: adresy `?stranka=mydla`.

## Jak je vrátit

Nejjednodušší je vzít z archivní větve jednotlivé kusy kódu a vložit je zpět
(`git show archiv/mydla:script.js`, `git diff main archiv/mydla -- style.css`).
Celou větev zpátky nesluč, je v ní starší stav celého webu.

Před prodejem kosmetiky: posudek bezpečnosti, odpovědná osoba, notifikace
CPNP (nařízení (ES) č. 1223/2009). Viz `PRAVNI-KONTROLA.md`.
