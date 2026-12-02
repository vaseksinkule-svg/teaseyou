# Changelog

Co se na webu kdy změnilo. Nejnovější nahoře.
Tenhle projekt nemá verze `1.2.3` — je to jeden web, co se průběžně vyvíjí,
takže se řadí podle data.

## Nezveřejněno

### Klidnější barvy (2. 12. 2026)
- Karty „Odkud začneš?“, obrázky u směsí a dlaždice s potvorami mají jeden
  světlý kraft místo pastelových odstínů. Chvíle dne je u směsí jen text,
  bez barevných teček.
- Hlavní tlačítka jsou vždy zelená (na zeleném úvodu světlá se zeleným
  písmem), i v pruhu s kvízem.
- Rezavá je jen v ampersandu loga. Čísla v menu jsou šedá, ručně psané
  nadpisky a podtržení zelené, tah v úvodu kraftový, hvězdičky v pásu zelené.
- Tmavý režim: místo hnědých, vínových a olivových ploch jeden tmavý kraft.
- Patička je postavená z barev tmavého režimu, text má tři odstíny šedé.
- Ve `style.css` nejsou barvy natvrdo, jen proměnné v `:root` (výjimkou je
  tisk a QR kód, ty musí být černobílé).

### Můj účet (2. 12. 2026)
- V hlavičce je ikona účtu. Přihlášení je bez hesla: e-mail, pak kód nebo
  odkaz z e-mailu.
- V účtu jsou objednávky na tvůj e-mail se stavem (přijatá, zaplacená,
  odeslaná), uložené směsi na všech zařízeních a údaje, které se předvyplní
  v pokladně. Účet jde jedním tlačítkem zrušit.
- Moje objednávky a Uložené směsi jsou záložky v účtu, staré adresy fungují.
- Administrace: v Ochraně údajů je vidět účet k e-mailu a jde zrušit.
- Databáze: tabulky `customer_profiles` a `customer_blends`, funkce
  `my_orders()`, `delete_my_account()`, `admin_account_info()`,
  `admin_delete_account()`. Je potřeba znovu spustit `supabase/setup.sql`
  a nastavit e-maily (postup v `supabase/README.md`).
- Obchodní podmínky mají článek 10 o účtu (verze `2026-12-02`), zásady
  řádek Zákaznický účet.

### Bez mýdel (2. 12. 2026)
- Mýdla a balzámy jsou z webu pryč: z menu, úvodu, patičky, detailu směsi,
  stránky Suroviny i z mapy webu. Stará adresa `?stranka=mydla` vede na úvod.
- Web smaže z prohlížeče e-mail a výběr z formuláře „Dej mi vědět“.
- Všechno je uložené ve větvi `archiv/mydla`, postup návratu je
  v `docs/archiv-mydla.md`. Administrace a tabulky v databázi zůstávají.

### Ruční písmo a nové karty (2. 12. 2026)
- Pod nadpisem úvodu je ručně psané „…a dej jí jméno.“ s tahem pod ním,
  nad sekcemi krátké ručně psané nadpisky (tři cesty k šálku, každá se svou
  potvorou, od staré Moss, jak to funguje).
- Úvod, pás pod ním a pruh s kvízem jsou zaoblené karty, v zeleném úvodu
  je jemná pára.
- Karty směsí mají světlý panel se štítkem chvíle dne a zelenou šipkou.
- Velký nadpis Naše směsi a rozdělená hlavička u Odkud začneš.

### Nový úvod (2. 12. 2026)
- Pod úvodem je kraftový pás: mícháme až po objednání, až pět surovin,
  každá hotová směs má svou potvoru.
- Nová sekce „Odkud začneš?“ se třemi kartami: namíchat si vlastní,
  vybrat hotovou, nechat si poradit kvízem.
- Nová sekce „Z páry a lístků“ s mozaikou surovin a potvor a krátkým
  příběhem o staré Moss, odkaz na O nás.
- Menu je číslované (01–05), názvy směsí na kartách jsou v písmu loga.
- „Jak to funguje“ se jmenuje „Pět surovin. Jeden recept.“ a je níž.

### Nové jméno: Wisp & Moss (2. 12. 2026)
- Obchod se jmenuje Wisp & Moss (dřív Tease you): logo, titulky stránek,
  náhled pro sdílení, ikony, e-maily, administrace, etikety a právní texty.
  Adresa teaseyou.cz, e-mail a uložené košíky zůstávají.
- Každá hotová směs má na sáčku svou potvoru z páry a lístků, tištěnou
  přes kraft jednou tmavou barvou. Sáčky v polici, na úvodu, na detailu,
  v košíku, v kvízu i na stránce O nás. Potvory jsou zatím skici, finální
  kresby dodá Václav.
- Na stránce O nás je krátký příběh o staré Moss a jejích potvorách.
- Nový nadpis úvodu: „Namixuj si svoji směs.“ (sk „Namixuj si svoju zmes.“,
  en „Mix your own blend.“).
- Zvědavá potvora vykukuje z pruhu s kvízem, na stránce 404 a offline.
- Nová ikona webu (potvora s lístkem) a náhled pro sdílení
  (`og-image.jpg?v=5`), který skládá přímo web (`tools/og_obrazek.py`).
- Znak & v logu je z písma Fraunces (SIL OFL), na web jde jen ten jeden znak.

### Sáček z papíru a se skutečným stínem (27. 11. 2026)
- Sáček má kraftovou texturu: skvrnitost, vlákna, drobné tečky a matný
  povrch. Papír je jemně zmačkaný a na boku má přehyb, takže už nepůsobí
  jako hladký model. Pod etiketou a na zipu je zmačkání slabší.
- Stín pod sáčkem je vyrenderovaný v obrázku a sedí k natočenému sáčku.
  Kreslená elipsa pod ním zmizela (police, košík, pokladna, kvíz, vlastní
  směs).
- Nové rendery všech 14 směsí, prázdného sáčku i scén a nový náhled pro
  sdílení (`og-image.jpg?v=4`).

