// type "in": [vraag, [goede antwoorden], uitleg, soort]
// type "mc": [vraag, [GOED, fout, fout, ...], uitleg, soort]   (volgorde wordt gehusseld)
const I=(q,a,w,c)=>({t:"in",q,a:[].concat(a),w,c});
const M=(q,o,w,c)=>({t:"mc",q,o,w,c});
const D=(woord,zin,w)=>({t:"dictee",q:zin,say:woord,a:[woord],w,c:"dictee"});

const TT="Tegenwoordige tijd",VTV="Verleden tijd: klankvast",VTK="Verleden tijd: klankveranderend",VD="Voltooide tijd",HK="Tijd herkennen";
const ww=[
I("Hij ___ morgen elf jaar. (worden)","wordt","'Hij' krijgt stam + t. De stam is word, dus: hij wordt.",TT),
I("Ik ___ elke dag op mijn fiets naar school. (rijden)","rijd","Bij 'ik' schrijf je alleen de stam: ik rijd.",TT),
I("___ jij ook zo snel moe? (worden)","word","'Jij' staat ACHTER de persoonsvorm. Dan alleen de stam: word jij.",TT),
I("Jij ___ vandaag een kaart aan oma. (verzenden)","verzendt","'Jij' staat vóór de persoonsvorm: stam + t. verzend + t.",TT),
I("___ je broer ook op die fiets? (rijden)","rijdt","'Je' betekent hier 'jouw'. Wie rijdt er? Je broer (= hij). Dus stam + t.",TT),
I("Wanneer ___ je vliegtuig? (landen)","landt","'Je' betekent hier 'jouw'. Je vliegtuig (= het) landt: stam + t.",TT),
I("___ je dit een leuk boek? (vinden)","vind","'Je' betekent hier 'jij' en staat achter de persoonsvorm: alleen de stam.",TT),
I("___ je moeder dit een leuk boek? (vinden)","vindt","Wie vindt het? Je moeder (= zij). Dus stam + t.",TT),
I("___ nu eens rustig! (worden)","word","Dit is de gebiedende wijs (een opdracht): alleen de stam.",TT),
I("___ eerst de vraag goed! (lezen)","lees","Gebiedende wijs: alleen de stam. De stam van lezen is lees.",TT),
I("Ik ___ van pannenkoeken. (houden)",["houd","hou"],"Bij 'ik' de stam: houd. 'Hou' mag ook.",TT),
I("Nu ___ Sara de som wel. (begrijpen)","begrijpt","Sara = zij (één persoon): stam + t.",TT),
I("Straks ___ jij de tafel. (dekken)","dek","'Jij' staat achter de persoonsvorm: alleen de stam.",TT),
I("De hond ___ in zijn speelgoed. (bijten)","bijt","De stam is bijt. Die eindigt al op een t, dus er komt geen t bij.",TT),
I("Mijn oom ___ elke zondag een taart. (bakken)","bakt","Mijn oom = hij: stam + t. bak + t.",TT),
I("De juf ___ het antwoord op het bord. (schrijven)","schrijft","De juf = zij: stam + t. De stam is schrijf.",TT),

I("Gisteren ___ ik naar het zwembad. (fietsen)","fietste","fiets-en: de s zit in 't kofschip-x, dus stam + te.",VTV),
I("Mijn vader ___ gisteren tot laat. (werken)","werkte","werk-en: de k zit in 't kofschip-x, dus + te.",VTV),
I("De kaars ___ gisteren de hele avond. (branden)","brandde","brand-en: de d zit niet in 't kofschip-x, dus + de. Stam brand + de = brandde.",VTV),
I("Gisteren ___ hij meteen op mijn vraag. (antwoorden)","antwoordde","Stam antwoord + de = antwoordde (twee keer d).",VTV),
I("Gisteren ___ wij lang over de film. (praten)","praatten","Meervoud: stam praat + ten = praatten.",VTV),
I("Gisteren ___ ik een uur op de bus. (wachten)","wachtte","Stam wacht + te = wachtte.",VTV),
I("Vorig jaar ___ mijn vriend naar Zwolle. (verhuizen)","verhuisde","verhuiz-en: de z zit niet in 't kofschip-x, dus + de. Je schrijft verhuis + de.",VTV),
I("De ridder ___ lang geleden. (leven)","leefde","lev-en: de v zit niet in 't kofschip-x, dus + de. Je schrijft leef + de.",VTV),
I("Gisteren ___ de kinderen om de grap. (lachen)","lachten","lach-en: ch zit in 't kofschip-x. Meervoud: + ten.",VTV),
I("Ik ___ gisteren de laatste bus. (missen)","miste","mis-sen: de s zit in 't kofschip-x, dus + te.",VTV),
I("Oma ___ mij gisteravond. (bellen)","belde","bel-len: de l zit niet in 't kofschip-x, dus + de.",VTV),
I("Het meisje ___ gisteren de borden op tafel. (zetten)","zette","Stam zet + te = zette.",VTV),
I("Gisteren ___ wij de hele middag buiten. (spelen)","speelden","Meervoud: stam speel + den.",VTV),
I("Vorige week ___ hij op mooi weer. (hopen)","hoopte","hop-en: de p zit in 't kofschip-x, dus + te. Stam hoop + te.",VTV),
I("Gisteren ___ wij hard. (werken)","werkten","werk-en: de k zit in 't kofschip-x. Meervoud: stam + ten = werkten.",VTV),
I("Gisteren ___ de jongens de bal naar elkaar. (gooien)","gooiden","gooi-en: de i zit niet in 't kofschip-x. Meervoud: stam + den = gooiden.",VTV),
I("Gisteren ___ de meisjes de hele pauze. (kletsen)","kletsten","klets-en: de s zit in 't kofschip-x. Meervoud: stam klets + ten = kletsten.",VTV),
I("Wij ___ gisteren lang op de bus. (wachten)","wachtten","wacht-en: de ch zit in 't kofschip-x. Meervoud: stam wacht + ten = wachtten.",VTV),
I("Zij ___ gisteren naar de muziek. (luisteren)","luisterden","luister-en: de r zit niet in 't kofschip-x. Meervoud: stam + den = luisterden.",VTV),
I("De mensen ___ voor de acrobaten. (klappen)","klapten","klap-pen: de p zit in 't kofschip-x. Meervoud: stam + ten = klapten.",VTV),
I("Gisteren ___ wij de muur. (verven)","verfden","verv-en: de v zit niet in 't kofschip-x, dus + den. Je schrijft verf + den = verfden.",VTV),
I("Zij ___ gisteren hun huiswerk. (maken)","maakten","mak-en: de k zit in 't kofschip-x. Meervoud: stam maak + ten = maakten.",VTV),

I("Gisteren ___ ik naar huis. (lopen)","liep","Lopen verandert van klank: ik loop, ik liep.",VTK),
I("Ik ___ een egel in de tuin. Dat was gisteren. (zien)","zag","Klankveranderend: ik zie, ik zag.",VTK),
I("Wij ___ vorige week naar het museum. (gaan)","gingen","Klankveranderend: wij gaan, wij gingen.",VTK),
I("Hij ___ gisteren erg zijn best. (doen)","deed","Klankveranderend: hij doet, hij deed.",VTK),
I("De juf ___ ons gisteren een compliment. (geven)","gaf","Klankveranderend: zij geeft, zij gaf.",VTK),
I("De jongen ___ een liedje. Dat was vanochtend. (fluiten)","floot","Klankveranderend: hij fluit, hij floot.",VTK),
I("Zij ___ in haar ogen. Dat was net. (wrijven)","wreef","Klankveranderend: zij wrijft, zij wreef.",VTK),
I("De trompettist ___ hard. Dat was gisteren. (blazen)","blies","Klankveranderend: hij blaast, hij blies.",VTK),
I("De bel ___ om drie uur. Dat was gisteren. (klinken)","klonk","Klankveranderend: hij klinkt, hij klonk.",VTK),
I("Vorige zomer ___ ik in zee. (zwemmen)","zwom","Klankveranderend: ik zwem, ik zwom.",VTK),
I("Ik ___ gisteren een euro op straat. (vinden)","vond","Klankveranderend: ik vind, ik vond.",VTK),
I("Het ___ opeens heel donker. Dat was gisteren. (worden)","werd","Klankveranderend: het wordt, het werd.",VTK),
I("Vannacht ___ de baby heel lang. (slapen)","sliep","Klankveranderend: hij slaapt, hij sliep.",VTK),
I("De kinderen ___ in het bos. Dat was gisteren. (zingen)","zongen","Klankveranderend: wij zingen, wij zongen.",VTK),
I("De klok ___ twaalf uur. Dat was gisteren. (slaan)","sloeg","Klankveranderend: hij slaat, hij sloeg.",VTK),
I("Wij ___ gisteren te laat. (komen)","kwamen","Klankveranderend: wij komen, wij kwamen.",VTK),

I("Ik heb een heel uur ___. (fietsen)","gefietst","Voltooid deelwoord. De s zit in 't kofschip-x, dus het eindigt op t.",VD),
I("Het hout is helemaal ___. (branden)",["gebrand","verbrand"],"brand-en: de d zit niet in 't kofschip-x, dus het eindigt op d, zonder t. Gebrand en verbrand zijn allebei goed.",VD),
I("Mijn buurman is ___. (verhuizen)","verhuisd","De z (verhuiz-en) zit niet in 't kofschip-x, dus eind-d. Begint met ver-: geen ge-.",VD),
I("Papa heeft hard ___. (werken)","gewerkt","De k zit in 't kofschip-x, dus eind-t.",VD),
I("We hebben buiten ___. (spelen)","gespeeld","De l zit niet in 't kofschip-x, dus eind-d.",VD),
I("Hij heeft nog niet ___. (antwoorden)","geantwoord","ge + stam. Het woord eindigt al op d: geen extra letter.",VD),
I("Wat is er ___? (gebeuren)","gebeurd","De r zit niet in 't kofschip-x, dus eind-d.",VD),
I("De meester heeft een verhaal ___. (vertellen)","verteld","De l zit niet in 't kofschip-x: eind-d. Bij ver- komt geen ge-.",VD),
I("Ik heb een tekening ___. (maken)","gemaakt","De k zit in 't kofschip-x, dus eind-t.",VD),
I("Je hebt het ___! (beloven)","beloofd","De v (belov-en) zit niet in 't kofschip-x: eind-d. Bij be- komt geen ge-.",VD),
I("Ik heb een brief ___. (schrijven)","geschreven","Klankveranderend: schrijven, geschreven.",VD),
I("Wij hebben een uur ___. (lopen)","gelopen","Voltooid deelwoord van lopen: gelopen.",VD),
I("We hebben lang ___. (praten)","gepraat","ge + stam praat. Die eindigt al op t.",VD),
I("Wij hebben de hele dag ___. (wandelen)","gewandeld","wandel-en: de l zit niet in 't kofschip-x. Truc: wandelde (met d), dus gewandeld met d.",VD),
I("Zij heeft de deur ___. (openen)","geopend","open-en: de n zit niet in 't kofschip-x. Truc: opende (met d), dus geopend met d.",VD),
I("Ik heb mijn tas ___. (pakken)","gepakt","pak-ken: de k zit in 't kofschip-x. Truc: pakte (met t), dus gepakt met t.",VD),
I("De juf heeft de som ___. (uitleggen)","uitgelegd","uitleg-gen: de g zit niet in 't kofschip-x. Truc: legde uit (met d), dus uitgelegd met d.",VD),
I("Hij heeft zijn kamer ___. (opruimen)","opgeruimd","ruim-en: de m zit niet in 't kofschip-x. Truc: ruimde op (met d), dus opgeruimd met d.",VD),
I("Hij heeft de tafel ___. (dekken)","gedekt","dek-ken: de k zit in 't kofschip-x. Truc: dekte (met t), dus gedekt met t.",VD),
I("Ik heb een brief ___. (posten)","gepost","post-en: de t zit in 't kofschip-x. Posten eindigt op een t: gepost.",VD),
I("De kinderen hebben op het plein ___. (voetballen)","gevoetbald","voetbal-len: de l zit niet in 't kofschip-x. Truc: voetbalde (met d), dus gevoetbald met d.",VD),
I("Mama heeft de soep ___. (proeven)","geproefd","proev-en: de v zit niet in 't kofschip-x. Truc: proefde (met d), dus geproefd met d.",VD),
I("De hond heeft de hele nacht ___. (blaffen)","geblaft","blaf-fen: de f zit in 't kofschip-x. Truc: blafte (met t), dus geblaft met t.",VD),
I("Ik heb de ramen ___. (lappen)","gelapt","lap-pen: de p zit in 't kofschip-x. Truc: lapte (met t), dus gelapt met t.",VD),
I("Het huis is helemaal ___. (verbranden)","verbrand","verbrand-en: de d zit niet in 't kofschip-x, en het woord eindigt al op d. Bij ver- komt geen ge-: verbrand, zonder t.",VD),
I("De leerling heeft de vraag ___. (beantwoorden)","beantwoord","be-antwoord-en. Het woord eindigt al op d. Bij be- komt geen ge- en geen extra letter: beantwoord.",VD),
I("Het vliegtuig is net ___. (landen)","geland","land-en: de stam land eindigt al op een d. Er komt niets bij: geland.",VD),
I("Zij heeft het ongeluk ___. (melden)","gemeld","meld-en: de stam meld eindigt al op een d. Er komt niets bij: gemeld.",VD),
I("Wij hebben haar gisteren ___. (ontmoeten)","ontmoet","ontmoet-en: de stam ontmoet eindigt al op een t. Er komt niets bij. Bij ont- komt geen ge-: ontmoet.",VD),
I("De zon heeft het gras ___. (branden)",["gebrand", "verbrand"],"brand-en: de stam brand eindigt al op een d. Er komt niets bij: gebrand (of verbrand).",VD),
I("Wij hebben hard ___. (zingen)","gezongen","Verleden tijd: zong. De klinker verandert, dus het voltooid deelwoord eindigt op -en: gezongen.",VD),
I("Hij heeft veel water ___. (drinken)","gedronken","Verleden tijd: dronk. De klinker verandert, dus het eindigt op -en: gedronken.",VD),
I("De bel heeft net ___. (klinken)","geklonken","Verleden tijd: klonk. De klinker verandert, dus het eindigt op -en: geklonken.",VD),
I("Ik heb de hele dag ___. (lopen)","gelopen","Verleden tijd: liep. De klinker verandert, dus het eindigt op -en: gelopen. Niet geloopt!",VD),
I("De kinderen hebben in het zwembad ___. (zwemmen)","gezwommen","Verleden tijd: zwom. De klinker verandert, dus het eindigt op -en: gezwommen.",VD),
I("Zij heeft mij een cadeau ___. (geven)","gegeven","Verleden tijd: gaf. De klinker verandert, dus het eindigt op -en: gegeven.",VD),
I("Hij heeft het boek van de plank ___. (nemen)","genomen","Verleden tijd: nam. De klinker verandert, dus het eindigt op -en: genomen.",VD),
I("Wij zijn lang ___. (blijven)","gebleven","Verleden tijd: bleef. De klinker verandert, dus het eindigt op -en: gebleven.",VD),
I("Ik heb naar de film ___. (kijken)","gekeken","Verleden tijd: keek. De klinker verandert, dus het eindigt op -en: gekeken.",VD),
I("Wij hebben lang op de bus ___. (wachten)","gewacht","wacht-en: de ch zit in 't kofschip-x. Truc: wachtte (met t), dus gewacht met t.",VD),
I("Ik heb de hele dag ___. (leren)","geleerd","leer-en: de r zit niet in 't kofschip-x. Truc: leerde (met d), dus geleerd met d.",VD),
I("Hij heeft de kat ___. (strelen)","gestreeld","streel-en: de l zit niet in 't kofschip-x. Truc: streelde (met d), dus gestreeld met d.",VD),
I("Wij hebben de taart ___. (versieren)","versierd","versier-en: de r zit niet in 't kofschip-x. Truc: versierde (met d), dus versierd met d. Bij ver- komt geen ge-.",VD),
I("De poes is ___. (verdwalen)","verdwaald","verdwaal-en: de l zit niet in 't kofschip-x. Truc: verdwaalde (met d), dus verdwaald met d. Bij ver- komt geen ge-.",VD),

M("Welke tijd is dit? 'Wij zwommen in de zee.'",["verleden tijd","tegenwoordige tijd","voltooide tijd"],"Zwommen vertelt wat vroeger gebeurde: verleden tijd.",HK),
M("Welke tijd is dit? 'De kat slaapt op de bank.'",["tegenwoordige tijd","verleden tijd","voltooide tijd"],"Slaapt gebeurt nu: tegenwoordige tijd.",HK),
M("Welke tijd is dit? 'Ik heb mijn kamer opgeruimd.'",["voltooide tijd","verleden tijd","gebiedende wijs"],"Hulpwerkwoord (heb) + voltooid deelwoord (opgeruimd): voltooide tijd.",HK),
M("Welke zin is een opdracht (gebiedende wijs)?",["Doe de deur dicht!","Jij doet de deur dicht.","Doet hij de deur dicht?","Ik deed de deur dicht."],"Een opdracht begint met de stam en heeft geen onderwerp: doe!",HK),
];

