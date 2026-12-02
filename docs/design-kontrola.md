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
- **Značka Wisp & Moss** (od prosince 2026, dřív Tease you):
  - logo je slovo „Wisp & Moss“ v Unbounded, znak & je Fraunces SemiBold Italic v rezavé `#b4652e` (`--rust`), na zelené a tmavé světlejší `#e9a07a`;
  - logo se píše vždy přes `<span class="wm">` (v JS `BRAND_HTML`), jinak ve flexu zmizí mezery kolem &;
  - interní klíče (`teaseyou_*`, `TEASEYOU_CONFIG`), doména a e-mail zůstávají, dokud nebude nová doména.
- **Písma**:
  - Unbounded 600–700 jen na logo a krátké nadpisy;
  - Albert Sans 400–700 na text;
  - Fraunces jen na znak & v logu (podmnožina `fonts/fraunces-amp-600-italic.woff2`).
  - Caveat 700 (`'Hand'`) jen na ručně psané řádky: řádek pod nadpisem úvodu a krátké nadpisky nad sekcemi (`.kicker`, rezavě), podtržení `.hand-u`. Je to stejné písmo jako jméno na etiketě vlastní směsi.

  Jiné řezy na webu nejsou.
- **Potvory** (styl podle inspirace Kofio): každá hotová směs má svou potvoru z páry a lístků v jedné barvě `#1f3a22`.
  - Na sáčku se tisknou přes kraft: `mix-blend-mode: multiply`, maska z obrysu renderu, bílá místa jsou „díry“, kterými prosvítá papír.
  - Perspektivu přední stěny počítá web z etikety (`POUCH_FACE_UV`), malá bílá etiketa hotové směsi má `POUCH_READY_UV`.
  - Soubory jsou `img/potvory/<slug>.svg` (poměr 4 : 7). Václavovy kresby z Affinity je jen nahradí.
  - Dekorativní potvory mimo sáček (pruh kvízu, 404, offline) jsou CSS maska s barvou z CSS, oči a pusa jsou skutečné díry. V tmavém režimu jsou kraftové.
  - Potvory jsou vždy `aria-hidden`, informaci nenesou.
- **Hierarchie**: na jednom pohledu je jedna hlavní akce. Vedlejší tlačítka jsou obrysová nebo textová, na zelené ploše `btn-cream-line`.
- **Sáčky** jsou rendery z Blenderu (`tools/rendery/`) a stín je přímo v obrázku. Staré rendery a scény mají na etiketě Tease you, proto teď všude jde prázdný sáček s potvorou a etiketou z webu (`SCENES_CURRENT = false`), dokud nebudou nové rendery. Platí pro ně:
  - v CSS se nenaklánějí, protože stín by se naklonil s nimi;
  - kontejner je neořezává, sáček je vždy vidět celý i se stínem.
- **Lepivé lišty dole** (mixér, Do košíku na telefonu):
  - jsou neprůhledné, pod nimi nesmí prosvítat text;
  - stránka má pod nimi `scroll-padding-bottom`, ať je klávesnice nezakryje (WCAG 2.4.11).