### Sáček s plochým dnem (27. 11. 2026)
- Všechny obrázky sáčku jsou nově kraftový sáček s plochým dnem a zipem
  (typ, který se bude objednávat u 22pack), místo doypacku: 14 hotových
  směsí, scény se surovinami na úvodu a na detailu, police, košík, kvíz
  a stránka O nás.
- Vlastní směs má stejný sáček jako render a web na něj kreslí etiketu
  se jménem a složením, takže vlastní a hotová směs vypadají stejně.
- Náhled pro sdílení (og-image) ukazuje nový sáček a dnešní text z úvodu.
- Sáček je natočený o 32° (je vidět bok a dno) a nasvícený jako první
  návrh. Etiketa vlastní směsi dostane stejnou perspektivu.
- Stín ve scénách plynule mizí, na zelené už není vidět okraj obrázku.
  Scéna na detailu je na telefonu uprostřed.
- Rendery jsou podle rozměrů od dodavatele. Až přijdou vzorky, tvar
  a barvu doladíme. Skripty: `tools/rendery/blender_dno.py`
  a `blender_dno_rendery.py`, výřezy `vyrez.py dno`.

### Na telefonu bez spodní navigace (27. 11. 2026)
- Spodní lišta (Domů, Namíchat, Směsi, Košík) zmizela. Zabírala kus obrazovky
  (na iPhonu ještě nad adresním řádkem Safari) a dvě položky vedly na stejnou
  stránku.
- Košík s počtem kusů je na telefonu vždycky vpravo nahoře v hlavičce.
- Výběr jazyka je na telefonu v menu (a dál v patičce), hlavička je tak jen
  menu, logo a košík. Na počítači se nic nemění.
- Dole na obrazovce je teď jen tlačítko akce dané stránky: v mixéru „Další“,
  na detailu „Do košíku“.

### Zarovnání na počítači (27. 11. 2026)
- Úvod: text vlevo je svisle uprostřed vedle sáčku a nad i pod obsahem
  zelené plochy je stejná mezera. Dřív text seděl níž než sáček.
  Na užším počítači (900–1099 px) je sáček menší a odkaz na kvíz je pod
  tlačítkem, aby se tlačítko nezalamovalo.
- Jak to funguje: popisky pod obrázky jsou všechny ve stejné výšce.
- Kvíz: otázky jsou ve sloupci uprostřed stránky, dřív byly posunuté doleva.
- Patička: spodní řádek (©, Mícháme v Česku, licence, jazyky) je ve stejných
  sloupcích jako odkazy nad ním.
- Detail směsi: rámeček s chutí je jen tak široký jako jeho text.

### Oprava: po nasazení se místo textů ukazovaly názvy klíčů (27. 11. 2026)
- Při první návštěvě po nasazení dostalo nové HTML starší `script.js`
  a `style.css` z cache. Místo textů se pak ukázaly názvy klíčů
  („promo_toggle“, „nav_shelf_short“) a spodní lišta měla staré rozložení.
- Styly a skripty mají teď v HTML adresu s verzí (`script.js?v=23`), takže
  nové HTML si vždycky stáhne i nový skript. Verzi podle `sw.js` dorovná
  `node tools/verze.js` (`--check` jen kontroluje).
- Pojistka: neznámý klíč se už nikdy neukáže, zůstane český text z HTML.
- Administrace: sdílené skripty (`../db.js`, `../recipe.js`, `../icons.js`)
  braly po nasazení starší verzi z cache webu, takže nová administrace mohla
  běžet se starým `db.js`. Mají teď verzi v adrese a service worker je pro
  administraci nebere z cache.
- `sw.js` verze v23.

### Přehlednější web na telefonu (26. 11. 2026)
- **Detail směsi:** pod obrázkem je hned název, cena vybrané velikosti,
  velikost a Do košíku. „Proč to funguje“, složení a příprava jsou až pod
  tlačítkem. Na telefonu je obrázek menší a dole je lišta se jménem, cenou
  a Do košíku, dokud hlavní tlačítko není vidět (místo spodní navigace).
- **Méně lišt:** akční lišta má na telefonu jen první větu (jeden řádek),
  spodní navigace má čtyři položky (Domů, Namíchat, Směsi, Košík) a košík
  v hlavičce je na telefonu jen tam, kde spodní navigace není. V pokladně
  není akční lišta ani spodní navigace.
- **Úvod:** u scény je jméno směsi a cena „od“. Mýdla a balzámy jsou až za
  častými otázkami.
- **Mixér:** v krocích 1–3 se jen vybírá, poměry se ladí až v posledním
  kroku. Velikost se vybírá jen jednou. U prémiových surovin je místo
  štítku „prémiová“ rovnou příplatek v Kč, štítek „špetka“ zmizel (říká to
  popis).
- **Košík:** slevový kód je sbalený pod „Mám slevový kód“ a u něj je
  zbytek akčního textu. Hotová směs má v košíku a pokladně render sáčku.
- **Suroviny:** „Taky v mýdlech a balzámech“ místo „Najdeš i v“.
- `sw.js` verze v22.

### Fotky všech surovin, scény hotových směsí a přepínač Sáček / Suroviny (25. 11. 2026)
- **Všech 25 surovin** má v kolečku makro záběr z Blenderu. Nově byliny,
  květy, ovoce a koření, tvary a barvy podle fotek, jak se prodávají do směsí:
  - heřmánek (žluté terče se scvrklými bílými lístky), meduňka, máta peprná
    a kadeřavá (nakrájený zmačkaný list), lípa (světlé listeny a kvítky)
  - jablko (kostičky s kouskem slupky), jahoda a malina (sušené mrazem),
    borůvka (tmavé vrásčité kuličky), šípek (lesklé červené slupky)
  - ibišek (tmavě vínový kalich), růže (zaprášeně růžové lístky),
    citronová tráva (rovně uříznuté proužky), levandule (šedofialová poupata)
  - fenykl (žebrované plody), kardamom (zelené tobolky a semínka),
    pomerančová a citronová kůra (kostičky se slupkou a bílou vrstvou)