const SP="Kies de goede spelling";
const mcs=(goed,fout,w)=>M("Welk woord is goed geschreven?",[goed,...fout],w,SP);
const spelling=[
D("achtste","Mijn broer zit in de achtste groep.","acht + ste = achtste. Je schrijft de t én de st."),
D("bibliotheek","Ik leen een boek bij de bibliotheek.","bi-bli-o-theek: met th."),
D("politie","De politie regelt het verkeer.","Je hoort 'tsie' of 'sie', je schrijft -tie."),
D("vakantie","In de vakantie gaan we kamperen.","Je schrijft -tie aan het eind, en een k."),
D("garantie","Op de fiets zit twee jaar garantie.","-tie aan het eind."),
D("provincie","Utrecht is ook een provincie.","Je schrijft -cie: provincie."),
D("kritisch","De jury was heel kritisch.","Je hoort 'ies', je schrijft -isch."),
D("elektrisch","Ons fornuis is elektrisch.","Met k in het midden en -isch aan het eind."),
D("klauteren","Apen klauteren in de boom.","klauteren schrijf je met au."),
D("nauwkeurig","Meet de lijn nauwkeurig.","nauw met auw, en -ig aan het eind."),
D("cadeau","Ik koop een cadeau voor mama.","Frans woord: c aan het begin, eau aan het eind."),
D("chauffeur","De chauffeur rijdt de bus.","Frans woord: ch, au, ff en eur."),
D("enthousiast","Hij reageerde heel enthousiast.","en-thou-si-ast: met th en ou."),
D("interessant","Dat was een interessant verhaal.","Eén r na inte-, twee keer s."),
D("tijdschrift","Ik lees een tijdschrift over dieren.","tijd (met d) + schrift."),
D("satijn","De jurk is van satijn.","satijn: met lange ij. Dit moet je onthouden."),
D("marsepein","De taart is bedekt met marsepein.","marsepein: met korte ei. Onthoudwoord."),
D("onderscheiding","De brandweerman kreeg een onderscheiding.","scheiden: met korte ei."),
D("bevrijding","Op 5 mei vieren we de bevrijding.","vrij: met lange ij."),
D("voorbereiden","We moeten de les voorbereiden.","bereiden: met korte ei."),
D("tegelijk","We begonnen allemaal tegelijk.","gelijk: met lange ij."),
mcs("paraplu's",["paraplus","parapluu's","paraplu'es"],"Eindigt het woord op een lange klank met één letter (u), dan 's in het meervoud."),
mcs("baby'tje",["babytje","babietje","baby-tje"],"Na een y na een medeklinker schrijf je 'tje met apostrof."),
mcs("ideeën",["ideën","ideeen","idëeen"],"idee + ën: de puntjes (trema) laten zien dat een nieuwe klankgroep begint."),
mcs("zeeën",["zeën","zeeen","zëeen"],"zee + ën, met trema."),
mcs("reünie",["reunie","reünnie","rëunie"],"Trema op de u, anders lees je 'eu'."),
mcs("geïnteresseerd",["geinteresseerd","geïnterresseerd","gëinteresseerd"],"Trema op de i, anders lees je 'ei'. Eén r, twee keer s."),
mcs("kassière",["kassiere","kasiere","kassiëre"],"Frans woord met een accent: è."),
mcs("'s nachts",["s' nachts","snachts","'snachts"],"De apostrof staat vóór de s, daarna een spatie."),
mcs("goederen",["goedderen","goeduren","goedren"],"goed + eren."),
mcs("officieel",["offisieel","offiecieel","officiël"],"Twee keer f, een c, en -ieel."),
mcs("theater",["teater","theather","thejater"],"Met th aan het begin, daarna een gewone t."),
mcs("liniaal",["linieaal","liniejaal","linejaal"],"li-ni-aal: na de n eerst een i, dan aa."),
mcs("centimeter",["sentimeter","centiemeter","centimeeter"],"Je hoort een s, maar je schrijft een c: centi + meter."),
mcs("lawaai",["lawaaj","lauwaai","lawai"],"Je schrijft aai."),
];