- **Animace** nesmí posouvat obsah do strany. Na telefonu by na chvíli rozšířily stránku a ta by zůstala oddálená. Používej průhlednost nebo svislý posun.
- **Karty směsí**: cena je dole v kartě, aby v řadě byla na jedné linii. Název směsi je v Unbounded 600.
- **Úvod** (od #52, inspirace webem Prager's, nic převzatého): zelený úvod, pod ním kraftový pás se třemi větami, karty „Odkud začneš?“ (mixér, hotové směsi, kvíz; celá karta je odkaz přes `::after`, zaměření kreslí karta přes `:has()`), Naše směsi, mozaika „Z páry a lístků“ (fotky surovin a potvory, `aria-hidden`), Pět surovin, recenze, kvíz, otázky.
- **Úvod, pás a kvíz jsou zaoblené karty** odsazené od kraje (8 px, na počítači 12 px). V zeleném úvodu je jemná pára (`img/para.svg`), pod ručně psaným řádkem tah (`img/podtrzeni.svg`, na světlém `podtrzeni-rez.svg`).
- **Karta směsi**: nahoře barevné pole se sáčkem, dole světlý panel se štítky (chvíle dne, bez kofeinu), názvem, složením, cenou a zelenou šipkou.
- **Můj účet** (od 2. 12. 2026, inspirace profilem na Prager's): ikona postavy v hlavičce vedle košíku, přihlášeného prozradí zelená tečka. Pod 360 px se ikona do hlavičky nevejde (logo by nebylo na středu), účet je tam jen v menu. Na stránce vlevo karta (přihlášení, nebo zvědavá potvora na kraftu jako avatar) a svislé záložky, na telefonu záložky jako vodorovné pilulky. Záložky jsou opravdové `tablist` se šipkami.
- **Mýdla a balzámy na webu nejsou** (od 2. 12. 2026). Kód je ve větvi `archiv/mydla`, viz `docs/archiv-mydla.md`.
- **Menu je číslované** (01, 02 …) přes CSS čítač. Čísla jsou ozdoba (`content: … / ""`), čtečka je nečte. Drobný rezavý text je vždy `--rust-ink` (#a9531f, v tmavém #f0a77d), ne `--rust`.
- **Nadpisy sekcí** jsou krátké a sebevědomé, klidně ve dvou větách („Pět surovin. Jeden recept.“).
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
- **Prosinec 2026, přejmenování na Wisp & Moss:** Tease you má dvojí význam, vyhledávání ukazovalo nevhodné stránky. Václav chce výrazný styl jako Kofio (tmavé potvory přes kraft), ne obyčejné zvíře ani „bezduchý“ jednoduchý maskot.
- **2. 12. 2026:** navržené palety (A–G) odmítl, barvy zůstávají. Jako inspiraci na úpravu webu dal web Prager's (kombucha), jen inspirace, žádná kopie.
- **2. 12. 2026:** mýdla a balzámy úplně pryč z webu, zatím neví, jak budou pokračovat. Uložené jsou ve větvi `archiv/mydla`.

## Vědomě přijaté odchylky

- Drobné písmo na dekorativních etiketách sáčků (`aria-hidden`). Je to ilustrace, informaci nenese.
- Vedlejší texty na kartách mají na telefonu 14 px (složení směsi, štítky).
- Odkaz „Přeskočit na obsah“ má 1 × 1 px, dokud nedostane zaměření.
- Pod 360 px není v hlavičce ikona účtu (logo by nebylo na středu), účet je v menu.
- Drobné texty v přihlášení (nápověda, odkaz na podmínky) mají na telefonu 13 px, stejně jako drobný text v pokladně.

## Poslední hodnocení

2. 12. 2026, Můj účet: účet odhlášený i přihlášený (všechny záložky), hlavička na 320/360/375/390, úvod, menu, pokladna, světlý i tmavý. axe 0, CLS 0. Známky stejné, komponenty a mobilní ergonomie drží (objednávky jsou na telefonu hned pod kartou účtu).

2. 12. 2026, bez mýdel: úvod, detail, suroviny, menu, patička, en, 320/390/1280, světlý i tmavý. Známky stejné. Úvod končí otázkami, menu má čtyři položky.

2. 12. 2026, ručně psané řádky a karty (#53): úvod, detail, en, sk, 320/390/1280, světlý i tmavý. Známky stejné, úvod má víc charakteru (ruční písmo, pára, karty). Řezů písma je 8 (přibyl Caveat).

2. 12. 2026, nový úvod (#52): úvod, menu, en úvod a detail, šířky 320/390/1280, světlý i tmavý režim. Známky zůstávají (první dojem 4, hierarchie 4, prémiovost 4). Úvod má víc rytmu a hned nabídne tři cesty, na 5 chybí skutečné fotky a finální kresby potvor.

2. 12. 2026, přejmenování (#51): úvod, detail, O nás, košík, menu, mýdla, en a sk, šířky 320/390/1280, světlý i tmavý režim. Ostatní oblasti beze změny proti #50.

| Oblast | Po #50 | Po #51 |
|---|---|---|
| První dojem | 3 | 4 |
| Obrázky a rendery | 4 | 4 |
| Prémiovost celku | 3 | 4 |

Posun dělají potvory: 14 sáčků už není jednotvárných a značka má vlastní tvář. Dole drží hlavně chybějící skutečné fotky a to, že potvory jsou zatím zástupné skici.

### Celý web 29. 11. 2026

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
- 14 stejných kraftových sáčků na pastelových plochách působí jednotvárně (od #51 je řeší potvory).