- **Scény hotových směsí:** na úvodní stránce a na detailu je u všech 14
  hotových směsí sáček a před ním hromádky jejích surovin (Blender,
  `tools/rendery/blender_sceny.py`). Složení scény se bere ze stejných dat
  jako web.
- **Přepínač Sáček / Suroviny** na detailu a v mixéru: ukáže hromádky
  surovin vedle sebe s podílem, u hotové i vlastní směsi. Volba se nikam
  neukládá.
- `vyrez.py` má režimy `hromadka` (hromádka na průhledném pozadí, 480 × 320)
  a `scena` (čtverec 480 a 960 px). `sw.js` verze v21.

### Fotky čajů, zázvoru a skořice v kolečkách surovin (24. 11. 2026)
- **Zelený, bílý, oolong, rooibos, černý čaj, zázvor a skořice** mají
  v kolečku místo ikonky makro záběr z Blenderu. Černý čaj, zázvor a skořice
  jsou vymodelované znovu, aby k ostatním pasovaly.
- Tvary a barvy jsou podle fotek běžných sypaných čajů do směsí:
  - zelený jako China Sencha (ploché přeložené proužky, olivové)
  - černý jako Ceylon OP (zvlněné drátovité proužky, černohnědé)
  - bílý jako Pai Mu Tan (šedozelené listy a stříbřité pupeny)
  - oolong jako Tie Guan Yin (svinuté vrásčité kuličky se stonky)
  - rooibos (nasekané měděné jehličky), zázvor (béžové kousky),
    skořice (třísky kůry, venku tmavé, uvnitř světlejší)
- Hromádky staví `tools/rendery/blender_suroviny.py`, výřez dělá
  `tools/rendery/vyrez.py detail`.

### Rendery všech hotových směsí a etikety (23. 11. 2026)
- **Všech 14 hotových směsí** má místo kresleného sáčku render z Blenderu
  s novou etiketou. Deep Winter je vyrenderovaný znovu, aby vypadal stejně
  jako ostatní.
- **Etiketa hotové směsi:** pruh v barvě chvíle („Na zimu“, 100 g), jméno,
  název podle vyhlášky 187/2023 Sb. („Ochucený černý čaj“), popis, složení
  s procenty, příprava, datum míchání, šarže, minimální trvanlivost,
  skladování a kdo směs vyrobil.
- **Etiketa vlastní směsi:** krémová kartička jako recept s razítkem
  „Namícháno pro tebe“. Jméno je psané písmem Caveat (licence OFL). Na webu
  se zatím neukazuje, vlastní směs má dál kreslený sáček.
- Texty etiket generuje `tools/rendery/etikety.py` ze stejných dat jako
  informace o potravině na webu. Šablona je `tools/rendery/etiketa.html`,
  rendery dělá `tools/rendery/blender_sacky.py`.
- **Zázvor a skořice** mají v kolečku místo ikonky výřez z renderu.
- Dokud v administraci nejsou jméno a adresa prodávajícího, je na etiketě
  jen „Tease you · teaseyou.cz“. Po vyplnění se etikety i rendery
  přegenerují.

### První render sáčku (23. 11. 2026)
- **Deep Winter** má místo kresleného sáčku render z Blenderu, vyříznutý na
  průhledné pozadí. Ukáže se na úvodu, na kartě, v detailu, v kvízu i na
  stránce O nás. Detail pod ním píše „Ilustrační vizualizace balení 100 g“.
- Vlastní směsi mají dál kreslený sáček s živou etiketou. Render se ukáže jen
  u hotové směsi beze změn.
- **Černý čaj** má v kolečku místo ikonky výřez z renderu.
- Další rendery se přidají souborem do `img/sacky/` a řádkem v `POUCH_RENDERS`.

### Právní kontrola celého webu (22. 11. 2026)
- Nový deník právních rozhodnutí `docs/pravni-kontrola.md`: trh, osobní
  údaje a kde leží, třetí strany, cookies, právní stránky, výklad a otevřené
  body. Čte se před každou kontrolou a mění se ve stejném PR jako kód.
- `PRAVNI-KONTROLA.md`: doplněná měrná cena, zapečetěný sáček u odstoupení,
  „uklidňující“ u heřmánku a levandule a recenze podle DSA.
- Web samotný se nemění.

### Úvod a etiketa bez poskakování (12. 11. 2026)
- **Úvodní sáček:** při „Zamíchat jinak“ se už nic neposouvá. Popis
  a tlačítka jsou vždy na středu pod sáčkem a popis má místo na dva řádky.
  Dřív se u delšího popisu tlačítka přesunula pod text a sáček na počítači
  poskočil o 19 px.
- **Etiketa sáčku** má pevnou osnovu: jméno má vždy místo na dva řádky,
  čára pod ním je u každé směsi ve stejné výšce, suroviny začínají na
  stejném místě ve stejné velikosti (menší jen u pěti surovin) a gramáž je
  dole. Dlouhý název suroviny („Pomerančová kůra“) má o kousek menší písmo,
  ať je na jednom řádku. Dřív u některých směsí (třeba Sunday Paper,
  slovensky Morning Window) sjela gramáž až k okraji etikety a u dlouhého
  jména se spodek etikety mohl uříznout.
- Platí všude, kde je velký sáček: úvod, detail směsi, mixér, kvíz, O nás.

### Hotové směsi v2 (11. 11. 2026)
- **Osm nových směsí**, celkem čtrnáct: Sunday Paper, Desk Hours, Garden Party,
  Pink Hour, After Dinner, Quiet Street, Snowed In a Mint Condition. Všechny
  projdou stejnými pravidly receptury jako objednávka. Jsou to návrhy, před
  prodejem je namíchej a ochutnej.