const LT="Leestekens";
const lt=(q,o,w,c)=>M(q,o,w,c||LT);
const Q="Welke zin heeft de leestekens goed?";
const leestekens=[
lt(Q,["Ik neem appels, peren en bananen mee.","Ik neem appels peren en bananen mee.","Ik neem, appels, peren en bananen mee.","Ik neem appels, peren, en, bananen mee."],"In een opsomming zet je komma's tussen de woorden, maar niet vóór 'en'.","Komma"),
lt(Q,["Als het regent, blijven we binnen.","Als het regent blijven, we binnen.","Als, het regent blijven we binnen.","Als het regent blijven we, binnen."],"De komma komt tussen de twee persoonsvormen: regent, blijven.","Komma"),
lt(Q,["Toen hij thuiskwam, was de hond blij.","Toen hij, thuiskwam was de hond blij.","Toen hij thuiskwam was, de hond blij.","Toen hij thuiskwam was de hond, blij."],"Tussen twee persoonsvormen (thuiskwam, was) komt een komma.","Komma"),
lt(Q,["Sam, kom je eten?","Sam kom, je eten?","Sam kom je, eten?","Sam kom je eten."],"Spreek je iemand aan met zijn naam, dan komt daarna een komma. Een vraag eindigt op ?","Komma"),
lt(Q,["Ik wil wel, maar ik heb geen tijd.","Ik wil, wel maar ik heb geen tijd.","Ik wil wel maar, ik heb geen tijd.","Ik wil wel maar ik, heb geen tijd."],"De komma staat vóór 'maar', waar je even pauzeert.","Komma"),
lt(Q,["Waar heb je mijn jas gelegd?","Waar heb je mijn jas gelegd.","Waar heb je mijn jas gelegd!","Waar heb je, mijn jas gelegd"],"Het is een vraag, dus een vraagteken.","Eind van de zin"),
lt(Q,["Pas op, daar komt een auto!","Pas op daar komt een auto?","Pas op daar, komt een auto.","Pas, op daar komt een auto?"],"Het is een waarschuwing: komma na 'Pas op' en een uitroepteken.","Eind van de zin"),
lt(Q,["Hij vroeg of ik mee wilde.","Hij vroeg of ik mee wilde?","Hij vroeg, of ik mee wilde?","Hij vroeg: of ik mee wilde?"],"Dit vertelt dat iemand iets vroeg. De zin zelf is geen vraag, dus een punt.","Eind van de zin"),
lt(Q,["Wat een prachtig vuurwerk!","Wat een prachtig vuurwerk?","Wat, een prachtig vuurwerk.","Wat een prachtig, vuurwerk?"],"Je roept iets uit, dus een uitroepteken.","Eind van de zin"),
lt(Q,["Mama zei: \"Ruim je kamer op.\"","Mama zei \"Ruim je kamer op\".:","Mama: zei \"Ruim je kamer op.\"","Mama zei, ruim je kamer op\"."],"Na 'zei' komt een dubbele punt. Wat gezegd wordt staat tussen aanhalingstekens.","Aanhalingstekens"),
lt(Q,["\"Ik kom zo\", riep Noor.","\"Ik kom zo, riep Noor.\"","Ik kom zo\", riep Noor.","\"Ik kom zo riep\" Noor."],"Alleen de gesproken woorden staan tussen aanhalingstekens.","Aanhalingstekens"),
lt(Q,["De trainer vroeg: \"Wie wil in het doel?\"","De trainer vroeg: \"Wie wil in het doel\".","De trainer vroeg \"Wie wil in het doel.\"?","De trainer: vroeg \"Wie wil in het doel?\""],"Het vraagteken hoort bij de gesproken vraag en staat binnen de aanhalingstekens.","Aanhalingstekens"),
lt(Q,["\"Help!\" schreeuwde de jongen.","\"Help\" schreeuwde! de jongen.","Help \"schreeuwde de jongen!\"","\"Help schreeuwde de jongen!\""],"Het uitroepteken hoort bij het woord dat geroepen wordt.","Aanhalingstekens"),
lt(Q,["Ik heb drie huisdieren: een kat, een vis en een konijn.","Ik heb drie huisdieren, een kat: een vis en een konijn.","Ik heb: drie huisdieren een kat, een vis en een konijn.","Ik heb drie huisdieren; een kat een vis, en een konijn."],"Vóór een opsomming die uitlegt wat je bedoelt, komt een dubbele punt.","Dubbele punt"),
lt(Q,["Neem dit mee: een handdoek, zwemkleding en geld.","Neem dit mee, een handdoek: zwemkleding en geld.","Neem: dit mee een handdoek, zwemkleding en geld.","Neem dit mee? Een handdoek zwemkleding en geld."],"Na 'dit' volgt de lijst, dus eerst een dubbele punt, daarna komma's.","Dubbele punt"),
lt(Q,["In augustus ging Lisa naar Frankrijk.","In Augustus ging Lisa naar Frankrijk.","In augustus ging lisa naar Frankrijk.","In augustus ging Lisa naar frankrijk."],"Namen van mensen en landen krijgen een hoofdletter. Maanden niet.","Hoofdletters"),
lt(Q,["Op maandag spreekt mijn buurman Engels.","Op Maandag spreekt mijn buurman Engels.","Op maandag spreekt mijn buurman engels.","Op maandag spreekt mijn Buurman Engels."],"Talen krijgen een hoofdletter, dagen niet.","Hoofdletters"),
lt(Q,["Op zaterdag gaan we naar Spanje.", "Op Zaterdag gaan we naar Spanje.", "Op zaterdag gaan we naar spanje.", "Op zaterdag gaan we Naar Spanje."],"Dagen schrijf je met een kleine letter. Landen krijgen een hoofdletter.","Hoofdletters"),
lt(Q,["In mei fietst Daan naar Utrecht.", "In Mei fietst Daan naar Utrecht.", "In mei fietst daan naar Utrecht.", "In mei fietst Daan naar utrecht."],"Maanden: kleine letter. Namen van mensen en steden: hoofdletter.","Hoofdletters"),
lt(Q,["'s Ochtends drink ik thee.", "'s ochtends drink ik thee.", "'S ochtends drink ik thee.", "'S Ochtends drink ik thee."],"Aan het begin van de zin blijft de s klein, en het woord erna krijgt de hoofdletter: 's Ochtends.","Hoofdletters"),
lt(Q,["Lisa spreekt Frans en Engels.", "Lisa spreekt frans en engels.", "lisa spreekt Frans en Engels.", "Lisa spreekt Frans en engels."],"Namen en talen krijgen een hoofdletter.","Hoofdletters"),
lt(Q,["In december is het koud in Duitsland.", "In December is het koud in Duitsland.", "In december is het koud in duitsland.", "In december is het Koud in Duitsland."],"Maanden: kleine letter. Landen: hoofdletter.","Hoofdletters"),
lt(Q,["Ik ga woensdag naar Amsterdam.", "Ik ga Woensdag naar Amsterdam.", "Ik ga woensdag naar amsterdam.", "ik ga woensdag naar Amsterdam."],"Een zin begint met een hoofdletter. Dagen: klein. Steden: hoofdletter.","Hoofdletters"),
lt(Q,["Mijn oom woont in Nederland.", "Mijn Oom woont in Nederland.", "Mijn oom woont in nederland.", "mijn oom woont in Nederland."],"Begin van de zin en landen: hoofdletter. Gewone woorden zoals oom: klein.","Hoofdletters"),
lt(Q,["'s Avonds lees ik een boek.","'S avonds lees ik een boek.","'S Avonds lees ik een boek.","'s avonds lees ik een boek."],"Begint een zin met 's, dan krijgt het volgende woord de hoofdletter.","Hoofdletters"),
];

