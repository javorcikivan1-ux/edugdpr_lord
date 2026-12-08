type ArticleBlock = string | string[] | { subheading: string } | { example: string } | { columns: string[]; rows: string[][] };

export const privacyLawArticle = {
  slug: 'novy-zakon-o-ochrane-osobnych-udajov',
  title: 'Nový zákon o ochrane osobných údajov',
  date: '8. 12. 2026',
  readTime: '15 minút',
  author: 'Mgr. Ivan Javorčík',
  image: '/blog/novy-zakon-o-ochrane-osobnych-udajov.png',
  imageAlt: 'Nový zákon o ochrane osobných údajov: cookies, oznamovanie zodpovednej osoby a nové povinnosti prevádzkovateľov',
  description: 'Nový zákon o ochrane osobných údajov od roku 2027 mení dozor nad cookies, oznamovanie zodpovedných osôb a kontroly. Prehľad zmien pre firmy a e-shopy.',
  excerpt: "Národná rada Slovenskej republiky schválila 2. decembra 2026 úplne nový zákon o ochrane osobných údajov, ktorý má od 1. januára 2027 nahradiť doterajší zákon č. 18/2018 Z. z. Zmeny sa dotknú podnikateľov, prevádzkovateľov e-shopov, zamestnávateľov, sprostredkovateľov osobných údajov aj orgánov verejnej moci.",
  intro: "Jednou z najvýznamnejších zmien pre podnikateľov pôsobiacich v online prostredí je **presun dozoru nad používaním cookies** pod Úrad na ochranu osobných údajov SR. Za porušenie pravidiel ich používania bude môcť úrad uložiť pokutu až do výšky **5 % celkového svetového ročného obratu**.\n\nZákon zároveň zavádza povinnosť **opätovného oznámenia zodpovednej osoby**, upravuje **pravidlá výkonu kontroly** a mení vnútroštátny právny rámec ochrany osobných údajov.",
  sections: [
  {
    "heading": "1. GDPR sa neruší. Ruší sa slovenský zákon č. 18/2018 Z. z.",
    "blocks": [
      "V súvislosti s prijatím nového zákona je potrebné rozlišovať medzi európskym nariadením GDPR a slovenským zákonom o ochrane osobných údajov. GDPR, teda nariadenie Európskeho parlamentu a Rady (EÚ) 2016/679, **zostáva naďalej priamo uplatniteľné** vo všetkých členských štátoch Európskej únie. Nový slovenský zákon ho nenahrádza.",
      "Doterajší zákon č. 18/2018 Z. z. obsahoval viaceré ustanovenia, ktoré sa obsahovo prekrývali so samotným nariadením GDPR. Nová právna úprava má toto prekrývanie obmedziť a sústrediť sa predovšetkým na oblasti, v ktorých je potrebná vnútroštátna právna úprava.",
      "Podľa § 56 nového zákona sa zrušuje:",
      [
        "**zákon č. 18/2018 Z. z. o ochrane osobných údajov**.",
        "vyhláška č. 158/2018 Z. z. o postupe pri posudzovaní vplyvu na ochranu osobných údajov."
      ],
      "Naďalej však zostávajú zachované povinnosti vyplývajúce priamo z GDPR, najmä:",
      [
        "zabezpečenie zákonného právneho základu spracúvania.",
        "plnenie informačnej povinnosti.",
        "vedenie záznamov o spracovateľských činnostiach, ak sa táto povinnosť na subjekt vzťahuje.",
        "uzatváranie sprostredkovateľských zmlúv.",
        "prijímanie primeraných bezpečnostných opatrení.",
        "vybavovanie žiadostí dotknutých osôb.",
        "oznamovanie porušení ochrany osobných údajov za podmienok stanovených GDPR."
      ],
      "Ak má spoločnosť správne nastavené spracúvanie osobných údajov podľa GDPR, prijatie nového slovenského zákona neznamená, že všetky jej doterajšie opatrenia prestávajú byť použiteľné. Znamená však, že ich súlad s novou vnútroštátnou právnou úpravou bude potrebné preveriť."
    ]
  },
  {
    "heading": "2. Cookies bude od roku 2027 kontrolovať Úrad na ochranu osobných údajov",
    "blocks": [
      "Pre prevádzkovateľov e-shopov, webových stránok, mobilných aplikácií a online služieb ide pravdepodobne o najvýznamnejšiu praktickú zmenu.",
      "Pravidlá ukladania informácií do koncových zariadení používateľov boli doteraz upravené najmä v § 109 ods. 8 zákona č. 452/2021 Z. z. o elektronických komunikáciách. Nový zákon toto ustanovenie vypúšťa a predmetnú problematiku presúva do **§ 15 zákona o ochrane osobných údajov**.",
      "Od 1. januára 2027 má dozor nad dodržiavaním týchto pravidiel prejsť z Úradu pre reguláciu elektronických komunikácií a poštových služieb **na Úrad na ochranu osobných údajov SR**. V praxi to znamená, že jeden dozorný orgán bude môcť posudzovať nielen zákonnosť spracúvania osobných údajov získaných prostredníctvom webovej stránky, ale aj samotné ukladanie informácií do zariadenia návštevníka a získavanie prístupu k nim.",
      "Dôležité je, že § 15 sa nevzťahuje výlučne na klasické cookies. Podľa spôsobu fungovania konkrétnej technológie sa môže týkať aj:",
      [
        "marketingových a analytických nástrojov.",
        "reklamných pixelov.",
        "identifikátorov zariadení.",
        "lokálneho úložiska prehliadača.",
        "ďalších technológií využívajúcich informácie uložené v koncovom zariadení používateľa."
      ],
      "Právna úprava sa pritom neobmedzuje iba na zariadenia fyzických osôb. § 15 výslovne pracuje aj s **používateľom, ktorým je právnická osoba**. Skutočnosť, že webová stránka je určená výlučne pre podnikateľov alebo funguje v režime B2B, preto sama osebe neznamená, že sa na ňu pravidlá používania cookies nevzťahujú."
    ]
  },
  {
    "heading": "3. Nestačí mať cookie lištu. Rozhodujúce je, čo web robí pred udelením súhlasu",
    "blocks": [
      "Podľa § 15 ods. 1 nového zákona je ukladanie informácií do koncového zariadenia používateľa alebo získavanie prístupu k informáciám uloženým v tomto zariadení v zásade možné iba na základe **vopred udeleného súhlasu**.",
      "Zákon zachováva výnimky najmä pre technické úkony, ktorých jediným účelom je prenos alebo uľahčenie prenosu správy prostredníctvom siete, a pre úkony, ktoré sú bezpodmienečne potrebné na poskytnutie služby výslovne požadovanej používateľom. V prostredí e-shopu môže ísť napríklad o **technicky nevyhnutné cookies** zabezpečujúce fungovanie nákupného košíka alebo prihlásenie do zákazníckeho účtu.",
      "Marketingové a bežné analytické cookies však spravidla nemožno považovať za nevyhnutné iba preto, že ich podnikateľ potrebuje na vyhodnocovanie návštevnosti alebo efektivity reklamy.",
      {
        "example": "Predstavme si e-shop, ktorý používa Google Analytics, Meta Pixel a reklamné nástroje Google Ads. Po otvorení stránky sa návštevníkovi zobrazí cookie lišta s možnosťou prijatia alebo odmietnutia cookies. Marketingové skripty sa však spustia **ešte predtým, ako návštevník vykoná akúkoľvek voľbu**."
      },
      "Takýto e-shop môže porušovať pravidlá používania cookies napriek tomu, že má profesionálne vyzerajúcu cookie lištu aj samostatný dokument o používaní cookies. Problém totiž nie je vo vzhľade lišty. Problém je v technickom fungovaní webovej stránky.",
      "Podľa § 15 ods. 3 musí byť súhlas udelený v súlade s čl. 4 ods. 11 a čl. 7 GDPR, a to na základe vopred poskytnutých informácií o ukladaní informácií alebo získavaní prístupu k nim. Prevádzkovateľ webovej stránky by preto mal preveriť najmä:",
      [
        "či sa technológie vyžadujúce súhlas nespúšťajú pred jeho udelením.",
        "či má návštevník reálnu možnosť odmietnuť nepovinné cookies.",
        "či sú jednotlivé účely používania cookies dostatočne vysvetlené.",
        "či nie sú nepovinné kategórie vopred označené ako povolené.",
        "či je možné súhlas jednoducho odvolať.",
        "či je prevádzkovateľ schopný udelenie súhlasu **preukázať**.",
        "či dokumentácia zodpovedá skutočne používaným technológiám."
      ],
      "Tieto požiadavky nie sú všetky nové. Povinnosť získavať platný súhlas existovala už podľa doterajších predpisov. Nový zákon však mení dozorný orgán a sankčný režim, v rámci ktorého sa bude ich dodržiavanie posudzovať."
    ]
  },
  {
    "heading": "4. Za nesprávne používanie cookies bude hroziť pokuta až do výšky 5 % obratu",
    "blocks": [
      "Nový zákon zavádza osobitný sankčný rámec za porušenie pravidiel podľa § 15. Úrad na ochranu osobných údajov bude môcť za porušenie týchto pravidiel uložiť pokutu **od 200 eur až do výšky 5 % celkového svetového ročného obratu** za predchádzajúci účtovný rok.",
      "Pre lepšiu predstavu môže 5 % obratu predstavovať:",
      {
        "columns": [
          "Ročný obrat",
          "5 % ročného obratu"
        ],
        "rows": [
          [
            "100 000 €",
            "5 000 €"
          ],
          [
            "250 000 €",
            "12 500 €"
          ],
          [
            "500 000 €",
            "25 000 €"
          ],
          [
            "1 000 000 €",
            "50 000 €"
          ],
          [
            "5 000 000 €",
            "250 000 €"
          ],
          [
            "10 000 000 €",
            "500 000 €"
          ]
        ]
      },
      "Ide o ilustráciu hornej percentuálnej hranice, nie o automatickú výšku pokuty za nesprávne nastavenú cookie lištu.",
      "Osobitne je potrebné rozlišovať medzi sankciami za porušenie pravidiel ukladania informácií do koncového zariadenia a sankciami za porušenie samotného nariadenia GDPR. Podľa čl. 83 GDPR môžu pri najzávažnejších porušeniach pokuty dosiahnuť až **20 miliónov eur alebo 4 %** celkového svetového ročného obratu podniku za predchádzajúci účtovný rok podľa toho, ktorá suma je vyššia.",
      "Nová hranica 5 % preto neznamená, že sa všeobecná maximálna pokuta podľa GDPR zvyšuje zo 4 % na 5 %. Ide o osobitný sankčný režim pre porušenie pravidiel podľa slovenského zákona.",
      "Pre prevádzkovateľov e-shopov je preto vhodné venovať pozornosť nielen textovému obsahu cookie lišty, ale aj nezávislej technickej kontrole jej fungovania."
    ]
  },
  {
    "heading": "5. Zodpovednú osobu bude potrebné oznámiť znova, aj keď už bola úradu oznámená",
    "blocks": [
      "Ďalšou významnou zmenou je evidencia zodpovedných osôb podľa § 5 nového zákona. Zodpovedná osoba, označovaná aj ako DPO (Data Protection Officer), plní úlohy v oblasti monitorovania dodržiavania pravidiel ochrany osobných údajov, poskytovania poradenstva a spolupráce s dozorným orgánom.",
      "Povinnosť určiť zodpovednú osobu naďalej vyplýva najmä z čl. 37 GDPR. Nový zákon v § 5 ods. 1 zároveň výslovne zahŕňa subjekty zriadené zákonom, ktorým zákon alebo osobitný predpis zveruje plnenie úloh vo verejnom záujme alebo výkon verejnej moci.",
      "Najdôležitejšia zmena pre existujúcich prevádzkovateľov a sprostredkovateľov sa však nachádza v prechodných ustanoveniach. Podľa § 55 ods. 6 musia subjekty, ktoré spĺňajú podmienky na určenie zodpovednej osoby, oznámiť nimi určenú zodpovednú osobu **do troch mesiacov od účinnosti nového zákona**. Táto povinnosť sa vzťahuje aj na subjekty, ktoré svoju zodpovednú osobu **oznámili už podľa doterajšieho zákona**. Predchádzajúce oznámenie teda nebude postačovať na splnenie novej oznamovacej povinnosti.",
      "Podľa § 5 ods. 3 sa do evidencie oznamujú najmä:",
      [
        "identifikačné údaje prevádzkovateľa alebo sprostredkovateľa.",
        "identifikačné a kontaktné údaje zodpovednej osoby.",
        "dátum určenia zodpovednej osoby.",
        "pri zodpovednej osobe, ktorá je právnickou osobou, aj údaje o zamestnancovi poverenom plnením jej úloh.",
        "zmeny identifikačných a kontaktných údajov.",
        "zrušenie určenia zodpovednej osoby."
      ],
      "Oznámenie sa podľa § 5 ods. 4 vykonáva **prostredníctvom elektronickej schránky úradu** alebo v listinnej podobe prostredníctvom formulára, ktorého vzor úrad zverejní na svojom webovom sídle. Úrad následne vykoná zápis, zmenu alebo výmaz údajov v lehote **do 15 dní** od doručenia oznámenia a informuje o tom príslušný subjekt.",
      "Nejde však o zavedenie povinnosti mať zodpovednú osobu pre každého podnikateľa. Bežný malý e-shop alebo účtovná spoločnosť nemusí automaticky určovať zodpovednú osobu iba preto, že spracúva osobné údaje svojich zákazníkov. Rozhodujúce sú podmienky podľa čl. 37 GDPR a príslušných ustanovení slovenského zákona."
    ]
  },
  {
    "heading": "6. Zamestnávatelia by mali preveriť zverejňovanie osobných údajov zamestnancov",
    "blocks": [
      "Podľa § 8 nového zákona môže zamestnávateľ poskytovať alebo zverejňovať vybrané osobné údaje zamestnanca, ak je to **nevyhnutné v súvislosti s plnením jeho pracovných, služobných alebo funkčných povinností**.",
      "Ide napríklad o:",
      [
        "titul, meno a priezvisko.",
        "pracovné alebo funkčné zaradenie.",
        "odborný útvar.",
        "miesto výkonu práce.",
        "telefónne číslo na pracovisko.",
        "pracovnú e-mailovú adresu.",
        "identifikačné údaje zamestnávateľa."
      ],
      "Poskytovanie alebo zverejňovanie týchto údajov nesmie narušiť vážnosť, dôstojnosť a bezpečnosť zamestnanca.",
      "Obdobná právna úprava existovala už v § 78 ods. 3 zákona č. 18/2018 Z. z. Nejde teda o úplne nové oprávnenie zamestnávateľa. Nový zákon však v § 55 ods. 7 výslovne stanovuje **trojmesačnú lehotu** na zosúladenie spracúvania osobných údajov s osobitnými podmienkami podľa § 6 až 10. Zamestnávatelia by preto mali preveriť najmä verejné zoznamy zamestnancov, kontaktné stránky, profily členov tímu a ďalšie spôsoby zverejňovania údajov.",
      "Ak spoločnosť na svojej webovej stránke zverejňuje meno, pracovnú pozíciu a pracovný e-mail obchodného zástupcu, môže ísť o spracúvanie nevyhnutné na plnenie jeho pracovných povinností.",
      "Ak však zverejňuje aj jeho **súkromné telefónne číslo**, dátum narodenia, fotografiu alebo ďalšie osobné informácie, nemôže automaticky predpokladať, že všetky tieto údaje sú pokryté oprávnením podľa § 8. Pri údajoch nad rámec tohto ustanovenia musí samostatne posúdiť existenciu právneho základu a primeranosť ich zverejňovania."
    ]
  },
  {
    "heading": "7. Povinnosť mlčanlivosti nekončí odchodom zamestnanca zo spoločnosti",
    "blocks": [
      "Podľa § 10 nového zákona sú prevádzkovateľ a sprostredkovateľ povinní zachovávať mlčanlivosť o osobných údajoch, ktoré spracúvajú. Táto povinnosť trvá **aj po skončení spracúvania osobných údajov**.",
      "Zákon zároveň upravuje mlčanlivosť fyzických osôb, ktoré prichádzajú do styku s osobnými údajmi u prevádzkovateľa alebo sprostredkovateľa. Nejde výlučne o zamestnancov v pracovnom pomere. Povinnosť sa vzťahuje aj na ďalšie fyzické osoby, ktoré u týchto subjektov prichádzajú do styku s osobnými údajmi. Mlčanlivosť zamestnanca pritom nekončí skončením jeho pracovnoprávneho vzťahu.",
      "Ani táto povinnosť nie je úplnou novinkou. Doterajší zákon ju upravoval v § 79. V praxi by však spoločnosti mali preveriť, či majú primerane nastavené:",
      [
        "poučenia zamestnancov o ochrane osobných údajov.",
        "pravidlá prístupu k osobným údajom.",
        "mlčanlivosť externých spolupracovníkov.",
        "**odoberanie prístupových oprávnení po skončení spolupráce**.",
        "vracanie dokumentácie a pracovných zariadení.",
        "nakladanie s exportmi zákazníckych databáz."
      ],
      "Predstavme si zamestnanca e-shopu, ktorý má prístup k histórii objednávok, kontaktným údajom zákazníkov a reklamačným spisom. Po skončení pracovného pomeru mu spoločnosť **neodoberie prístup do administrácie e-shopu**. Bývalý zamestnanec sa tak môže aj naďalej prihlasovať do systému a prezerať osobné údaje zákazníkov.",
      "Podpísané vyhlásenie o mlčanlivosti v takomto prípade nenahrádza povinnosť spoločnosti zabezpečiť primeranú ochranu osobných údajov. Mlčanlivosť je právna povinnosť. Odobratie nepotrebného prístupu je bezpečnostné opatrenie. Spoločnosť potrebuje oboje."
    ]
  },
  {
    "heading": "8. Úrad môže zabezpečovať dôkazy ešte pred formálnym začatím kontroly",
    "blocks": [
      "Nový zákon podrobnejšie upravuje postup Úradu na ochranu osobných údajov pri výkone kontroly. Pre podnikateľov je významný najmä § 26, ktorý upravuje postup pred začatím kontroly.",
      "Úrad je oprávnený ešte pred začatím kontroly:",
      [
        "analyzovať postupy pri spracúvaní osobných údajov budúcou kontrolovanou osobou.",
        "získavať a využívať verejne dostupné informácie.",
        "spolupracovať s ďalšími orgánmi verejnej moci.",
        "**vykonávať úkony smerujúce k zabezpečeniu dôkazov** o porušení právnych predpisov."
      ],
      "Podklady získané pred začatím kontroly sa následne môžu stať súčasťou dokumentácie kontroly. V prípade webových stránok je táto právomoc mimoriadne relevantná.",
      "Na preverenie toho, či webová stránka ukladá nepovinné cookies ešte pred udelením súhlasu, totiž nemusí byť vždy potrebná osobná návšteva sídla prevádzkovateľa. Technické správanie verejne dostupnej webovej stránky možno v určitom rozsahu analyzovať aj na diaľku. Ak podnikateľ upraví cookie lištu až po doručení oznámenia o kontrole, nemusí to znamenať, že úrad nebude disponovať podkladmi o jej predchádzajúcom fungovaní.",
      "Podľa § 27 ods. 2 sa predmet kontroly, dátum a čas začatia jej výkonu spravidla oznamujú **najmenej desať dní vopred**. Zákon však umožňuje oznámenie **bezprostredne pred začatím výkonu kontroly**, ak sú splnené zákonné podmienky, napríklad ak hrozí zmarenie účelu kontroly alebo existuje dôvodná obava z porušovania právnych predpisov.",
      "Spoliehať sa na to, že spoločnosť bude mať vždy dostatok času na odstránenie nedostatkov pred kontrolou, preto nie je rozumné."
    ]
  },
  {
    "heading": "9. Kontrola sa nemusí skončiť pri predložení GDPR dokumentácie",
    "blocks": [
      "Podľa § 24 nového zákona má kontrolný orgán rozsiahle oprávnenia na preverovanie skutočného fungovania ochrany osobných údajov. V zákonom stanovenom rozsahu môže najmä vstupovať do priestorov kontrolovanej osoby, získavať prístup k zariadeniam a prostriedkom spracúvania osobných údajov, zabezpečovať dôkazy a požadovať potrebnú súčinnosť.",
      "Zákon výslovne upravuje aj prístup k údajom v automatizovaných prostriedkoch spracúvania **do úrovne správcu systému, v režime čítania** a v rozsahu potrebnom na vykonanie kontroly. Nejde o neobmedzené oprávnenie zasahovať do informačných systémov spoločnosti. Ide však o možnosť preveriť skutočné nastavenie spracúvania osobných údajov, nielen jeho opis v internej dokumentácii.",
      "Pri kontrole môže byť relevantné napríklad to:",
      [
        "ktorí zamestnanci majú prístup k zákazníckym údajom.",
        "ako sú nastavené používateľské oprávnenia.",
        "či sa osobné údaje uchovávajú dlhšie, než je potrebné.",
        "akým spôsobom sa evidujú udelené súhlasy.",
        "či dochádza k neoprávnenému sprístupňovaniu údajov.",
        "či bezpečnostné opatrenia opísané v dokumentácii skutočne existujú."
      ],
      "Podľa § 30 môže kontrolný orgán za zákonom stanovených podmienok uložiť aj **predbežné opatrenie**, ak zistí porušenie práv alebo nesplnenie povinností a vec neznesie odklad. Predbežné opatrenie je vykonateľné **dňom doručenia kontrolovanej osobe**. Námietky proti nemu nemajú odkladný účinok.",
      "Kvalita GDPR dokumentácie sa preto nemá posudzovať podľa počtu strán, ale podľa toho, či dokumentácia zodpovedá reálnym procesom spoločnosti."
    ]
  },
  {
    "heading": "10. Ruší sa vyhláška o posudzovaní vplyvu. Samotné posudzovanie vplyvu však zostáva povinné",
    "blocks": [
      "Nový zákon v § 56 ruší aj vyhlášku č. 158/2018 Z. z. o postupe pri posudzovaní vplyvu na ochranu osobných údajov. Zrušenie vyhlášky však neznamená zrušenie povinnosti vykonávať posudzovanie vplyvu na ochranu osobných údajov, označované ako DPIA (Data Protection Impact Assessment). Táto povinnosť vyplýva priamo z **čl. 35 GDPR**.",
      "Ak môže určitý druh spracúvania osobných údajov viesť k **vysokému riziku pre práva a slobody fyzických osôb**, prevádzkovateľ musí za podmienok stanovených GDPR vykonať posúdenie vplyvu **ešte pred začatím spracúvania**. Môže ísť napríklad o rozsiahle systematické monitorovanie verejne prístupných priestorov, rozsiahle spracúvanie osobitných kategórií osobných údajov alebo vybrané formy automatizovaného hodnotenia fyzických osôb.",
      "Spoločnosti, ktoré využívajú kamerové systémy, biometrické technológie, rozsiahle profilovanie alebo nástroje umelej inteligencie, by preto mali posúdiť rizikovosť konkrétneho spôsobu spracúvania. Samotné používanie kamerového systému alebo umelej inteligencie ešte automaticky neznamená povinnosť vykonať DPIA. Rozhodujúce sú okolnosti, rozsah, účel a riziká konkrétneho spracúvania."
    ]
  },
  {
    "heading": "11. Nie všetky povinnosti majú rovnaký termín",
    "blocks": [
      "Hoci má nový zákon nadobudnúť účinnosť 1. januára 2027, jeho záverečné a prechodné ustanovenia rozlišujú viacero termínov.",
      {
        "subheading": "1. január 2027"
      },
      [
        "všeobecná účinnosť nového zákona.",
        "zrušenie zákona č. 18/2018 Z. z..",
        "zrušenie vyhlášky č. 158/2018 Z. z..",
        "**presun dozoru nad používaním cookies**.",
        "uplatňovanie nového sankčného rámca pre porušenia pravidiel podľa § 15."
      ],
      {
        "subheading": "Do troch mesiacov od účinnosti zákona"
      },
      [
        "oznámenie určenej zodpovednej osoby podľa § 55 ods. 6.",
        "zosúladenie spracúvania osobných údajov s osobitnými podmienkami podľa § 6 až 10.",
        "zosúladenie príslušných postupov orgánov obrany a bezpečnosti podľa § 11 až 13."
      ],
      {
        "subheading": "2. apríl 2027"
      },
      [
        "účinnosť § 34 nového zákona."
      ],
      {
        "subheading": "1. júl 2027"
      },
      [
        "účinnosť § 45 až 48, ktoré upravujú oblasť certifikácie."
      ],
      "**Trojmesačná prechodná lehota** sa nevzťahuje automaticky na všetky povinnosti podľa nového zákona. Prevádzkovateľ e-shopu sa preto nemôže spoliehať na to, že má na zosúladenie používania cookies čas až do konca marca 2027."
    ]
  },
  {
    "heading": "12. Čo treba aktualizovať v GDPR dokumentácii?",
    "blocks": [
      "Pri aktualizácii GDPR dokumentácie začnite **odkazmi na rušený zákon č. 18/2018 Z. z.** Skontrolujte, ktoré ustanovenia dokumentov z neho vychádzajú a či ich treba upraviť podľa nového zákona. Rozsah úprav závisí od toho, ako spoločnosť spracúva osobné údaje a ako má nastavené interné postupy.",
      "Pozornosť by mali podnikatelia venovať najmä:",
      [
        "zásadám ochrany osobných údajov.",
        "informáciám o používaní cookies.",
        "interným smerniciam o ochrane osobných údajov.",
        "poučeniam zamestnancov a pravidlám mlčanlivosti.",
        "dokumentácii zodpovednej osoby.",
        "pravidlám zverejňovania osobných údajov zamestnancov.",
        "postupom pri vybavovaní žiadostí dotknutých osôb.",
        "dokumentácii bezpečnostných opatrení.",
        "dokumentácii posudzovania vplyvu na ochranu osobných údajov."
      ],
      "Pri výmene odkazov na zákon preverte aj **obsah jednotlivých povinností** a ich premietnutie do interných postupov."
    ]
  },
  {
    "heading": "Čo by mali podnikatelia a prevádzkovatelia e-shopov urobiť ešte pred 1. januárom 2027",
    "blocks": [
      "Prvým krokom by mala byť kontrola existujúcej GDPR dokumentácie a identifikácia ustanovení, ktoré odkazujú na rušený zákon č. 18/2018 Z. z.",
      "Pri e-shopoch a webových stránkach by mala nasledovať **technická kontrola používania cookies**, reklamných pixelov a ďalších nástrojov pracujúcich s informáciami v zariadeniach návštevníkov. Spoločnosť by mala vedieť preukázať, že technológie vyžadujúce súhlas sa aktivujú až po jeho platnom udelení a že návštevník má možnosť svoj súhlas odvolať.",
      "Subjekty, ktoré majú povinnosť určiť zodpovednú osobu, by sa mali pripraviť na jej **opätovné oznámenie úradu** v zákonnej trojmesačnej lehote. Zamestnávatelia by mali preveriť pravidlá zverejňovania údajov zamestnancov, mlčanlivosť a nastavenie prístupových oprávnení.",
      "Napokon by mal podnikateľ posúdiť, či jeho dokumentácia **zodpovedá tomu, čo sa v spoločnosti skutočne deje**. Ak smernica uvádza, že osobné údaje sú dostupné iba oprávneným osobám, ale všetci zamestnanci používajú rovnaké prihlasovacie údaje do zákazníckeho systému, problém nevyrieši aktualizácia smernice.",
      "Ak zásady používania cookies uvádzajú, že marketingové cookies sa ukladajú až po udelení súhlasu, ale reklamný pixel sa spúšťa okamžite po otvorení stránky, problém nevyrieši aktualizácia textu na webe."
    ]
  }
] satisfies { heading: string; blocks: ArticleBlock[] }[],
  conclusion: "Nový zákon o ochrane osobných údajov neznamená koniec GDPR ani zavedenie úplne nového systému ochrany osobných údajov. Pre podnikateľov však prináša zmeny, ktoré nemožno ignorovať.\n\nNajvýznamnejšou zmenou pre online podnikanie je **presun dozoru nad používaním cookies** pod Úrad na ochranu osobných údajov a osobitný sankčný rámec s hornou hranicou 5 % celkového svetového ročného obratu.\n\nSubjekty s povinnosťou určiť zodpovednú osobu musia počítať s jej opätovným oznámením. Zamestnávatelia a ďalší prevádzkovatelia musia preveriť súlad svojich postupov s osobitnými podmienkami nového zákona.\n\nNajväčším rizikom preto nemusí byť zastaraný odkaz na zákon č. 18/2018 Z. z. v GDPR dokumentácii. Oveľa závažnejšia môže byť situácia, keď spoločnosť disponuje formálne správnou dokumentáciou, ale jej webová stránka, informačné systémy alebo zamestnanci v skutočnosti spracúvajú osobné údaje úplne iným spôsobom.",
  ctaTitle: "Je vaša spoločnosť pripravená na GDPR v roku 2027?",
  ctaParagraphs: [
  "Pomôžeme vám preveriť aktuálnosť vašej GDPR dokumentácie, informačných povinností a pravidiel používania cookies v súvislosti s novým zákonom o ochrane osobných údajov.",
  "Či už prevádzkujete e-shop, webovú stránku alebo spoločnosť so zamestnancami, včasná kontrola vám môže pomôcť identifikovať nedostatky ešte predtým, ako sa stanú predmetom kontroly dozorného orgánu."
],
  sourceNote: "Článok vychádza zo znenia zákona schváleného Národnou radou SR 2. decembra 2026 a z informácií dostupných ku dňu jeho publikovania.",
};
export type { ArticleBlock };