- **Proč koupit hotovou:** každá směs má chvíli dne (ráno, odpoledne, večer,
  zima, léto), „Proč to funguje“ (jak si suroviny rozumí) a tip k přípravě
  (ledová verze, mléko, druhé zalití). Texty jdou upravit v administraci.
- Na etiketě sáčku je u hotových směsí barevný pruh podle chvíle dne. Nad
  směsmi je filtr podle chvíle a „Bez kofeinu“, detail ukazuje chvíli nad
  názvem a pod ním nejdřív další směsi na stejnou chvíli.
- **Kvíz** počítá, kolikrát odpovědi štítek vybraly, a přidá bonus za
  shodu s chvílí dne a ročním obdobím. Na všech 1024 kombinacích odpovědí
  vyjde každá ze 14 směsí (dřív jen šest původních).
- **Opravy:**
  - odkaz na směs při první návštěvě ukázal na sáčku „Moje směs“
    a do košíku nešlo nic, protože mixér na pozadí přepsal otevřenou směs
    (chyba byla i na ostrém webu);
  - ovocná směs bez vlastní přípravy ukazovala 90–95 °C a 3–4 minuty jako
    černý čaj, teď 100 °C a 8–10 minut, bylinná 100 °C a 5–7 minut;
  - „Přeskočit na obsah“ přepnul stránku a fokus skončil na nadpisu;
  - `setup.sql` vracel směsi smazané v administraci, teď výchozí směsi
    zakládá jen do prázdné tabulky.
- **`supabase/setup.sql`**: sloupce `blends.moment`, `story_*`, `tip_*`
  a jednorázové doplnění podle `settings.blends_seed_version`. Co pak
  změníš nebo smažeš, další běh nevrátí.

### Ikonky na střed (11. 11. 2026)
- Kresba ikonky sedí uprostřed kolečka. Dřív byl východ slunce a růže moc
  nízko, měsíc vlevo dole, váha a zázvor mimo střed. Každá ikonka má teď
  v `icons.js` (tabulka `SHIFT`) změřený posun doprostřed mezi střed obrysu
  a těžiště kresby. Platí všude, kde se ikonky kreslí, i v administraci.

### Průchod celým webem (11. 11. 2026)
- **Rychlejší načítání.** Písma mají jen řezy a písmena, která web používá
  (225 kB → 67 kB, vypadají stejně), skripty nebrzdí vykreslení a česká
  stránka se po načtení nepřepisuje. Lighthouse na telefonu, česky: výkon
  68 → 91, první vykreslení 4,9 s → 1,7 s (měřeno lokálně bez komprese).
- **Opravdové odkazy.** Menu, karty směsí, patička i tlačítka „Namíchat“ jsou
  odkazy s adresou: jdou otevřít v novém panelu a vidí je vyhledávač.
  Po přepnutí stránky dostane fokus její nadpis (klávesnice, čtečky), menu
  na telefonu drží fokus a zavře se klávesou Esc.
- **Nový model sáčku.** Svár s otvorem na zavěšení, zip, skládané dno, světlo
  zleva. Etiketa už nic neuřezává: dlouhý název suroviny se zalomí, dlouhé
  jméno směsi dostane menší písmo.
- **Chuť a kofein jednou větou** u každé směsi i u vlastní v mixéru
  („Chuť: zemitá, chladivá a jiskřivá. S kofeinem.“). Skládá se ze slov,
  která jsou u surovin v katalogu. Nad směsmi filtr s kofeinem / bez kofeinu.
- **Další směsi** pod detailem směsi. Stránka Suroviny má skok na skupinu.
- **Kvíz** se už neptá dvakrát na chuť (nově: jak čaj piješ, roční období),
  odpovědi mají ikonky. Důvod výběru už neříká „klid“ (zdravotní tvrzení).
- **O nás a Jak to děláme** mají obrázky: sáčky z nabídky a ikonky kroků.
- **Texty.** Všude „směs“ a „suroviny“, české pomlčky a uvozovky, pevné
  mezery za předložkami a před jednotkami, opravené „v Moje objednávky“,
  popisy směsí bez dlouhých pomlček („šálek“ místo „pohár“). Slovensky
  a anglicky totéž.
- **Opravy.** Stín na levém okraji stránky (zavřené menu), patička
  uprostřed krátkých stránek, uříznutá cena v liště mixéru na úzkém telefonu,
  prázdné „Jako v čaji:“ u balzámu, hlášky s emoji.
- `tools/sync-static.js` srovná české texty v `index.html` se slovníkem ve
  `script.js` (a s `--check` ohlásí rozdíl).
- **`supabase/setup.sql`**: jen nové popisy šesti hotových směsí; kde sis
  popis přepsal, zůstane tvůj.

### Přidáno (věci, které mají konkurenční e-shopy)
- **Tlačítko Zpět funguje.** Každá stránka a hotová směs má vlastní adresu
  (`?stranka=kviz`, `?smes=deep_winter`, jazyk `&lang=sk`). Zpět se vrátí i na
  místo, kde zákazník na úvodu byl. Titulky, popisy a jazykové verze pro
  Google, `sitemap.xml` se všemi stránkami a směsmi ve třech jazycích.
- **QR platba.** Po objednávce převodem web ukáže číslo účtu, částku,
  variabilní symbol a QR kód pro bankovní aplikaci (i v Moje objednávky).
  Účet se zadává v administraci (číslo účtu nebo IBAN, web ho zkontroluje).
- **Objednat znovu** v Moje objednávky: položky zpátky do košíku s dnešní
  cenou, co už nejde (vyprodané), vynechá.
- **Dárkové balení se vzkazem** v pokladně a **osobní odběr**. Obojí se
  zapíná a nastavuje v administraci, výchozí je vypnuto.
- **Recenze ověřené nákupem.** Hodnotit jde z Moje objednávky po odeslání
  (ověří se číslo objednávky a e-mail). Na web jdou po schválení
  v administraci, s průměrem na úvodu a u hotové směsi, s odpovědí obchodu
  a s informací, jak recenze ověřujeme.