const bl=[
{titel:"Bijen aan het werk",tekst:[
"In een bijenkast wonen duizenden bijen samen. Er is meestal maar één koningin. Zij legt de eitjes. De meeste bijen zijn werksters. Dat zijn vrouwtjes die allerlei taken uitvoeren. Daarnaast zijn er in het voorjaar en de zomer mannetjes: de darren.",
"Een werkster krijgt in haar leven steeds ander werk. Eerst maakt ze cellen schoon. Later verzorgt ze de larven en bouwt ze met was aan de raten. Pas aan het eind van haar leven vliegt ze naar buiten om nectar en stuifmeel te verzamelen.",
"Als een bij een goede plek met bloemen vindt, vertelt ze dat aan de anderen. Dat doet ze met een dans. Aan de richting van de dans kunnen de andere bijen zien welke kant ze op moeten. Hoe langer ze met haar achterlijf kwispelt, hoe verder de bloemen weg zijn.",
"Bijen zijn ook belangrijk voor mensen. Terwijl ze van bloem naar bloem vliegen, blijft er stuifmeel aan hun haartjes hangen. Zo brengen ze het naar andere bloemen. Dat heet bestuiving. Daardoor kunnen er onder andere appels, peren en aardbeien groeien."],
v:[
M("Wie legt de eitjes in de bijenkast?",["de koningin","de werksters","de darren","de larven"],"Alinea 1: 'Zij legt de eitjes.' Zij is de koningin.","Informatie zoeken"),
M("Wat doet een werkster het eerst in haar leven?",["cellen schoonmaken","nectar verzamelen","aan de raten bouwen","dansen"],"Alinea 2: 'Eerst maakt ze cellen schoon.'","Volgorde"),
M("In alinea 3 staat: 'Dat doet ze met een dans.' Waar verwijst 'Dat' naar?",["aan de anderen vertellen waar de bloemen zijn","een goede plek zoeken","nectar uit de bloemen halen","met haar achterlijf kwispelen"],"Kijk in de zin ervoor: ze vertelt het aan de anderen.","Verwijswoord"),
M("Een bij kwispelt heel lang. Wat betekent dat?",["De bloemen zijn ver weg.","De bloemen zijn dichtbij.","Er zijn weinig bloemen.","De bij is moe."],"Alinea 3: hoe langer ze kwispelt, hoe verder de bloemen weg zijn.","Verband"),
M("Wat betekent 'bestuiving'?",["stuifmeel van de ene bloem naar de andere brengen","stof van bloemen afvegen","honing maken in de kast","zaadjes in de grond stoppen"],"De zinnen vóór het woord leggen het uit.","Moeilijk woord"),
M("Waarom zijn bijen belangrijk voor mensen?",["Door bestuiving kunnen vruchten groeien.","Ze maken de bloemen schoon.","Ze bouwen raten van was.","Ze jagen andere insecten weg."],"Alinea 4: daardoor kunnen onder andere appels en aardbeien groeien.","Oorzaak en gevolg"),
M("Wat is het hoofdonderwerp van de tekst?",["hoe bijen samenleven en werken","hoe je appels kweekt","waarom bijen steken","hoe je een bijenkast bouwt"],"Alle alinea's gaan over het leven en werk van bijen.","Hoofdgedachte"),
]},
{titel:"Leven onder zeeniveau",tekst:[
"Een groot deel van Nederland ligt lager dan de zee. Zonder bescherming zou daar op veel plaatsen water staan. Toch wonen er miljoenen mensen. Dat kan dankzij duinen, dijken en gemalen.",
"Duinen zijn heuvels van zand langs de kust. De wind heeft ze in de loop van vele jaren opgebouwd. Op plekken zonder duinen en langs rivieren liggen dijken. Dat zijn hoge wallen die het water tegenhouden.",
"Achter de dijken liggen polders. Een polder is een stuk land waarin mensen zelf bepalen hoe hoog het water staat. Het regent er, en er komt ook water omhoog uit de grond. Dat water moet weg. Vroeger deden windmolens dat werk. Tegenwoordig gebruikt men meestal gemalen: grote pompen die op elektriciteit of diesel werken.",
"In 1953 brak tijdens een zware storm op veel plaatsen de dijk door. Vooral Zeeland werd hard getroffen. Na deze ramp begon Nederland aan de Deltawerken, een reeks dammen en keringen die het land beter moeten beschermen."],
v:[
M("Wat is een polder?",["land waar mensen de waterstand regelen","een heuvel van zand","een grote waterpomp","een dam in zee"],"Alinea 3 legt het uit in de tweede zin.","Moeilijk woord"),
M("Wie of wat heeft de duinen opgebouwd?",["de wind","de molenaars","de rivieren","de gemalen"],"Alinea 2: 'De wind heeft ze ... opgebouwd.'","Informatie zoeken"),
M("In alinea 2 staat: 'Dat zijn hoge wallen'. Waar verwijst 'Dat' naar?",["dijken","duinen","rivieren","polders"],"Kijk in de zin ervoor: daar liggen dijken.","Verwijswoord"),
M("Welke twee dingen zorgen voor water in de polder?",["regen en water uit de grond","regen en gemalen","de zee en windmolens","rivieren en duinen"],"Alinea 3: het regent er en er komt water omhoog uit de grond.","Informatie zoeken"),
M("Wat gebruikt men tegenwoordig meestal om water weg te pompen?",["gemalen","windmolens","dammen","emmers"],"Let op 'tegenwoordig'. Windmolens deden het vroeger.","Vraag goed lezen"),
M("Wat gebeurde er ná de ramp van 1953?",["Nederland begon aan de Deltawerken.","De eerste windmolens werden gebouwd.","De duinen ontstonden.","Zeeland werd een polder."],"Alinea 4: 'Na deze ramp begon Nederland aan de Deltawerken.'","Volgorde"),
M("Wat betekent 'Vooral Zeeland werd hard getroffen'?",["Zeeland had veel schade.","Zeeland werd goed beschermd.","Zeeland kreeg veel hulp.","Zeeland had geen dijken."],"'Getroffen' betekent hier: er gebeurde iets ergs.","Moeilijk woord"),
]},
{titel:"Hoe ontstaat regen?",tekst:[
"Water op aarde is steeds onderweg. Als de zon op zeeën, meren en plassen schijnt, verdampt een deel van het water. Het wordt dan waterdamp. Waterdamp is een gas dat je niet kunt zien.",
"Warme lucht stijgt op. Hoger in de lucht is het kouder. Daar koelt de waterdamp af en verandert in heel kleine druppeltjes of ijskristallen. Dat heet condenseren. Samen vormen die druppeltjes en kristallen een wolk.",
"De druppeltjes in een wolk zijn zo licht dat ze blijven zweven. Maar ze kunnen groter worden, bijvoorbeeld doordat ze tegen elkaar botsen en samensmelten. Als ze te zwaar worden, vallen ze naar beneden. Dan regent het.",
"Het regenwater komt in de grond, in rivieren of direct in zee terecht. Uiteindelijk verdampt het weer. Zo begint alles opnieuw. Daarom spreken we van de waterkringloop."],
v:[
M("Wat is waterdamp?",["water als onzichtbaar gas","een heel kleine regendruppel","een ijskristal","water in een plas"],"Alinea 1: waterdamp is een gas dat je niet kunt zien.","Moeilijk woord"),
M("Waarom verandert waterdamp hoog in de lucht in druppeltjes?",["Daar is het kouder.","Daar schijnt de zon niet.","Daar waait het harder.","Daar is meer zee."],"Alinea 2: hoger is het kouder, daar koelt de damp af.","Oorzaak en gevolg"),
M("Wat betekent 'condenseren'?",["van damp weer druppeltjes worden","van water damp worden","naar beneden vallen","bevriezen op de grond"],"De zin vóór het woord beschrijft het.","Moeilijk woord"),
M("Wanneer vallen druppels naar beneden?",["als ze te zwaar worden","als ze verdampen","als de lucht warm wordt","als ze heel klein zijn"],"Alinea 3: als ze te zwaar worden, vallen ze.","Informatie zoeken"),
M("Wat gebeurt er het eerst?",["Water verdampt door de zon.","Er ontstaat een wolk.","Het gaat regenen.","Waterdamp koelt af."],"De volgorde: verdampen, afkoelen, wolk, regen.","Volgorde"),
M("Waarom heet het een kringloop?",["Alles begint steeds opnieuw.","Wolken zijn rond.","Rivieren lopen in bochten.","De zon draait rond."],"Alinea 4: 'Zo begint alles opnieuw.'","Verband"),
M("Welke titel past ook goed bij deze tekst?",["De reis van het water","Gevaarlijke stormen","Zwemmen in zee","De warmte van de zon"],"De tekst volgt het water: zee, lucht, wolk, regen.","Hoofdgedachte"),
]},
{titel:"Romeinen aan de rivier",tekst:[
"Ongeveer tweeduizend jaar geleden hadden de Romeinen een groot rijk. Een deel van de grens van dat rijk liep door het gebied dat nu Nederland is. De grens volgde de rivier de Rijn. Die stroomde toen anders dan nu, onder meer langs de plek waar nu de stad Utrecht ligt.",
"Langs de grens bouwden de Romeinen forten. Zo'n fort noemde men een castellum. Er woonden soldaten die de grens bewaakten. De eerste forten waren van hout en aarde. Later werden sommige van steen gemaakt.",
"Bij een fort ontstond vaak een klein dorp. Daar woonden handelaren en ambachtslieden, zoals smeden. Zij verkochten spullen aan de soldaten. Ook de mensen die al in de streek woonden, kwamen er handelen.",
"Veel resten van die tijd zitten nog in de grond. Archeologen graven ze voorzichtig op. Ze vinden bijvoorbeeld munten, potscherven en stukken van schepen. Daarmee ontdekken ze hoe de mensen toen leefden."],
v:[
M("Wat is een castellum?",["een Romeins fort","een Romeinse munt","een oud schip","een dorp met handelaren"],"Alinea 2: 'Zo'n fort noemde men een castellum.'","Moeilijk woord"),
M("Welke rivier vormde de grens?",["de Rijn","de Maas","de Waal","de IJssel"],"Alinea 1: de grens volgde de Rijn.","Informatie zoeken"),
M("Waarvan waren de eerste forten gemaakt?",["van hout en aarde","van steen","van baksteen en ijzer","van riet"],"Let op 'eerste'. Steen kwam later.","Vraag goed lezen"),
M("In alinea 3 staat: 'Zij verkochten spullen'. Wie zijn 'Zij'?",["de handelaren en ambachtslieden","de soldaten","de archeologen","de smeden uit Rome"],"Kijk in de zin ervoor wie er in het dorp woonden.","Verwijswoord"),
M("Waarom ontstonden er dorpen bij de forten, denk je?",["Je kon er spullen verkopen aan de soldaten.","Er mocht nergens anders gebouwd worden.","De archeologen woonden daar.","De rivier was daar droog."],"Alinea 3: mensen handelden daar met de soldaten.","Oorzaak en gevolg"),
M("Wat doet een archeoloog?",["resten uit het verleden opgraven en onderzoeken","forten bewaken","schepen bouwen","munten maken"],"Alinea 4 vertelt wat zij doen.","Moeilijk woord"),
M("Wat willen archeologen met de vondsten ontdekken?",["hoe mensen toen leefden","hoe diep de Rijn nu is","wat munten nu waard zijn","waar nieuwe forten moeten komen"],"De laatste zin geeft het antwoord.","Informatie zoeken"),
]},
];

