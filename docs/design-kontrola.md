# Deník designu a přístupnosti

Vede ho kontrola designu a přístupnosti (skill `design-a-pristupnost`).
Aktualizuje se ve stejném PR jako změna vzhledu. Před každou kontrolou ho
přečti a ověř, jestli ještě odpovídá webu.

## Pravidla vzhledu

- **Paleta** (tokeny v `:root` ve `style.css`, tmavá varianta pod `body.dark`):
  - papír `#f7f5ef`;
  - inkoust `#1a1a18`;
  - lesní zelená `#3a5f3c`;
  - lístek `#87ab68`;
  - kraft `#d9c4a0`.

  Stíny jen z tokenů (`--shadow`, `--shadow-bar`).
- **Písma**:
  - Unbounded 600–700 jen na logo a krátké nadpisy;
  - Albert Sans 400–700 na text.

  Jiné řezy na webu nejsou.
- **Hierarchie**: na jednom pohledu je jedna hlavní akce. Vedlejší tlačítka jsou obrysová nebo textová, na zelené ploše `btn-cream-line`.
- **Sáčky** jsou rendery z Blenderu (`tools/rendery/`) a stín je přímo v obrázku. Platí pro ně:
  - v CSS se nenaklánějí, protože stín by se naklonil s nimi;
  - kontejner je neořezává, sáček je vždy vidět celý i se stínem.
- **Lepivé lišty dole** (mixér, Do košíku na telefonu):
  - jsou neprůhledné, pod nimi nesmí prosvítat text;
  - stránka má pod nimi `scroll-padding-bottom`, ať je klávesnice nezakryje (WCAG 2.4.11).
- **Animace** nesmí posouvat obsah do strany. Na telefonu by na chvíli rozšířily stránku a ta by zůstala oddálená. Používej průhlednost nebo svislý posun.
- **Karty směsí**: cena je dole v kartě, aby v řadě byla na jedné linii.
- **Česká typografie**: texty skládané v JS jdou přes `typo()`, která dá pevnou mezeru po jednopísmenných předložkách a spojkách. Ceny jdou přes `fmt()`, která dá pevnou mezeru před Kč. Právní stránky, které jsou v `index.html` natvrdo, upraví `typoStatic()`.
- **Prázdné stavy** ukazují skutečný prázdný sáček (`img/sacky-dno/prazdny`), ne čárkovaný obrys.
- **Dlouhé texty** (podmínky, zásady) mají řádek kolem 75 znaků (`max-width: 60ch`).

## Výtky Václava a co z nich plyne

- **Listopad 2026 (#47):**
  - text na počítači nebyl na středu → středy se měří v pixelech (`--mer`);
  - spodní lišta na telefonu byla zbytečná → žádné ovládací prvky bez jasného důvodu.
- **Listopad 2026 (#49):**
  - stín byl useknutý → průhledný obrázek ani kontejner nesmí stín uříznout;
  - sáčky byly „moc vymodelované“ → rendery mají texturu papíru;
  - stíny „neseděly“ → stín je v renderu, žádné CSS elipsy.
- **28. 11. 2026, „pořád to je nic moc“** → laťka je prémiový e-shop s čajem, ne „funguje to“.

## Vědomě přijaté odchylky

- Drobné písmo na dekorativních etiketách mýdel, plechovek a sáčků (`aria-hidden`). Je to ilustrace, informaci nenese.
- Vedlejší texty na kartách mají na telefonu 14 px (složení směsi, štítky).
- Odkaz „Přeskočit na obsah“ má 1 × 1 px, dokud nedostane zaměření.

## Poslední hodnocení

29. 11. 2026, celý web: 17 stránek, šířky 320–1920 px, světlý i tmavý režim, cs/en/sk. Známky 1–5, 5 = úroveň nejlepších e-shopů v oboru.

| Oblast | Před #50 | Po #50 |
|---|---|---|
| První dojem | 3 | 3 |
| Hierarchie | 3 | 4 |
| Typografie | 3 | 4 |
| Barva | 4 | 4 |
| Rozvržení a zarovnání | 3 | 4 |
| Prostor a rytmus | 4 | 4 |
| Obrázky a rendery | 3 | 4 |
| Komponenty | 3 | 4 |
| Obsah a mikrocopy | 4 | 4 |
| Důvěra a konverze | 4 | 4 |
| Mobilní ergonomie | 3 | 4 |
| Pohyb a odezva | 4 | 4 |
| Prémiovost celku | 3 | 3 |
| **Celkem** | **3,4** | **3,8** |

Co drží celek dole:

- Na webu nejsou žádné skutečné fotky (čaj v hrnku, sypaný čaj zblízka, ruce při míchání).
- Úvod skládá běžné bloky šablony pod sebou.
- 14 stejných kraftových sáčků na pastelových plochách působí jednotvárně.