- Administrace: záložka Recenze, u objednávky tlačítko **Napsat potvrzení
  objednávky** (hotový e-mail v jazyce zákazníka, u převodu s údaji k platbě),
  dárek a osobní odběr viditelně v detailu i v seznamu.
- Obchodní podmínky a zásady ochrany údajů doplněné o QR platbu, osobní
  odběr, dárek a recenze (znění z 9. 11. 2026).
- **Nákup: u každé suroviny, od koho ji koupit.** 41 nabídek podle sortimentu
  na webech dodavatelů (Herbona 19 surovin, čaje a kůry u Wollenhauptu,
  Alveusu a Zeleného Draka, u Wollenhauptu a Alveusu i čísla položek).
  Ceny prázdné, doplní se z ceníku. Poznámka u nabídky je vidět v seznamu.

### Změněno
- Máta klasnatá → **máta kadeřavá** (Herbona prodává kadeřavou). Název,
  složení na etiketě („máta kadeřavá (list)“, slovensky „mäta kučeravá“),
  popis směsi Open Air a balzámu. Kód suroviny zůstává `Spearmint`.

### Přidáno (slovenština a výběr jazyka)
- Výběr jazyka **CZ / SK / EN** v hlavičce a v patičce. Volba se pamatuje;
  bez ní web pozná jazyk z prohlížeče (slovenský prohlížeč dřív dostal angličtinu).
- Po přepnutí se web vrátí tam, kde zákazník byl: rozdělaná směs v mixéru
  (suroviny, díly, krok, název, velikost) i otevřená hotová směs zůstanou.
- Celý web slovensky (`i18n-sk.js`), včetně informací o potravině: „Ochutený
  zelený čaj“, složení „zelený čaj 60 %, mäta pieporná (list) 20 %…“.
- Slovenské názvy, popisy, chutě a složení surovin, popisy směsí, mýdla a lišta
  v administraci (prázdné = česky). Objednávka a zájemce si pamatují `sk`.
- Administrace u objednávky na Slovensko ukáže text na štítek slovensky.
- Obchodní podmínky, ochrana údajů, odstoupení a cookies zůstávají česky;
  ve slovenštině a angličtině mají nahoře poznámku, že jsou česky.
- Mapa Zásilkovny se otevře v jazyce webu a pro zemi z adresy.

### Opraveno (překlady)
- Anglický web ukazoval české názvy ve složení a druh čaje („Ochucený…“),
  teď „Flavoured green tea“, „green tea 60 %“. Upozornění na kofein u bylinného
  čaje s pravým čajem chybělo v angličtině.
- Popisky pro čtečky obrazovky, data a gramy podle jazyka; opravené anglické
  věty v úvodu, kvízu a FAQ; odstraněno 128 nepoužívaných překladů.
- Na nejužších telefonech se logo nedotýká výběru jazyka.

### Změněno (ikonky surovin)
- Místo barevných koleček s tečkami má každá surovina jednoduchou kreslenou
  ikonku (`icons.js`) na světlém podkladu v barvě suroviny: v mixéru, v panelu
  směsi, na etiketě sáčku, v encyklopedii, na detailu směsi i v adminu.
- Admin, Ingredience → **Ikonka**: nahraješ vlastní (PNG nebo SVG s průhledným
  pozadím). Uloží se jako PNG 512 px, nic se neořezává, SVG se převede na PNG.
  „Vrátit vestavěnou“ ji zase odebere. Nový sloupec `ingredients.icon_url`.
- Všechno kreslí jedna funkce (`ingIconHtml`), takže výměna platí všude najednou.

### Změněno (mixér: víc surovin, díly, gramy)
- V každém kroku jde vybrat víc věcí, dohromady až **5 surovin**. Klik už sám
  nepřeskočí na další krok; nepovinné kroky (příchuť, doplněk) jdou **přeskočit**.
- Nový panel **Tvoje směs**: ke každé surovině díly 1–3 (−/+), podíl v %, gramy
  pro vybranou velikost (50 / 100 / 250 g), pruh s poměrem, kolik šálků to dá
  a jestli je to podle vyhlášky ochucený, bylinný, nebo ovocný čaj.
- Hlídá limity z přílohy 1 vyhlášky 187/2023 Sb. (citronová a pomerančová kůra,
  citronová tráva, zázvor, skořice nejvýš 30 %). Levandule a kardamom jsou
  „špetka“ s pevnými 4 %. Směs bez druhu (žádná skupina přes polovinu) nejde
  objednat a mixér poradí, co změnit.
- **Prémiové suroviny** (bílý čaj, oolong, růže, jahody, maliny, kardamom) mají
  příplatek za 100 g podle toho, kolik jich v sáčku je. Částky se mění v adminu.
- Jeden výpočet receptury: `recipe.js` na webu i v adminu a stejný
  `recipe_eval()` v databázi; `place_order()` ho použije pro kontrolu i cenu
  a k objednávce uloží díly, procenta a gramy na míchání.
- Staré košíky, uložené směsi a sdílené odkazy fungují dál (díly 3 + 1 + 1).
- Rychlý start z hotové směsi v kroku 1 (směsi označené „Rychlá volba v mixéru“).
- Kvíz bere složení z hotových směsí v katalogu.
- Opraveno: jméno směsi ze sdíleného odkazu se v hlášce vykreslilo jako HTML.

### Změněno (sortiment, katalog v2)
- Suroviny podle toho, co jde běžně koupit u dodavatelů (Herbona, Wollenhaupt,
  Alveus, Zelený Drak) a co povoluje příloha 1 vyhlášky. Nově meduňka, lípa,
  jablko, ibišek, citronová tráva a fenykl; máta peprná je základ, „Pomeranč“
  a „Citron“ jsou poctivě kůra. Med, vanilka, kakao, kokos a kurkuma se skryly
  (zůstávají kvůli starým objednávkám).