const W="Woordenschat";
const wd=(zin,woord,o,w)=>M(`'${zin}' Wat betekent '${woord}'?`,o,w,W);
const woorden=[
wd("De brug is tijdelijk gesloten.","tijdelijk",["voor een poosje","voor altijd","helemaal","soms"],"Tijdelijk: het duurt maar een bepaalde tijd."),
wd("We moeten zuinig zijn met water.","zuinig",["niet meer gebruiken dan nodig","heel veel gebruiken","bang","schoon"],"Zuinig is: niet verspillen."),
wd("De prijs van brood is gestegen.","gestegen",["hoger geworden","lager geworden","gelijk gebleven","verdwenen"],"Stijgen is omhoog gaan."),
wd("Dat gebied is dunbevolkt.","dunbevolkt",["er wonen weinig mensen","er wonen veel mensen","de mensen zijn mager","er zijn smalle wegen"],"Bevolking = de mensen die er wonen. Dun = weinig."),
wd("Hij gaf een uitgebreid antwoord.","uitgebreid",["lang en met veel details","kort","verkeerd","onduidelijk"],"Uitgebreid: er staat veel in."),
wd("De storm veroorzaakte veel schade.","veroorzaakte",["zorgde voor","herstelde","voorkwam","voorspelde"],"De oorzaak van de schade was de storm."),
wd("Fietsers moeten hier voorzichtig zijn, bijvoorbeeld bij het kruispunt.","voorzichtig",["goed opletten","snel","vrolijk","stil"],"Voorzichtig: opletten zodat er niets misgaat."),
wd("De uitvinding was van groot belang.","van groot belang",["heel belangrijk","heel duur","heel groot van formaat","heel oud"],"Belang hoort bij belangrijk."),
wd("Aanvankelijk wilde ze niet meedoen.","aanvankelijk",["eerst, in het begin","uiteindelijk","nooit","meteen daarna"],"Aanvankelijk = in het begin."),
wd("Uiteindelijk vond hij zijn sleutel.","uiteindelijk",["na een tijd, aan het slot","in het begin","per ongeluk","gisteren"],"Uiteindelijk = aan het eind."),
wd("Er is een toename van het aantal vogels.","toename",["het worden er meer","het worden er minder","ze vliegen weg","ze worden geteld"],"Toenemen = meer worden."),
wd("Dit dier is zeldzaam.","zeldzaam",["het komt weinig voor","het is gevaarlijk","het is heel gewoon","het is erg klein"],"Zeldzaam: je ziet het bijna nooit."),
wd("De school biedt hulp aan.","biedt aan",["wil geven","vraagt om","weigert","betaalt"],"Aanbieden = iets willen geven."),
wd("Je mag zelf een keuze maken, mits je ouders het goed vinden.","mits",["alleen als","behalve als","omdat","hoewel"],"Mits = op voorwaarde dat."),
wd("Hoewel het regende, ging hij fietsen.","hoewel",["ook al","omdat","zodat","voordat"],"Hoewel geeft een tegenstelling aan."),
wd("Het bos is gevarieerd: er groeien veel soorten bomen.","gevarieerd",["met veel verschillende dingen","donker","heel oud","leeg"],"Na de dubbele punt staat de uitleg: veel soorten."),
wd("De onderzoeker doet een ontdekking.","ontdekking",["iets nieuws dat gevonden is","een vergissing","een reis","een deken"],"Ontdekken = iets vinden dat nog niet bekend was."),
wd("Verwijder eerst het deksel.","verwijder",["haal weg","maak vast","poets","bewaar"],"Verwijderen = weghalen."),
wd("De trein had flinke vertraging.","vertraging",["hij was later dan gepland","hij reed te hard","hij was vol","hij stopte niet"],"Traag = langzaam. Vertraging = later aankomen."),
wd("Ze was vastbesloten om te winnen.","vastbesloten",["ze wilde het heel graag en gaf niet op","ze twijfelde","ze zat vast","ze was boos"],"Vast besloten: haar besluit stond vast."),
wd("Een voordeel van fietsen is dat het gezond is.","voordeel",["een goede kant","een nadeel","een regel","een prijs"],"Voordeel = iets wat gunstig is."),
wd("De rivier overstroomde het weiland.","overstroomde",["liep eroverheen met water","liep eromheen","droogde uit","stroomde eronderdoor"],"Over + stromen: het water kwam over het land."),
wd("Vergelijk de twee kaarten.","vergelijk",["kijk wat hetzelfde en wat anders is","teken na","vouw op","kies de mooiste"],"Vergelijken = overeenkomsten en verschillen zoeken."),
wd("De bevolking van de stad groeit.","bevolking",["alle mensen die er wonen","alle huizen","het bestuur","de wolken"],"Bevolking = de inwoners."),
];

const VAKKEN=[
{id:"ww",naam:"Werkwoordspelling",items:ww,n:12},
{id:"sp",naam:"Spelling en dictee",items:spelling,n:12},
{id:"lt",naam:"Leestekens",items:leestekens,n:10},
{id:"bl",naam:"Begrijpend lezen",teksten:bl},
{id:"wd",naam:"Woordenschat",items:woorden,n:10},
];

/* ===== v2: vraagvormen zoals bij de echte toetsen ===== */
const q=(vraag,o,w,c)=>M(vraag,o,w,c);

// "Waar hoort het teken?" (plekken staan vast)
const plek=(teken,zin,ans,w)=>({t:"mc",fix:true,q:`Waar hoort ${teken}? '${zin}'`,o:["A","B","C","D"],ans,w,c:"Waar hoort het teken?"});
leestekens.push(
plek("een komma","Als ik [A] klaar ben [B] ga ik [C] nog even [D] buiten spelen.","B","De komma komt tussen de twee persoonsvormen: ben, ga."),
plek("een komma","Mijn zus [A] houdt van tekenen [B] maar ik [C] bouw liever [D] hutten.","B","Vóór 'maar' komt een komma."),
plek("een komma","In mijn tas [A] zitten een schrift [B] een etui [C] en een [D] appel.","B","In een opsomming komt een komma tussen 'schrift' en 'een etui', niet bij 'en een appel'."),
plek("een dubbele punt","De juf [A] riep [B] \"Allemaal [C] naar binnen [D]!\"","B","Na 'riep' en vóór de gesproken woorden komt een dubbele punt."),
plek("een dubbele punt","Op ons [A] verlanglijstje staan [B] twee dingen [C] een tent en [D] een zaklamp.","C","De dubbele punt komt vlak vóór de opsomming."),
plek("een vraagteken","\"Ga je mee [A]\" vroeg Bo [B]. \"Ja [C], ik pak mijn jas [D].\"","A","Alleen bij A staat een vraag."),
plek("een uitroepteken","Noor riep [A]: \"Kijk uit [B]\" Daarna [C] was het weer [D] rustig.","B","'Kijk uit' wordt geroepen, dus daar hoort een uitroepteken."),
plek("een komma","Omdat het [A] zo hard [B] waaide [C] bleven de [D] boten in de haven.","C","De komma komt na de eerste persoonsvorm (waaide), vóór de tweede (bleven)."),
);

// Extra vragen bij de bestaande teksten (nu 10 per tekst)
bl[0].v.push(
q("Welke bijen zijn mannetjes?",["de darren","de werksters","de koninginnen","de larven"],"Alinea 1: er zijn mannetjes, de darren.","Informatie zoeken"),
q("Wat kunnen de andere bijen aan de richting van de dans zien?",["welke kant ze op moeten","hoeveel bloemen er zijn","welke kleur de bloemen hebben","hoe laat het is"],"Alinea 3, derde zin.","Informatie zoeken"),
q("Waarom heeft de schrijver deze tekst geschreven?",["om uitleg te geven over bijen","om je over te halen honing te kopen","om een spannend verhaal te vertellen","om te leren hoe je bijen vangt"],"De tekst geeft vooral informatie.","Doel van de schrijver"),
);
bl[1].v.push(
q("Waardoor kunnen miljoenen mensen onder zeeniveau wonen?",["door duinen, dijken en gemalen","doordat de zee steeds lager wordt","doordat het er weinig regent","door hoge huizen"],"Alinea 1, laatste zin.","Informatie zoeken"),
q("Welk woord betekent bijna hetzelfde als 'wallen' in alinea 2?",["dijken","kuilen","sloten","pompen"],"Hoge wallen die water tegenhouden: dat zijn dijken.","Moeilijk woord"),
q("Wat is de hoofdgedachte van de tekst?",["Nederland moet zich steeds beschermen tegen water.","Windmolens zijn mooi om te zien.","In Zeeland stormt het elke winter.","Duinen zijn leuk om te beklimmen."],"Alle alinea's gaan over bescherming tegen water.","Hoofdgedachte"),
);
bl[2].v.push(
q("Welk signaalwoord in alinea 3 geeft een voorbeeld aan?",["bijvoorbeeld","maar","als","dan"],"Na 'bijvoorbeeld' volgt een voorbeeld.","Signaalwoord"),
q("Waarom blijven de druppeltjes in een wolk zweven?",["Ze zijn heel licht.","Ze zijn heel zwaar.","De zon houdt ze vast.","Ze zijn bevroren aan elkaar."],"Alinea 3, eerste zin.","Oorzaak en gevolg"),
q("In alinea 4 staat 'Uiteindelijk verdampt het weer.' Wat is 'het'?",["het regenwater","de waterkringloop","de wolk","de grond"],"'Het' verwijst naar het regenwater uit de zin ervoor.","Verwijswoord"),
);
bl[3].v.push(
q("Welke vondst wordt in de tekst genoemd?",["stukken van schepen","gouden kronen","oude fietsen","boeken"],"Alinea 4: munten, potscherven en stukken van schepen.","Informatie zoeken"),
q("Welk signaalwoord in alinea 4 geeft een voorbeeld aan?",["bijvoorbeeld","veel","daarmee","nog"],"Na 'bijvoorbeeld' worden voorbeelden genoemd.","Signaalwoord"),
q("Wat is de beste samenvatting van de tekst?",["De Romeinen bewaakten hun grens aan de Rijn, en daar vinden we nu nog resten van.","Archeologen vinden graven leuk werk.","Utrecht is de oudste stad van de wereld.","Smeden maakten vroeger alleen munten."],"Een samenvatting noemt het belangrijkste van de hele tekst.","Samenvatten"),
);