- Hotové směsi mají nové složení s díly (Still Evening je teď bylinná bez
  kofeinu, Slow Tuesday ovocná).
- `setup.sql` převede katalog jednou (`settings.catalog_version` = 2), další běhy
  úpravy z administrace nepřepíšou. V Nákupu přibyli noví dodavatelé a suroviny.
- Admin: editor směsi s až 5 surovinami a díly a s kontrolou podle vyhlášky,
  příplatek u ingredience, gramy na míchání u objednávky, kalkulačka nákladů
  s díly. Pevná receptura 70/20/10 z nastavení zmizela.

### Změněno (náhled pro sdílení)
- Nový `og-image.jpg` podle současného designu: zelený pás, nadpis v Unbounded
  a dva sáčky přímo z webu. Starý `og-image.svg` (patkové písmo) pryč.
- Doplněné `og:image:width/height/alt`, `og:site_name`, `og:locale` a `twitter:image`;
  adresa obrázku má `?v=2`, ať sociální sítě nenechají v mezipaměti ten starý.

### Změněno (ikonky)
- Nové ikonky podle současného designu: „T“ z písma Unbounded. E-shop má zelený
  čtverec se světlým T, administrace kraft se tmavým T, aby šly odlišit v panelech.
- favicon.ico (16/32/48) pro Safari a starší prohlížeče, favicon.svg, ikonka pro
  iPhone (180 px), pro Android 192/512 px a maskovatelnou 512 px; staré SVG pryč.
- Stránka 404 bere styly a ikonky z kořene webu, ať funguje na jakékoli adrese.

### Změněno
- Zásady ochrany osobních údajů: databáze Supabase běží v Irsku (region eu-west-1).

### Přidáno (režim před spuštěním prodeje)
- Dokud prodej neběží, web ukazuje lištu **„Připravujeme spuštění“**, košík a pokladna
  objednat nedovolí a databáze (`place_order`) objednávku odmítne (`sales_closed`).
  Míchat a ukládat směsi jde dál.
- Administrace: v *Ceny a doprava* panel **Prodej** se spuštěním (opsat SPUSTIT)
  a zastavením, nahoře štítek *Prodej vypnutý* / *Prodej běží*.
- Databáze: `settings.sales_open` (výchozí vypnuto) a `sales_opened_at`. Zapnout jde
  jen s vyplněným jménem, IČO, adresou a e-mailem prodávajícího. Den prvního spuštění
  je v podmínkách jako „platné od“.
- Úkol v administraci: spustit prodej, až bude živnost, SZPI, e-mail a kontrola podmínek.

### Opraveno
- Obnova zálohy ze starší verze (bez nově přidaných sloupců) selhala na řádku
  nastavení. Teď se obnoví jen sloupce, které záloha má.

### Přidáno (noční záloha)
- **Noční záloha na GitHubu** (`.github/workflows/zaloha.yml`): každou noc databáze
  i fotky, zašifrované heslem (AES-256-GCM), uložené na 30 dní. Když selže, přijde e-mail.
- Databáze: `backup_snapshot()`, role `teaseyou_backup`, která umí jen zálohovat,
  a `reset_backup_password()` na nové náhodné heslo pro ni.
- Administrace otevře i noční zálohu: rovnou .zip z GitHubu, po zadání hesla.
- Zásady ochrany osobních údajů zmiňují noční zálohy u GitHubu (znění ze 7. 11. 2026).

### Opraveno
- Náhled obnovy spadl, když se během načítání vybral jiný soubor.

### Přidáno (ochrana před ztrátou dat)
- **Zálohy a koš** v administraci: stažení zálohy jedním kliknutím (databáze i fotky
  v jednom souboru), obnova se zkušebním náhledem a opsáním OBNOVIT, koš na 30 dní
  s informací, kdo co smazal.
- Upozornění, když záloha chybí nebo je starší než 7 dní.
- Štítek **Ostrý provoz** / **Testovací prostředí** v administraci (podle `config.js`).
- Smazání dodavatele či suroviny s nabídkami a produktu se zájemci chce opsat název.
- Databáze: koš, limit hromadného mazání, zákaz mazání objednávek, nastavení,
  odstoupení a žádostí, funkce pro zálohu a obnovu.
- `ZALOHY-A-OBNOVA.md`: všech 20 opatření a postup obnovy.

### Přidáno (kontrola podle checklistu)
- **Tlačítko „Odstoupit od smlouvy“** (zákon č. 159/2026 Sb., od 1. 1. 2027): na stránce
  Odstoupení i u každé objednávky v Moje objednávky, druhý krok „Potvrdit odstoupení od
  smlouvy“, hned potvrzení s datem a časem. V administraci nová záložka **Odstoupení**
  s připraveným potvrzovacím e-mailem a stavy.
- **Záložka Osobní údaje** v administraci: najde vše k e-mailu, stáhne kopii, smaže
  z upozornění a zapíše žádost (odpověď do měsíce).
- **Automatický úklid osobních údajů** při přihlášení do administrace podle lhůt v zásadách.
- U objednávky se ukládá **znění obchodních podmínek**, se kterým zákazník souhlasil.
- `PRAVNI-KONTROLA.md`: všech 35 bodů checklistu s českými předpisy a stavem.
- `THIRD-PARTY-LICENSES.txt` a odkaz v patičce (písma, ikony).
- Odkaz „Přeskočit na obsah“.

### Změněno (kontrola podle checklistu)
- Platba v pokladně není předvybraná (dobírka stojí víc, musí ji zvolit zákazník).
- Doprava je v pokladně před adresou. U výdejního místa Zásilkovny se adresa nechce.
- Věta o podmínkách je těsně nad tlačítkem Objednat a zaplatit.
- Zásady ochrany osobních údajů: pověřenec, odstoupení, žádosti, technické záznamy,
  přesné lhůty, zabezpečení, změny a znění. Podmínky popisují online odstoupení.