const voorspel=(titel,begin,o,w)=>({titel,tekst:[begin,{k:"",p:"(De rest van de tekst zie je niet.)"}],v:[q("Waar gaat de rest van de tekst waarschijnlijk over?",o,w,"Voorspellen")]});

const verhaal={titel:"De sleutel van de schuur",tekst:[
"Yara stond voor de oude schuur van opa en rammelde aan de deur. Op slot. 'De sleutel hing altijd aan het haakje in de keuken,' zei ze. Haar neef Daan haalde zijn schouders op. 'Nu dus niet. We kunnen beter iets anders gaan doen.'",
"Maar Yara wilde niet opgeven. In de schuur lag de vlieger die ze vorige zomer met opa had gemaakt. Morgen was opa jarig en ze wilde hem verrassen: samen vliegeren op de dijk, net als toen.",
"Ze keken onder de bloempot, in de la met elastiekjes en zelfs in de broodtrommel. Daan zuchtte steeds luider. 'Misschien heeft opa hem verstopt omdat hij niet wil dat we daar rommelen,' mompelde hij. Yara beet op haar lip. Daar had ze niet aan gedacht.",
"Op dat moment kwam oma binnen met een mand wasgoed. Toen ze hoorde wat ze zochten, begon ze te lachen. Ze voelde in de zak van opa's tuinbroek, die bovenop de stapel lag. Er klonk getinkel. 'Die man vergeet nog eens zijn eigen hoofd,' zei ze.",
"In de schuur rook het naar hout en verf. De vlieger hing aan de muur, maar er zat een scheur in. Even zei niemand iets. Toen pakte Daan een rol plakband van de werkbank. 'Als jij hem vasthoudt, plak ik,' zei hij."],
v:[
q("Waarom wil Yara de schuur in?",["Ze wil de vlieger pakken om opa te verrassen.","Ze wil verf zoeken.","Ze wil zich verstoppen voor Daan.","Ze wil opa's tuinbroek pakken."],"Alinea 2.","Informatie zoeken"),
q("Hoe voelt Daan zich in alinea 3?",["Hij heeft er weinig zin meer in.","Hij is heel enthousiast.","Hij is bang voor de schuur.","Hij is trots."],"Hij zucht steeds luider.","Gevoel"),
q("'Yara beet op haar lip.' Waarom doet ze dat?",["Ze twijfelt of opa het wel goed vindt.","Ze heeft honger.","Ze is blij met het idee.","Ze heeft zich gestoten."],"Daan zegt dat opa misschien niet wil dat ze daar komen. Daar had ze niet aan gedacht.","Tussen de regels lezen"),
q("Waar was de sleutel?",["in de zak van opa's tuinbroek","onder de bloempot","in de broodtrommel","aan het haakje in de keuken"],"Alinea 4: oma voelt in de zak en er klinkt getinkel.","Informatie zoeken"),
q("Wat bedoelt oma met 'Die man vergeet nog eens zijn eigen hoofd'?",["Opa is erg vergeetachtig.","Opa heeft hoofdpijn.","Opa draagt nooit een pet.","Opa is niet thuis."],"Het is een grapje over vergeten.","Uitdrukking"),
q("In alinea 4 staat 'die bovenop de stapel lag'. Waar verwijst 'die' naar?",["de tuinbroek","de sleutel","de mand","opa"],"'Die' slaat op het woord vlak ervoor: opa's tuinbroek.","Verwijswoord"),
q("Waarom zei even niemand iets in alinea 5?",["Er zat een scheur in de vlieger.","De schuur was te donker.","Oma was boos.","De vlieger was weg."],"De zin ervoor vertelt over de scheur.","Oorzaak en gevolg"),
q("Hoe verandert Daan aan het eind?",["Eerst wil hij stoppen, nu helpt hij mee.","Eerst helpt hij, nu wil hij stoppen.","Hij blijft de hele tijd boos.","Hij gaat naar huis."],"Aan het begin wil hij iets anders doen, aan het eind pakt hij plakband.","Verhaal volgen"),
q("Wat gebeurt er het eerst?",["Yara merkt dat de deur op slot is.","Oma komt binnen.","Daan pakt plakband.","Ze kijken in de broodtrommel."],"Alinea 1 begint bij de gesloten deur.","Volgorde"),
q("Wat past het best bij dit verhaal?",["Samen kun je een tegenvaller oplossen.","Je moet nooit een sleutel gebruiken.","Vliegeren is gevaarlijk.","Opruimen is het belangrijkst."],"Ze vinden de sleutel en gaan samen de vlieger repareren.","Boodschap"),
]};

const rooster={titel:"Open dag in het Natuurhuis",tekst:[
"Zaterdag is het open dag in het Natuurhuis. De toegang is gratis. Voor sommige activiteiten betaal je een klein bedrag. Wil je meedoen met de vleermuiswandeling? Meld je dan vóór vrijdag aan. Voor de andere activiteiten hoeft dat niet."],
tabel:[["Activiteit","Tijd","Plaats","Leeftijd","Kosten"],
["Waterdiertjes zoeken","10.00 – 11.00","bij de vijver","vanaf 6 jaar","gratis"],
["Nestkastje timmeren","10.30 – 12.00","werkplaats","vanaf 8 jaar","€ 4,00"],
["Uilenballen uitpluizen","13.00 – 14.00","lokaal 2","vanaf 9 jaar","€ 1,50"],
["Kruidensoep koken","13.30 – 14.30","keuken","vanaf 10 jaar","€ 2,50"],
["Vleermuiswandeling","19.00 – 20.30","start bij de poort","vanaf 7 jaar","gratis"]],
v:[
q("Waar kun je waterdiertjes zoeken?",["bij de vijver","in lokaal 2","in de werkplaats","bij de poort"],"Kijk in de rij van de waterdiertjes.","Opzoeken"),
q("Voor welke activiteit moet je je aanmelden?",["de vleermuiswandeling","het nestkastje","de kruidensoep","de waterdiertjes"],"Dat staat in de tekst boven de tabel.","Opzoeken"),
q("Bo is 8 jaar. Aan welke activiteit mag Bo NIET meedoen?",["uilenballen uitpluizen","nestkastje timmeren","waterdiertjes zoeken","vleermuiswandeling"],"Uilenballen is vanaf 9 jaar.","Opzoeken"),
q("Sam timmert een nestkastje en kookt kruidensoep. Hoeveel betaalt hij?",["€ 6,50","€ 5,50","€ 4,00","€ 8,00"],"€ 4,00 + € 2,50 = € 6,50.","Opzoeken"),
q("Welke twee activiteiten kun je niet allebei helemaal doen?",["uilenballen en kruidensoep","waterdiertjes en uilenballen","nestkastje en kruidensoep","kruidensoep en vleermuiswandeling"],"13.00 – 14.00 en 13.30 – 14.30 zijn voor een deel tegelijk.","Opzoeken"),
q("Hoe lang duurt de vleermuiswandeling?",["anderhalf uur","een uur","twee uur","een half uur"],"Van 19.00 tot 20.30 is anderhalf uur.","Opzoeken"),
q("Welke zin klopt?",["De toegang tot de open dag is gratis.","Alle activiteiten zijn gratis.","Alle activiteiten zijn 's ochtends.","Je moet je altijd aanmelden."],"Eerste regels van de tekst.","Vraag goed lezen"),
q("Voor wie is deze informatie vooral bedoeld?",["voor mensen die de open dag willen bezoeken","voor mensen die een huis willen kopen","voor koks van restaurants","voor mensen die op vakantie gaan"],"Het gaat over wat je zaterdag kunt doen.","Voor wie"),
]};

const vergelijk={titel:"Twee teksten over schooltuinen",tekst:[
{k:"Tekst A – uit een informatieboek",p:"Een schooltuin is een stuk grond waar leerlingen groenten, kruiden en bloemen kweken. In het voorjaar zaaien en planten ze. In de weken daarna geven ze water en halen ze onkruid weg. Voor de zomervakantie en in de herfst wordt er geoogst. Zo leren kinderen waar hun eten vandaan komt."},
{k:"Tekst B – brief van Mats aan de directeur",p:"Beste directeur, achter onze school ligt een leeg grasveld. Ik vind dat daar een schooltuin moet komen. Buiten werken is gezond en je leert er veel van. Bovendien proeven kinderen sneller een groente die ze zelf hebben gekweekt. In de zomervakantie wil mijn buurvrouw water geven. Wilt u er alstublieft over nadenken? Groeten, Mats"}],
v:[
q("Wat is het doel van tekst A?",["uitleg geven","iemand overhalen","een grap vertellen","iemand uitnodigen"],"Tekst A vertelt wat een schooltuin is.","Doel van de schrijver"),
q("Wat is het doel van tekst B?",["de directeur overhalen","uitleggen hoe je zaait","een spannend verhaal vertellen","de buurvrouw bedanken"],"Mats geeft zijn mening en redenen.","Doel van de schrijver"),
q("Over welk onderwerp gaan beide teksten?",["een schooltuin","de zomervakantie","gezond koken","een grasveld maaien"],"Beide teksten noemen de schooltuin.","Tekst vergelijken"),
q("Wat staat in tekst B maar niet in tekst A?",["wie in de zomer water kan geven","wat leerlingen kweken","wanneer er wordt gezaaid","dat er onkruid wordt weggehaald"],"Alleen Mats noemt zijn buurvrouw.","Tekst vergelijken"),
q("Wat staat in tekst A maar niet in tekst B?",["wanneer er geoogst wordt","dat je er veel van leert","dat er een grasveld is","dat buiten werken gezond is"],"Tekst A: voor de zomervakantie en in de herfst.","Tekst vergelijken"),
q("Welke zin uit tekst B is een mening?",["Ik vind dat daar een schooltuin moet komen.","Achter onze school ligt een leeg grasveld.","In de zomervakantie wil mijn buurvrouw water geven.","Groeten, Mats"],"'Ik vind' laat een mening zien.","Feit of mening"),
q("Welk woord in tekst B voegt nog een reden toe?",["Bovendien","Achter","alstublieft","Beste"],"'Bovendien' betekent: en ook nog.","Signaalwoord"),
q("Wat betekent 'oogsten'?",["de groenten die klaar zijn binnenhalen","zaadjes in de grond stoppen","onkruid wegtrekken","water geven"],"Het komt na zaaien en verzorgen.","Moeilijk woord"),
]};

const kompas={titel:"De weg vinden",tekst:[
"Tegenwoordig vertelt een telefoon je precies waar je bent. Vroeger was dat veel lastiger, vooral op zee. Daar zie je geen huizen, wegen of bomen waaraan je kunt zien waar je bent.",
"Zeelieden keken daarom naar de hemel. Overdag hielp de stand van de zon. 's Nachts gebruikten ze op het noordelijk halfrond de Poolster. Die ster staat bijna precies boven het noorden. Bij bewolkt weer hadden ze daar natuurlijk niets aan.",
"Het kompas bracht uitkomst. In een kompas zit een magnetische naald die vrij kan draaien. De aarde werkt zelf als een grote magneet. Daardoor wijst de naald ongeveer naar het noorden, ook in de mist of in het donker.",
"Toch wist een zeeman met alleen een kompas nog niet waar hij was. Hij wist wel welke kant hij op voer, maar niet hoe ver hij al was. Daarom hield hij ook de snelheid en de tijd bij. Pas veel later kwamen er satellieten, die onze plaats heel nauwkeurig kunnen bepalen."],
v:[
q("Waarom was de weg vinden op zee vooral lastig?",["Er zijn geen huizen of bomen om op te letten.","Het water is er altijd koud.","Er zijn te veel wegen.","De zon schijnt er nooit."],"Alinea 1.","Oorzaak en gevolg"),
q("In alinea 2 staat 'Die ster staat bijna precies boven het noorden.' Welke ster?",["de Poolster","de zon","de maan","elke ster"],"'Die ster' verwijst naar de zin ervoor.","Verwijswoord"),
q("Wanneer had een zeeman niets aan de Poolster?",["bij bewolkt weer","als hij een kompas had","in een heldere nacht","op het noordelijk halfrond"],"Alinea 2, laatste zin.","Informatie zoeken"),
q("Wat betekent 'Het kompas bracht uitkomst'?",["Het kompas loste het probleem op.","Het kompas kwam uit een doos.","Het kompas was heel duur.","Het kompas ging stuk."],"Het werkte ook in mist en donker.","Uitdrukking"),
q("Waardoor wijst de naald ongeveer naar het noorden?",["De aarde werkt als een grote magneet.","De wind duwt de naald.","De zon trekt aan de naald.","Het water draait de naald."],"Alinea 3.","Oorzaak en gevolg"),
q("Wat wist een zeeman met alleen een kompas wél?",["welke kant hij op voer","hoe ver hij al was","hoe diep de zee was","precies waar hij was"],"Alinea 4, tweede zin.","Vraag goed lezen"),
q("Wat hield de zeeman daarom ook bij?",["de snelheid en de tijd","het aantal sterren","de temperatuur","de kleur van het water"],"Alinea 4.","Informatie zoeken"),
q("Wat kwam het laatst?",["satellieten","het kompas","kijken naar de zon","kijken naar de Poolster"],"'Pas veel later kwamen er satellieten.'","Volgorde"),
q("Welk woord geeft in alinea 4 een tegenstelling aan?",["Toch","ook","al","veel"],"'Toch' zegt: ondanks het kompas was er nog een probleem.","Signaalwoord"),
q("Welke titel past ook goed?",["Van sterren tot satellieten","Wonen op een schip","Gevaarlijke zeedieren","Hoe bouw je een telefoon?"],"De tekst beschrijft hulpmiddelen van vroeger tot nu.","Hoofdgedachte"),
]};

const taken=[
{id:"taak1",titel:"Oefentoets lezen, taak 1",delen:[
voorspel("De slimme ekster","Wie een ekster ziet, denkt vaak aan een dief die glimmende dingen steelt. Maar klopt dat wel? Onderzoekers besloten het uit te zoeken.",["wat onderzoekers ontdekten over eksters en glimmende dingen","hoe je een vogelhuisje verft","welke sieraden het duurst zijn","hoe de politie dieven vangt"],"De laatste zin zegt dat onderzoekers het gaan uitzoeken."),
verhaal,rooster,
voorspel("Een huis van ijs","Hoe kun je het warm hebben in een huis dat van sneeuw is gebouwd? Het lijkt onmogelijk. Toch werkt het.",["waarom het in een iglo warmer is dan buiten","hoe je waterijsjes maakt","waar je ski's kunt huren","waarom sneeuw wit is"],"De tekst begint met een vraag over warmte in een sneeuwhuis."),
]},
{id:"taak2",titel:"Oefentoets lezen, taak 2",delen:[
voorspel("Slapen met één oog open","Mensen doen hun ogen dicht als ze slapen. Sommige dieren niet allebei. Daar hebben ze een goede reden voor.",["waarom sommige dieren met één oog open slapen","hoe je een bril kiest","wat mensen dromen","welke dieren het hardst rennen"],"De 'goede reden' wordt vast daarna uitgelegd."),
vergelijk,kompas,
voorspel("Van oud papier naar nieuw","Je gooit een krant in de papierbak. Een paar weken later kan datzelfde papier een doos zijn. Wat gebeurt er in de tussentijd?",["de stappen waarmee oud papier opnieuw gebruikt wordt","hoe je een krant bezorgt","waarom bomen in de herfst bladeren verliezen","hoe je een cadeau inpakt"],"De vraag aan het eind kondigt de stappen aan."),
]},
];

const vak=id=>VAKKEN.find(v=>v.id==id);
vak("ww").n=15;
Object.assign(vak("sp"),{mix:[[x=>x.t=="dictee",10],[x=>x.t!="dictee",5]]});
Object.assign(vak("lt"),{mix:[[x=>!x.fix,8],[x=>x.fix,4]]});
bl.push(verhaal,rooster,vergelijk,kompas);
vak("bl").taken=taken;