- Pryč nepodložená tvrzení: „500+ kombinací“, „certifikovaní dodavatelé“, „žádné šarže“,
  „bez umělých aromatizátorů“, „ve stejný den“, vymyšlený telefon ve strukturovaných datech.
  Termíny odeslání jsou „obvykle do 24 hodin“.
- Přístupnost: tlačítka ingrediencí a menu bez chybných rolí, lepší kontrast poznámky
  v úvodu, přehled zpracování údajů na telefonu jako karty.

### Přidáno (právní věci)
- **Obchodní podmínky, reklamace, ochrana osobních údajů a cookies** sepsané
  nanovo podle toho, jak e-shop opravdu funguje. Nová stránka **Odstoupení od
  smlouvy** se vzorovým formulářem (e-mail nebo tisk).
- **Údaje o prodávajícím** (jméno, IČO, sídlo, telefon, e-mail) se vyplňují
  v administraci a web je dosadí do podmínek, patičky i na etiketu. Dokud
  chybí, je vidět „[doplnit]“.
- **Informace o potravině** u každé směsi: na detailu, v posledním kroku
  mixéru a v košíku. Název podle vyhlášky 187/2023 Sb. (ochucený, bylinný
  nebo ovocný čaj), složení s procenty, alergeny, hmotnost, trvanlivost,
  skladování, příprava a výrobce. Levandule, kurkuma a kardamom nejvýš 5 %.
- **Úkoly v administraci** s úředními kroky před spuštěním prodeje.

### Změněno
- Tlačítko v pokladně je **„Objednat a zaplatit“** a nad ním je poučení, že
  směsi na míru nejde vrátit bez udání důvodu.
- **Příplatek za dobírku** se opravdu připočítá do ceny (dřív ho web jen
  sliboval). Výši nastavíš v administraci.
- **Platba kartou** zmizela z nabídky, dokud nebude napojená platební brána.
- **Písma** jsou uložená přímo na webu, nic se nenačítá z Googlu.
  **Mapa Zásilkovny** se stáhne až po kliknutí na výběr výdejního místa.
- FAQ: opravené odpovědi o alergenech, vracení a trvanlivosti.
- Stránka po objednávce už neslibuje potvrzovací e-mail, dokud se neposílá.

### Odebráno
- **Cookie lišta:** web nic nesleduje, takže souhlas není potřeba.
- **Přihlášení k newsletteru** v patičce: hlásilo „jsi přihlášený“, ale nic
  neukládalo.
- **Zdravotní tvrzení** (antioxidanty a podobně) z webu.
- Nepoužívané písmo Climate Crisis.

### Změněno (písma a úvod)
- **Nová písma na celém webu i v administraci:** nadpisy a logo v Unbounded,
  text v Albert Sans. Climate Crisis a Archivo jsou pryč.
- **Úvod celý v zelené:** nadpis „namíchej si“ je světlý na tmavě zeleném
  pásu přes celou šířku, sáček stojí pod ním. Zbytek stránky zůstává světlý.
- **Srovnaná horní lišta:** na počítači logo vlevo, menu uprostřed, ikony
  vpravo. Nadpisy na podstránkách jsou o něco menší a vyrovnané.
- Service worker v6, aby se nová písma načetla hned.

### Přidáno (nákup)
- **Záložka Nákup v administraci:** dodavatelé se stavem jednání
  (najít, osloveno, vzorky, testujeme, schválený, zamítnutý), suroviny
  s poznámkami a zdroji, nabídky s přepočtem na kilo a porovnáním,
  úkoly s termínem a kalkulačka nákladů a marže na sáček.
- Předvyplněné suroviny (24 z obchodu a 7 na mýdla a balzámy) a sedm tipů
  na dodavatele k prověření.
- Databáze: tabulky `purchase_*`, jen pro admina. Je potřeba znovu spustit
  `supabase/setup.sql`.

### Přidáno (mýdla a balzámy)
- **Mýdla a balzámy na rty** ze stejných surovin jako čaj: sekce na úvodní
  stránce, vlastní stránka a odkazy z ingrediencí („Najdeš i v“) i z detailu
  čaje („Ze stejných surovin“). Zatím se neprodávají, u každého jde nechat
  e-mail a dostat zprávu, až bude k mání.
- V administraci nová záložka Mýdla a balzámy: produkty s fotkou, barvou
  a surovinami z čajů, seznam zájemců s exportem do CSV.
- Databáze: tabulky `craft_products` a `craft_waitlist` a funkce
  `join_craft_waitlist()`. Je potřeba znovu spustit `supabase/setup.sql`.

### Změněno
- **Nový vzhled celého webu, hlavně na telefonu.** Značka zůstává (logo,
  barvy), písmo je nově jen Archivo: nadpisy široké a tučné jako potisk
  na obalu. Místo sklenice je všude kraftový sáček s etiketou, na které je
  jméno směsi a její složení.
- Mixér se ptá na jednu věc na obrazovce: základ, příchuť, doplněk a nakonec
  jméno a velikost. K vybranému základu ukáže, co se k němu hodí. Samostatná
  stránka se souhrnem odpadla, do košíku se jde rovnou z posledního kroku.
- Detail hotové směsi má rovnou vybraných 100 g a cenu na tlačítku.
- Košík má tlačítka − a + místo políčka s číslem, pokladna formulář
  s doplňováním adresy a vlastní kontrolou polí.
- Kvíz jde po otázkách s možností vrátit se zpět, výsledek ukáže sáček.
- Uložené směsi se otevřou v mixéru na posledním kroku. V encyklopedii
  ingrediencí tlačítko „Namíchat s tímhle“ ingredienci rovnou vybere.
- Z encyklopedie zmizely zdravotní přínosy (např. „detox“, „na spánek“).
  U potravin je v EU smí uvádět jen schválená tvrzení.

### Odstraněno
- `legacy.css` a starý vzhled.

### Přidáno
- **Databáze a administrace.** Ceny, ingredience, hotové směsi, fotky,
  doprava, slevové kódy a objednávky jsou v Supabase a mění se na `/admin/`
  — bez sahání do kódu. Návod v `supabase/README.md`.
- Objednávky se ukládají do databáze. Cenu počítá databáze z ceníku, takže
  podvržená cena z prohlížeče nic nezmění.
- Ingredience jde jedním přepínačem vyprodat. Na webu zůstane vidět, ale
  vybrat ani objednat nejde, a hotové směsi s ní dostanou upozornění.
- Fotky ingrediencí a hotových směsí.
- Web si pamatuje poslední nabídku z databáze. Když databáze neodpoví,
  jede z ní (nebo z vestavěných dat) dál.
- Soubory, které web potřebuje, i když je návštěvník nikdy neuvidí:
  `README.md`, `LICENSE`, `CHANGELOG.md`, `.gitignore`, `.editorconfig`,
  `humans.txt`, `.well-known/security.txt`, `CNAME`, `.nojekyll`.
- `offline.html` — pořádná stránka pro stav bez připojení.

### Opraveno
- **Objednávka se už nepotvrdí, když neodešla.** Odesílalo se stylem
  „vystřel a zapomeň": košík se vyprázdnil a konfety spustily bez ohledu na
  to, jestli Formspree objednávku přijal. Při výpadku sítě nebo vyčerpané
  kvótě zákazník viděl poděkování a majitel se o objednávce nedozvěděl.
  Nově se čeká na odpověď; při chybě zůstane košík plný a zobrazí se hláška.
- **Poškozený localStorage přestal zabíjet obchod.** Stačil jeden nevalidní
  zápis a web sice vykreslil stránku, ale košík i checkout tiše padaly na
  „Cannot access 'cart' before initialization". Zákazník nic nepoznal, jen
  mu nešlo nakoupit. Stav se teď načítá obranně a poškozená data se zahodí.
- **Sleva se ověřuje proti ceníku.** Sazba se brala z localStorage tak, jak
  tam ležela — kdokoliv si mohl v konzoli přepsat `rate` na 0.99 a objednat
  zboží za 597 Kč za necelých šest korun. Teď se z uloženého záznamu bere
  jen kód a sazba se dohledá v `PROMOS`.
- Překlep v promo kódu smazal už uplatněnou platnou slevu.
- Dvojklik na „Dokončit objednávku" mohl objednávku odeslat vícekrát.
- Nedodělaná platební brána vyprázdnila košík a skončila bez potvrzení
  i bez přesměrování. Dokud není napojená, objednávku zastaví nahlas.
- Do košíku se nedala vložit položka bez gramáže za 0 Kč (hlídalo to jen
  `disabled` na tlačítku).
- Cena dopravy zdarma se v české verzi zobrazovala jako „FREE".
- Ceny hotových směsí zůstávaly v anglické verzi česky („od 49 Kč").
- Popisky v checkoutu nebyly propojené s poli (`for`/`id`) — klik na popisek
  nezaostřil pole a čtečky obrazovky je nespárovaly.

### Změněno
- `FORMSPREE_ID` přesunut ke zbytku konfigurace na začátek souboru. Dřív byl
  zahrabaný uvnitř `submitOrder()`.
- Service worker přepsán. HTML se nově tahá vždycky ze sítě, takže po
  nasazení nikdo nezůstane viset na starém `script.js`. Statika jede
  stale-while-revalidate. Do POST requestů na Formspree ani do widgetu
  Packety už se nepleteme.
- Do precache přibylo lokální písmo a ikony — offline teď vypadá jako web,
  ne jako holý text.

## 2026-06-13

### Přidáno
- Sdílitelné odkazy na namíchaný blend.
- Rychlé presety v mixéru pro lidi, co nechtějí začínat od nuly.
- Kvíz rozšířen na 5 otázek. Nově ukazuje % shody, zdůvodnění výběru
  a druhý nejlepší tip.
- Na mobilu rozbalovací shrnutí mixu s kartami vybraných ingrediencí.

### Opraveno
- Popisky na skleničce se navzájem překrývaly.
- Doplněny chybějící popisy příchutí a doplňků.
- Tagy, párování a benefity přeloženy do češtiny — zbyly tam anglické.

## 2026-06-11 – 2026-06-12

### Přidáno
- Encyklopedie ingrediencí jako samostatná stránka.
- Spodní tabová navigace.
- Košík přežije zavření prohlížeče.
- Stránka o procesu výroby a šablona objednávkového e-mailu.
- PWA: manifest a service worker. Web jde nainstalovat na plochu.
- Výběr způsobu platby.

### Změněno
- Informace o ingredienci se ukazují rovnou u výběru — tooltip při najetí,
  detailní karty vedle skleničky. Samostatný info panel byl navíc, zmizel.
- Přechody mezi stránkami a vylepšený tmavý režim.

## 2026-06-05 – 2026-06-10

### Přidáno
- Právní stránky: obchodní podmínky, GDPR, cookies, reklamace, odstoupení.
- Odesílání objednávek přes Formspree.
- Výdejní místa Zásilkovny přes widget Packety.
- Kvíz na výběr čaje, animace, parallax, konfety po objednávce.
- Dvojjazyčné CS/EN rozhraní s detekcí jazyka prohlížeče.
- `robots.txt`, `sitemap.xml`, `og-image`, strukturovaná data pro Google.
- Stránka 404.
- Promo kódy, doprava zdarma nad limit, historie objednávek, validace formulářů.

### Změněno
- Ceny v korunách.
- Přepsané texty a popisy blendů, aby nezněly jako z generátoru.
- Číslované kroky v checkoutu.

### Opraveno
- Mobilní layout napříč všemi breakpointy.
- Tmavý režim: ceny, patička, prokliky.
- Umístění tlačítka Zpět na detailu produktu a na právních stránkách.
- Přetékající tabulka cookies na mobilu.

## 2026-03-06

- První verze. Jeden HTML soubor jménem `zkouska.html`.
