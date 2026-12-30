// Badisches Wörterbuch für die Quizspiele
// 1668 Einträge
const WOERTERBUCH = [
 {
  "dialekt": "Aawu-eschd",
  "hochdeutsch": "nicht genug bekommen, ein Unersättlicher"
 },
 {
  "dialekt": "ab'glabbere",
  "hochdeutsch": "von Ort zu Ort oder von Person zu Person gehen"
 },
 {
  "dialekt": "ab'gmod'ld",
  "hochdeutsch": "zu eng anliegend gekleidet"
 },
 {
  "dialekt": "ab'lugse",
  "hochdeutsch": "etwas ergattern oder abnötigen"
 },
 {
  "dialekt": "ab'murxe",
  "hochdeutsch": "1. Motor abwürgen, 2. jemand töten"
 },
 {
  "dialekt": "ab'pfätze, ab'pfetze",
  "hochdeutsch": "abzwicken"
 },
 {
  "dialekt": "ab'raggere",
  "hochdeutsch": "abmühen"
 },
 {
  "dialekt": "abba!",
  "hochdeutsch": "Achwas!"
 },
 {
  "dialekt": "abdatsche",
  "hochdeutsch": "abschlagen beim Spiel"
 },
 {
  "dialekt": "abdriggle",
  "hochdeutsch": "abtrocknen „Wer driggelt mir's Gschirr ab?“"
 },
 {
  "dialekt": "abkonzle",
  "hochdeutsch": "zurechtweisen, kritisieren"
 },
 {
  "dialekt": "abgratze",
  "hochdeutsch": "1. sterben 2. ein Belag oder Schmutz abkratzen"
 },
 {
  "dialekt": "Aff",
  "hochdeutsch": "Rausch: „Der hat hit in … im G'siicht.“"
 },
 {
  "dialekt": "Ahle",
  "hochdeutsch": "Liebkosung"
 },
 {
  "dialekt": "Alderle",
  "hochdeutsch": "Ausruf des Erstaunens, oder Drohung: „…, bass mer bloß uff“"
 },
 {
  "dialekt": "als-emol",
  "hochdeutsch": "ab und zu einmal"
 },
 {
  "dialekt": "alsfort",
  "hochdeutsch": "immerfort"
 },
 {
  "dialekt": "alsgmach'",
  "hochdeutsch": "allmählich"
 },
 {
  "dialekt": "altgebache",
  "hochdeutsch": "altes Brot oder altmodisch oder spießig"
 },
 {
  "dialekt": "Ärm (d'Ärm)",
  "hochdeutsch": "Mehrzal von Arme"
 },
 {
  "dialekt": "Arschdritt",
  "hochdeutsch": "Tritt in den Hintern"
 },
 {
  "dialekt": "Äsch",
  "hochdeutsch": "Asche"
 },
 {
  "dialekt": "Awueschd'l",
  "hochdeutsch": "1. wildes Kind 2. ein Mensch, der schnell arbeitet"
 },
 {
  "dialekt": "ärjer, erjer",
  "hochdeutsch": "schlimmer"
 },
 {
  "dialekt": "baafiessi",
  "hochdeutsch": "barfüßig"
 },
 {
  "dialekt": "Backsteikäs'",
  "hochdeutsch": "Limburger"
 },
 {
  "dialekt": "Backe",
  "hochdeutsch": "Wange"
 },
 {
  "dialekt": "bädde",
  "hochdeutsch": "beten"
 },
 {
  "dialekt": "baff",
  "hochdeutsch": "sprachlos"
 },
 {
  "dialekt": "bäffze",
  "hochdeutsch": "maulen, motzen"
 },
 {
  "dialekt": "Bagaasch",
  "hochdeutsch": "Schimpfwort, (so gewisse Leute) (frz.: bagage)"
 },
 {
  "dialekt": "Bagedell",
  "hochdeutsch": "Kleinigkeit (frz.: bagatelle)"
 },
 {
  "dialekt": "Baiz",
  "hochdeutsch": "anrüchige Spelunke"
 },
 {
  "dialekt": "baldoowere",
  "hochdeutsch": "Radau machen"
 },
 {
  "dialekt": "Balle",
  "hochdeutsch": "Ball"
 },
 {
  "dialekt": "balles / balleschuckes",
  "hochdeutsch": "Ballspiel"
 },
 {
  "dialekt": "Bäredreck",
  "hochdeutsch": "Lakritz"
 },
 {
  "dialekt": "Bäschdler",
  "hochdeutsch": "Bastler"
 },
 {
  "dialekt": "Bässe",
  "hochdeutsch": "Besen"
 },
 {
  "dialekt": "Bässeschdiel",
  "hochdeutsch": "Besenstiel"
 },
 {
  "dialekt": "bätsche",
  "hochdeutsch": "aufs Wasser schlagen"
 },
 {
  "dialekt": "Batschhond",
  "hochdeutsch": "Kinderhand"
 },
 {
  "dialekt": "bätschnaß",
  "hochdeutsch": "sehr nass"
 },
 {
  "dialekt": "Batze",
  "hochdeutsch": "Klumpen"
 },
 {
  "dialekt": "Beck",
  "hochdeutsch": "Bäcker"
 },
 {
  "dialekt": "bedidde",
  "hochdeutsch": "bedeuten"
 },
 {
  "dialekt": "beduure",
  "hochdeutsch": "bedauern"
 },
 {
  "dialekt": "biegle",
  "hochdeutsch": "bügeln"
 },
 {
  "dialekt": "Bieg'l-iise",
  "hochdeutsch": "Bügeleisen"
 },
 {
  "dialekt": "be-ige",
  "hochdeutsch": "Holz aufsetzen"
 },
 {
  "dialekt": "Bä-im, Baim, Bääm",
  "hochdeutsch": "Bäume"
 },
 {
  "dialekt": "Beng'l",
  "hochdeutsch": "Stecken, Stock oder ein Lausejunge"
 },
 {
  "dialekt": "Beng'lsupp",
  "hochdeutsch": "Schläge (wenn'd nit horchsch, bekommsch Benglsupp)"
 },
 {
  "dialekt": "Bettlad'",
  "hochdeutsch": "Bettgestell"
 },
 {
  "dialekt": "Bettsaicher",
  "hochdeutsch": "Schimpfwort"
 },
 {
  "dialekt": "Bettzieche, Bettzeigs",
  "hochdeutsch": "Bettüberzug"
 },
 {
  "dialekt": "Bibbele",
  "hochdeutsch": "junge Hühner, Küken, empfindliche Person"
 },
 {
  "dialekt": "Bibbeleskäs",
  "hochdeutsch": "Rahmkäse, Quark"
 },
 {
  "dialekt": "biggl'härd",
  "hochdeutsch": "sehr hart"
 },
 {
  "dialekt": "bi-eje",
  "hochdeutsch": "biegen, Reben biegen (Bogen machen)"
 },
 {
  "dialekt": "Büh, Bieh",
  "hochdeutsch": "Speicher"
 },
 {
  "dialekt": "Bipp",
  "hochdeutsch": "Schimpfwort für weibliche Person, die nicht viel kann"
 },
 {
  "dialekt": "bisse",
  "hochdeutsch": "beißen"
 },
 {
  "dialekt": "Bißzong",
  "hochdeutsch": "Beißzange, Kneifzange, keifendes Weib"
 },
 {
  "dialekt": "Bitt",
  "hochdeutsch": "die Bütt"
 },
 {
  "dialekt": "bläche",
  "hochdeutsch": "bezahlen"
 },
 {
  "dialekt": "bläschdere",
  "hochdeutsch": "schnaufen, ächzen"
 },
 {
  "dialekt": "blii-eje, blii-ege",
  "hochdeutsch": "blühen"
 },
 {
  "dialekt": "Bliewes",
  "hochdeutsch": "kein Bleiben, eilig: „Der het kei Bliewes“"
 },
 {
  "dialekt": "Blindholz",
  "hochdeutsch": "Rebholz, das gesteckt wird für eine Jungrebe"
 },
 {
  "dialekt": "Blindschlich",
  "hochdeutsch": "Blindschleiche"
 },
 {
  "dialekt": "Blood'r, Bloodare",
  "hochdeutsch": "Blase, Bläschen"
 },
 {
  "dialekt": "Bloßarsch'",
  "hochdeutsch": "vorwitzige Person, neugierig, (man sagt dieses wort und bleibt die Antwort schuldig) „Der … vun Kuppene (Kuppenheim) wenns reint geht er ins Druckene!“"
 },
 {
  "dialekt": "blotze",
  "hochdeutsch": "fallen lassen"
 },
 {
  "dialekt": "blöü",
  "hochdeutsch": "blau"
 },
 {
  "dialekt": "Blöühu-eschde",
  "hochdeutsch": "Keuchhusten"
 },
 {
  "dialekt": "bludd",
  "hochdeutsch": "halbnackt, offenherzig angezogen oder"
 },
 {
  "dialekt": "Bodd",
  "hochdeutsch": "Dorfbüttel, Dorfbote, auch Briefbote"
 },
 {
  "dialekt": "Bodschamber",
  "hochdeutsch": "Nachttopf (frz.: pot de chambre)"
 },
 {
  "dialekt": "Bogsgiichder",
  "hochdeutsch": "Angstzustände"
 },
 {
  "dialekt": "boone",
  "hochdeutsch": "Schnee räumen"
 },
 {
  "dialekt": "bollere",
  "hochdeutsch": "poltern"
 },
 {
  "dialekt": "bomble",
  "hochdeutsch": "pendeln, schwingen: „Loss dienge Fii-eß nit so bomble!“"
 },
 {
  "dialekt": "Bosse mache",
  "hochdeutsch": "Dummheiten machen"
 },
 {
  "dialekt": "Bräschde",
  "hochdeutsch": "Gebrechen"
 },
 {
  "dialekt": "Brätschl, Bradschl",
  "hochdeutsch": "Brezel"
 },
 {
  "dialekt": "Brätschle, Bradschle",
  "hochdeutsch": "Brezeln"
 },
 {
  "dialekt": "briichd",
  "hochdeutsch": "bräuchte"
 },
 {
  "dialekt": "Brii-e",
  "hochdeutsch": "Brühe"
 },
 {
  "dialekt": "Brosle, Bressele",
  "hochdeutsch": "Brosamen"
 },
 {
  "dialekt": "bruche kinne",
  "hochdeutsch": "gebrauchen können"
 },
 {
  "dialekt": "bruch'sch",
  "hochdeutsch": "brauchst du"
 },
 {
  "dialekt": "brumme",
  "hochdeutsch": "Geräusch oder Haftstrafe"
 },
 {
  "dialekt": "Bruck, Brigg",
  "hochdeutsch": "Brücke"
 },
 {
  "dialekt": "brunze",
  "hochdeutsch": "urinieren, wasser lassen"
 },
 {
  "dialekt": "B'schiß",
  "hochdeutsch": "Betrug"
 },
 {
  "dialekt": "b'schisse",
  "hochdeutsch": "betrügen, mogeln"
 },
 {
  "dialekt": "Bubb",
  "hochdeutsch": "Puppe"
 },
 {
  "dialekt": "Buuhneschääfe",
  "hochdeutsch": "Bohnenschote"
 },
 {
  "dialekt": "Bulldogg",
  "hochdeutsch": "Traktor"
 },
 {
  "dialekt": "Bur",
  "hochdeutsch": "Bauer"
 },
 {
  "dialekt": "Burjmeischder",
  "hochdeutsch": "Bürgermeister"
 },
 {
  "dialekt": "buschber",
  "hochdeutsch": "ein aufgewecktes Kind"
 },
 {
  "dialekt": "Bussier'schdengl",
  "hochdeutsch": "Jemand, der heftig und oft flirtet (frz.: poussiere)"
 },
 {
  "dialekt": "büssiere, bussiere",
  "hochdeutsch": "flirten"
 },
 {
  "dialekt": "Butsch",
  "hochdeutsch": "dumpfer Schlag"
 },
 {
  "dialekt": "hutsche",
  "hochdeutsch": "schlagen"
 },
 {
  "dialekt": "d'Lidd",
  "hochdeutsch": "die Leute"
 },
 {
  "dialekt": "d'Dir",
  "hochdeutsch": "die Türe"
 },
 {
  "dialekt": "d'Nämme",
  "hochdeutsch": "die Namen"
 },
 {
  "dialekt": "Auue",
  "hochdeutsch": "die Augen"
 },
 {
  "dialekt": "Daag",
  "hochdeutsch": "guten Tag"
 },
 {
  "dialekt": "dabbe",
  "hochdeutsch": "etwas unvorsichtig gehen, „Bass uff, wu'd no dabb'sch!“"
 },
 {
  "dialekt": "dabbi",
  "hochdeutsch": "ungeschickt, dumm"
 },
 {
  "dialekt": "dachdle",
  "hochdeutsch": "schlagen, Ohrfeige geben"
 },
 {
  "dialekt": "Daddarich",
  "hochdeutsch": "Angst, vor Prüfungen"
 },
 {
  "dialekt": "Däschl",
  "hochdeutsch": "kleine Tasche"
 },
 {
  "dialekt": "dädsch",
  "hochdeutsch": "tätest du"
 },
 {
  "dialekt": "dätsch mer nitt mol",
  "hochdeutsch": "tätest du mir nicht mal. würdest du für mich ..."
 },
 {
  "dialekt": "datsche",
  "hochdeutsch": "etwas fest oder glatt schlagen"
 },
 {
  "dialekt": "Datsche",
  "hochdeutsch": "Stockschlag auf die Handinnenseite (früher in der Schule üblich)"
 },
 {
  "dialekt": "Dätschkapp",
  "hochdeutsch": "Schiebermütze"
 },
 {
  "dialekt": "Deerle",
  "hochdeutsch": "Türchen"
 },
 {
  "dialekt": "Deif'l",
  "hochdeutsch": "Teufel"
 },
 {
  "dialekt": "Dengelstock",
  "hochdeutsch": "Dangelstock, Dengl'gschirr,"
 },
 {
  "dialekt": "Mähgeschirr",
  "hochdeutsch": "Kumpf, Wetzstein, Sense"
 },
 {
  "dialekt": "der Daa",
  "hochdeutsch": "der Tag"
 },
 {
  "dialekt": "derfe, derf'sch",
  "hochdeutsch": "darf, du darfst"
 },
 {
  "dialekt": "Dergl",
  "hochdeutsch": "kleiner Kerl"
 },
 {
  "dialekt": "derzwische",
  "hochdeutsch": "dazwischen"
 },
 {
  "dialekt": "dess un säll",
  "hochdeutsch": "dieses und jenes"
 },
 {
  "dialekt": "dessdrum",
  "hochdeutsch": "darum"
 },
 {
  "dialekt": "desletscht",
  "hochdeutsch": "neulich"
 },
 {
  "dialekt": "deswägge / dessdarwegge",
  "hochdeutsch": "deswegen"
 },
 {
  "dialekt": "dichsle",
  "hochdeutsch": "steuern, lenken"
 },
 {
  "dialekt": "Dickriieb",
  "hochdeutsch": "Runkelrübe"
 },
 {
  "dialekt": "die Guutsch",
  "hochdeutsch": "Schaukel"
 },
 {
  "dialekt": "ding Sach",
  "hochdeutsch": "deine Sache"
 },
 {
  "dialekt": "Dinnpfiff",
  "hochdeutsch": "Durchfall"
 },
 {
  "dialekt": "dirmli",
  "hochdeutsch": "schwindlig, taumelig"
 },
 {
  "dialekt": "dischberlächd",
  "hochdeutsch": "Dämmerung"
 },
 {
  "dialekt": "dischbidiere",
  "hochdeutsch": "diskutieren, streiten"
 },
 {
  "dialekt": "dischgariere",
  "hochdeutsch": "plaudern, besprechen"
 },
 {
  "dialekt": "Dickschäddl",
  "hochdeutsch": "sturer Mensch"
 },
 {
  "dialekt": "Dissl",
  "hochdeutsch": "Deichsel"
 },
 {
  "dialekt": "diwwe",
  "hochdeutsch": "drüben"
 },
 {
  "dialekt": "do dro",
  "hochdeutsch": "daran"
 },
 {
  "dialekt": "doderfir",
  "hochdeutsch": "dafür"
 },
 {
  "dialekt": "doderzu",
  "hochdeutsch": "dazu"
 },
 {
  "dialekt": "Do'riß",
  "hochdeutsch": "Tannenreisig"
 },
 {
  "dialekt": "Donne",
  "hochdeutsch": "Tanne"
 },
 {
  "dialekt": "Donnenoodle",
  "hochdeutsch": "Tannennadeln"
 },
 {
  "dialekt": "deese",
  "hochdeutsch": "Halbschlaf, vor sich hindösen"
 },
 {
  "dialekt": "Dräckschbatz",
  "hochdeutsch": "Schimpfwort"
 },
 {
  "dialekt": "drädde",
  "hochdeutsch": "treten, gegen etwas treten Draguner, Dragoner ein Mensch, der andere antreibt"
 },
 {
  "dialekt": "Draatschwieb",
  "hochdeutsch": "Schwatzbase; Frau, die immer alles weiß und weitererzählt"
 },
 {
  "dialekt": "draatsche",
  "hochdeutsch": "über andere reden"
 },
 {
  "dialekt": "drebble, drewwle",
  "hochdeutsch": "1.in die Pedale treten 2.ungeduldig auf der Stelle treten"
 },
 {
  "dialekt": "driwweliere",
  "hochdeutsch": "Hektik machen"
 },
 {
  "dialekt": "driwwer-na",
  "hochdeutsch": "darüber, hinunter"
 },
 {
  "dialekt": "Drohd",
  "hochdeutsch": "Draht"
 },
 {
  "dialekt": "druggse",
  "hochdeutsch": "sich herumdrücken"
 },
 {
  "dialekt": "druff",
  "hochdeutsch": "darauf"
 },
 {
  "dialekt": "drugge",
  "hochdeutsch": "trocken"
 },
 {
  "dialekt": "drum",
  "hochdeutsch": "darum"
 },
 {
  "dialekt": "drunger",
  "hochdeutsch": "darunter"
 },
 {
  "dialekt": "drutze",
  "hochdeutsch": "trotzen"
 },
 {
  "dialekt": "Dibbl",
  "hochdeutsch": "Dummkopf, beschränkt"
 },
 {
  "dialekt": "Dummbabbler",
  "hochdeutsch": "männl. Person, die unbedacht redet"
 },
 {
  "dialekt": "Dumme",
  "hochdeutsch": "Daumen"
 },
 {
  "dialekt": "dunke",
  "hochdeutsch": "Brot in der Suppe tunken oder andere unter Wasser drücken"
 },
 {
  "dialekt": "dupfe",
  "hochdeutsch": "etwas abtupfen"
 },
 {
  "dialekt": "durchschlupfe",
  "hochdeutsch": "hindurchschlüpfen"
 },
 {
  "dialekt": "durkle",
  "hochdeutsch": "torkeln, schwanken"
 },
 {
  "dialekt": "Durschdi",
  "hochdeutsch": "Donnerstag"
 },
 {
  "dialekt": "düssli",
  "hochdeutsch": "schwindlig"
 },
 {
  "dialekt": "düüdle",
  "hochdeutsch": "mehr schlecht als recht auf einem Blasinstrument spielen oder Alkohol trinken"
 },
 {
  "dialekt": "duure",
  "hochdeutsch": "bedauern"
 },
 {
  "dialekt": "Duwak",
  "hochdeutsch": "Tabak"
 },
 {
  "dialekt": "Düwe, Duwe",
  "hochdeutsch": "Tauben"
 },
 {
  "dialekt": "ä bissl",
  "hochdeutsch": "ein bisschen"
 },
 {
  "dialekt": "ä Breggele",
  "hochdeutsch": "kleiner Brocken"
 },
 {
  "dialekt": "ebbes, ewwes",
  "hochdeutsch": "etwas"
 },
 {
  "dialekt": "Emeis, Omeis",
  "hochdeutsch": "Ameise"
 },
 {
  "dialekt": "eewe",
  "hochdeutsch": "eben, plan"
 },
 {
  "dialekt": "eggle",
  "hochdeutsch": "ekeln"
 },
 {
  "dialekt": "ehnder",
  "hochdeutsch": "eher, früher (da sein)"
 },
 {
  "dialekt": "Eichhern'l",
  "hochdeutsch": "Eichhörnchen"
 },
 {
  "dialekt": "ällai",
  "hochdeutsch": "alleine"
 },
 {
  "dialekt": "emmol",
  "hochdeutsch": "einmal"
 },
 {
  "dialekt": "Epflbritsch",
  "hochdeutsch": "Apfelpritsche (Kellerdecke zum Lagern)"
 },
 {
  "dialekt": "Erjer",
  "hochdeutsch": "Frust"
 },
 {
  "dialekt": "erlickere",
  "hochdeutsch": "entdecken"
 },
 {
  "dialekt": "fääge",
  "hochdeutsch": "fegen"
 },
 {
  "dialekt": "faddegraad",
  "hochdeutsch": "schnurgerade oder. jemand, der seinen Prinzipien treu bleibt"
 },
 {
  "dialekt": "figgarich",
  "hochdeutsch": "ungeduldig, nervös"
 },
 {
  "dialekt": "fiichd",
  "hochdeutsch": "feucht"
 },
 {
  "dialekt": "Fiierle",
  "hochdeutsch": "kleines Feuer"
 },
 {
  "dialekt": "Firz",
  "hochdeutsch": "dumme Sachen (mach kei …)"
 },
 {
  "dialekt": "Flätsch",
  "hochdeutsch": "Mund, Grimasse (zieh kei so ä …)"
 },
 {
  "dialekt": "Flättwisch",
  "hochdeutsch": "etwas Heraushängendes („do hengt noch so in Flättwisch“)"
 },
 {
  "dialekt": "Fleischblume",
  "hochdeutsch": "Kuckucksnelke"
 },
 {
  "dialekt": "floddere",
  "hochdeutsch": "stürzen"
 },
 {
  "dialekt": "fobbe",
  "hochdeutsch": "hänseln, auf die Schippe nehmen"
 },
 {
  "dialekt": "Fonges",
  "hochdeutsch": "Fangspiel"
 },
 {
  "dialekt": "Fonni",
  "hochdeutsch": "Stefanie"
 },
 {
  "dialekt": "ferschle",
  "hochdeutsch": "ausfragen"
 },
 {
  "dialekt": "Friddi",
  "hochdeutsch": "Freitag"
 },
 {
  "dialekt": "Frihjohr",
  "hochdeutsch": "Frühjahr"
 },
 {
  "dialekt": "freili, hajo",
  "hochdeutsch": "freilich"
 },
 {
  "dialekt": "freindli",
  "hochdeutsch": "freundlich"
 },
 {
  "dialekt": "fuchzeh",
  "hochdeutsch": "fünfzehn"
 },
 {
  "dialekt": "fuchzig",
  "hochdeutsch": "fünfzig"
 },
 {
  "dialekt": "Fuuder määge",
  "hochdeutsch": "Futter mähen"
 },
 {
  "dialekt": "fuggare",
  "hochdeutsch": "handeln, kaufen, feilschen oder immer rein und raus gehen („fugger nit immer hereno!“)"
 },
 {
  "dialekt": "fummle",
  "hochdeutsch": "putzen oder sexuell belästigen"
 },
 {
  "dialekt": "furt",
  "hochdeutsch": "fortgehen"
 },
 {
  "dialekt": "Furzdrugge",
  "hochdeutsch": "sehr trocken"
 },
 {
  "dialekt": "ge'phalde",
  "hochdeutsch": "behalten, ich habe es behalten"
 },
 {
  "dialekt": "g'falle",
  "hochdeutsch": "schön finden"
 },
 {
  "dialekt": "G'fehr",
  "hochdeutsch": "wildes Toben"
 },
 {
  "dialekt": "g'fitzt",
  "hochdeutsch": "besonders schlau"
 },
 {
  "dialekt": "G'fräs",
  "hochdeutsch": "Lumpenzeug, Plunder"
 },
 {
  "dialekt": "g'heerig",
  "hochdeutsch": "gehörig, „Do g'heert mol uff'grumt, aber, g'herig!“ oder kräftig"
 },
 {
  "dialekt": "g'iche",
  "hochdeutsch": "geeicht"
 },
 {
  "dialekt": "Göulopf",
  "hochdeutsch": "Gugelhupf"
 },
 {
  "dialekt": "g'schdeigt, g'schdeid",
  "hochdeutsch": "ersteigert"
 },
 {
  "dialekt": "g'schirre",
  "hochdeutsch": "Kuh das Riemenzeug anlegen / gut miteinander auskommen"
 },
 {
  "dialekt": "komm'sch mer grad g'schliche!",
  "hochdeutsch": "Du kommst mir gerade recht!"
 },
 {
  "dialekt": "G'schlorp",
  "hochdeutsch": "immer wieder irgendwo hingehen"
 },
 {
  "dialekt": "g'schpässig",
  "hochdeutsch": "seltsam lustig"
 },
 {
  "dialekt": "Gää",
  "hochdeutsch": "Blattwanze"
 },
 {
  "dialekt": "gäckle",
  "hochdeutsch": "spielen mit Kindern"
 },
 {
  "dialekt": "Gäder",
  "hochdeutsch": "zähe Fleischteile"
 },
 {
  "dialekt": "gaffe",
  "hochdeutsch": "dumm gucken, schauen"
 },
 {
  "dialekt": "Gäggele",
  "hochdeutsch": "kleines Ei"
 },
 {
  "dialekt": "gäggelig",
  "hochdeutsch": "körperlich langsam werden (alt)"
 },
 {
  "dialekt": "Gaarde",
  "hochdeutsch": "Garten"
 },
 {
  "dialekt": "Gaardehägl",
  "hochdeutsch": "Gartenzaun"
 },
 {
  "dialekt": "gebrii-eld",
  "hochdeutsch": "laut geschrien, gerufen"
 },
 {
  "dialekt": "geboosd",
  "hochdeutsch": "etwas angestellt"
 },
 {
  "dialekt": "Gedd'l",
  "hochdeutsch": "Patentante"
 },
 {
  "dialekt": "geesch? geesch'schu?",
  "hochdeutsch": "gehst du? gehst Du schon?"
 },
 {
  "dialekt": "Geis, Gais",
  "hochdeutsch": "Ziege"
 },
 {
  "dialekt": "geiße",
  "hochdeutsch": "herumklettern"
 },
 {
  "dialekt": "Geißel",
  "hochdeutsch": "Peitsche"
 },
 {
  "dialekt": "Geißeläck",
  "hochdeutsch": "Wildes Geißblatt"
 },
 {
  "dialekt": "geje, gegge",
  "hochdeutsch": "gegen"
 },
 {
  "dialekt": "geje di, gegge di",
  "hochdeutsch": "gegen dich"
 },
 {
  "dialekt": "Gemudd'l",
  "hochdeutsch": "Durcheinander"
 },
 {
  "dialekt": "genn, gäbbe",
  "hochdeutsch": "geben"
 },
 {
  "dialekt": "gebloogt",
  "hochdeutsch": "geplagt"
 },
 {
  "dialekt": "Gifthaffe",
  "hochdeutsch": "zorniger, böser Mensch"
 },
 {
  "dialekt": "ä Gigg'l",
  "hochdeutsch": "kleine Tüte"
 },
 {
  "dialekt": "Gigl",
  "hochdeutsch": "Hochmut"
 },
 {
  "dialekt": "giegse",
  "hochdeutsch": "mit schlechtem Messer schneiden"
 },
 {
  "dialekt": "i muss gii",
  "hochdeutsch": "ich muss gehen, ich will gehen"
 },
 {
  "dialekt": "Giifl",
  "hochdeutsch": "Stecknadel"
 },
 {
  "dialekt": "Gischpl",
  "hochdeutsch": "zappeliger Mensch"
 },
 {
  "dialekt": "g'lade",
  "hochdeutsch": "geladen"
 },
 {
  "dialekt": "glimpfli",
  "hochdeutsch": "mit Glück"
 },
 {
  "dialekt": "glinze",
  "hochdeutsch": "schauen"
 },
 {
  "dialekt": "glittschi",
  "hochdeutsch": "glatt"
 },
 {
  "dialekt": "Gluck",
  "hochdeutsch": "brütendes Huhn oder Schimpfwort für eine Frau"
 },
 {
  "dialekt": "Gluggser",
  "hochdeutsch": "Schluckauf"
 },
 {
  "dialekt": "g'sääit",
  "hochdeutsch": "gesät"
 },
 {
  "dialekt": "Glumb",
  "hochdeutsch": "Lumpenzeug"
 },
 {
  "dialekt": "Glure",
  "hochdeutsch": "Augen (mach keine so große Augen)"
 },
 {
  "dialekt": "gmächli",
  "hochdeutsch": "langsam"
 },
 {
  "dialekt": "gme-i",
  "hochdeutsch": "leutselig"
 },
 {
  "dialekt": "Gons",
  "hochdeutsch": "Gans"
 },
 {
  "dialekt": "Gosch",
  "hochdeutsch": "Mund"
 },
 {
  "dialekt": "Großgosch",
  "hochdeutsch": "Angeber"
 },
 {
  "dialekt": "Gottsacker",
  "hochdeutsch": "Friedhof"
 },
 {
  "dialekt": "Graddl",
  "hochdeutsch": "Stolz"
 },
 {
  "dialekt": "Guller",
  "hochdeutsch": "Hahn"
 },
 {
  "dialekt": "Gudderle",
  "hochdeutsch": "kleiner Kanister"
 },
 {
  "dialekt": "Guts'l",
  "hochdeutsch": "Bonbon"
 },
 {
  "dialekt": "Gofe",
  "hochdeutsch": "Stecknadeln"
 },
 {
  "dialekt": "Gugg",
  "hochdeutsch": "Tüte"
 },
 {
  "dialekt": "gügge, gugge",
  "hochdeutsch": "schauen"
 },
 {
  "dialekt": "Gugglar",
  "hochdeutsch": "Hahn"
 },
 {
  "dialekt": "Gugummer",
  "hochdeutsch": "Gurke"
 },
 {
  "dialekt": "Gumbe",
  "hochdeutsch": "tiefe Stelle im Bach"
 },
 {
  "dialekt": "gunne",
  "hochdeutsch": "gönnen"
 },
 {
  "dialekt": "ä Güütsch, ä Guutsch",
  "hochdeutsch": "Hängeschaukel"
 },
 {
  "dialekt": "güütsche, guutsche",
  "hochdeutsch": "schaukeln"
 },
 {
  "dialekt": "graudere",
  "hochdeutsch": "sich plagen mit der Arbeit"
 },
 {
  "dialekt": "Hau, s'Höuu oder Höii",
  "hochdeutsch": "Heu, das Heu"
 },
 {
  "dialekt": "Höuu / Hau mache",
  "hochdeutsch": "Heu wenden"
 },
 {
  "dialekt": "Hauschdall",
  "hochdeutsch": "Heustall"
 },
 {
  "dialekt": "Höuuhüffe / Hauhuffe",
  "hochdeutsch": "Heuhaufen"
 },
 {
  "dialekt": "Hauptschdroß",
  "hochdeutsch": "Hauptstraße"
 },
 {
  "dialekt": "Höuuwauwwe",
  "hochdeutsch": "Heuwagen"
 },
 {
  "dialekt": "Haafe / Haffe",
  "hochdeutsch": "Topf"
 },
 {
  "dialekt": "Hääfele / Häffele",
  "hochdeutsch": "kleiner Topf"
 },
 {
  "dialekt": "Haag",
  "hochdeutsch": "Zaun"
 },
 {
  "dialekt": "hääli",
  "hochdeutsch": "heimlich"
 },
 {
  "dialekt": "habbich",
  "hochdeutsch": "schwierig, heikel"
 },
 {
  "dialekt": "häble",
  "hochdeutsch": "flink, rasch gehen"
 },
 {
  "dialekt": "häckle",
  "hochdeutsch": "mit einer kleinen Hacke fein durcharbei- ten"
 },
 {
  "dialekt": "Häcks'l",
  "hochdeutsch": "Kurzfutter (geschnittenes Heu)"
 },
 {
  "dialekt": "Hafekäs'",
  "hochdeutsch": "Kleinigkeit"
 },
 {
  "dialekt": "Hawware",
  "hochdeutsch": "1.Hafer, 2.Rausch"
 },
 {
  "dialekt": "Hix",
  "hochdeutsch": "Schwips, leichter Rausch"
 },
 {
  "dialekt": "Heb-iise",
  "hochdeutsch": "Stemmeisen"
 },
 {
  "dialekt": "heewe",
  "hochdeutsch": "1.hochheben und halten 2.Einen trinken"
 },
 {
  "dialekt": "Ha-imet",
  "hochdeutsch": "Heimat"
 },
 {
  "dialekt": "hebd, s'hebd",
  "hochdeutsch": "das hält"
 },
 {
  "dialekt": "heiseri",
  "hochdeutsch": "heiser"
 },
 {
  "dialekt": "He-iware",
  "hochdeutsch": "Heidelbeeren"
 },
 {
  "dialekt": "hem'ma, hemmer",
  "hochdeutsch": "haben wir"
 },
 {
  "dialekt": "Hemm",
  "hochdeutsch": "Hemd"
 },
 {
  "dialekt": "Hend'l / Häng'l",
  "hochdeutsch": "Streit"
 },
 {
  "dialekt": "hendle / hängle",
  "hochdeutsch": "streiten"
 },
 {
  "dialekt": "Henn",
  "hochdeutsch": "Huhn"
 },
 {
  "dialekt": "Henschi",
  "hochdeutsch": "Handschuh"
 },
 {
  "dialekt": "Borbler",
  "hochdeutsch": "Tompinambur-Schnaps"
 },
 {
  "dialekt": "Hew'omm'",
  "hochdeutsch": "Hebamme"
 },
 {
  "dialekt": "Hewwl",
  "hochdeutsch": "Hebel, oder ungehobelter Mensch"
 },
 {
  "dialekt": "Hiesl",
  "hochdeutsch": "kleines Haus"
 },
 {
  "dialekt": "hiffle",
  "hochdeutsch": "häufeln, z.B. Kartoffeln mit Erde anhäufeln"
 },
 {
  "dialekt": "hingenooch",
  "hochdeutsch": "hinterher, nachher"
 },
 {
  "dialekt": "hinge'rumm",
  "hochdeutsch": "1.um das Gebäude herum 2.hinterrücks"
 },
 {
  "dialekt": "hingerschi",
  "hochdeutsch": "zurück gehen"
 },
 {
  "dialekt": "hingervir",
  "hochdeutsch": "verwirrt"
 },
 {
  "dialekt": "hinne",
  "hochdeutsch": "drin im Haus, hier drinnen"
 },
 {
  "dialekt": "hitt",
  "hochdeutsch": "heute"
 },
 {
  "dialekt": "hobbari",
  "hochdeutsch": "uneben, die Straße ist holprig"
 },
 {
  "dialekt": "Hochzi",
  "hochdeutsch": "Hochzeit"
 },
 {
  "dialekt": "Hochzitter",
  "hochdeutsch": "Bräutigam"
 },
 {
  "dialekt": "hocke, hock di do no",
  "hochdeutsch": "sitzen, setz dich hier hin"
 },
 {
  "dialekt": "hoddlätz",
  "hochdeutsch": "verkehrt herum"
 },
 {
  "dialekt": "hogge",
  "hochdeutsch": "sitzen"
 },
 {
  "dialekt": "Hondkarch",
  "hochdeutsch": "Handkarren"
 },
 {
  "dialekt": "Hondorg'l",
  "hochdeutsch": "Akkordeon, Ziehharmonika"
 },
 {
  "dialekt": "Hooge",
  "hochdeutsch": "Haken"
 },
 {
  "dialekt": "Hoor",
  "hochdeutsch": "Haare"
 },
 {
  "dialekt": "hobbare",
  "hochdeutsch": "schütteln"
 },
 {
  "dialekt": "hobse",
  "hochdeutsch": "hüpfen"
 },
 {
  "dialekt": "hoschbli, haschbli",
  "hochdeutsch": "überhastet"
 },
 {
  "dialekt": "buddle",
  "hochdeutsch": "schnell arbeiten ohne Genauigkeit"
 },
 {
  "dialekt": "Huddler",
  "hochdeutsch": "hektisch arbeitende Person"
 },
 {
  "dialekt": "Hu-etsimbl, Hudsimbl",
  "hochdeutsch": "Schimpfwort"
 },
 {
  "dialekt": "hunds'mü-ed",
  "hochdeutsch": "sehr müde"
 },
 {
  "dialekt": "Hundsbrunser",
  "hochdeutsch": "Randstein, Schutzstein an Häuserecken"
 },
 {
  "dialekt": "Hunni",
  "hochdeutsch": "Honig"
 },
 {
  "dialekt": "hunze",
  "hochdeutsch": "schwer arbeiten"
 },
 {
  "dialekt": "Hüs'erle",
  "hochdeutsch": "Hausgang, Hausflur"
 },
 {
  "dialekt": "hüss, husse",
  "hochdeutsch": "hier draußen"
 },
 {
  "dialekt": "Hutzle",
  "hochdeutsch": "gedörrtes Obst"
 },
 {
  "dialekt": "Hüüs, Huus",
  "hochdeutsch": "Haus"
 },
 {
  "dialekt": "ich sodd'",
  "hochdeutsch": "ich sollte"
 },
 {
  "dialekt": "Ihl",
  "hochdeutsch": "Eule"
 },
 {
  "dialekt": "ing'binge",
  "hochdeutsch": "einbinden"
 },
 {
  "dialekt": "ing'drichtere",
  "hochdeutsch": "ermahnen, belehren"
 },
 {
  "dialekt": "ing'grutzelt",
  "hochdeutsch": "eingeschnurrt"
 },
 {
  "dialekt": "ing'weiche",
  "hochdeutsch": "einweichen"
 },
 {
  "dialekt": "ingbrenne",
  "hochdeutsch": "einbrennen"
 },
 {
  "dialekt": "innerli",
  "hochdeutsch": "innen drin"
 },
 {
  "dialekt": "lse",
  "hochdeutsch": "Eisen"
 },
 {
  "dialekt": "Itzi",
  "hochdeutsch": "der Schlauberger"
 },
 {
  "dialekt": "Itter",
  "hochdeutsch": "Euter"
 },
 {
  "dialekt": "iwwar",
  "hochdeutsch": "über"
 },
 {
  "dialekt": "Iwwargongsmondl",
  "hochdeutsch": "Übergangsmantel (Kleidungsstück im Frühjahr oder Herbst)"
 },
 {
  "dialekt": "iwwari",
  "hochdeutsch": "übrig"
 },
 {
  "dialekt": "iwwarmäßi",
  "hochdeutsch": "übermäßig"
 },
 {
  "dialekt": "iwwarschiini",
  "hochdeutsch": "schattig, das Gelände liegt im Schatten"
 },
 {
  "dialekt": "iwwarschbonnt",
  "hochdeutsch": "überspannt"
 },
 {
  "dialekt": "iwwarziddi",
  "hochdeutsch": "überreif"
 },
 {
  "dialekt": "iwwarzwärch",
  "hochdeutsch": "überzwerch (schwierig)"
 },
 {
  "dialekt": "iwwel",
  "hochdeutsch": "übel, „Der nimmt mir's nit iwwel“, der trägt es nicht nach."
 },
 {
  "dialekt": "jabbse",
  "hochdeutsch": "schnappen"
 },
 {
  "dialekt": "jaunere, juumere",
  "hochdeutsch": "jammern"
 },
 {
  "dialekt": "jemma-neii",
  "hochdeutsch": "Ausruf des Erschreckens"
 },
 {
  "dialekt": "Jommerlabbe",
  "hochdeutsch": "Jammerlappen"
 },
 {
  "dialekt": "juchze",
  "hochdeutsch": "jauchzen"
 },
 {
  "dialekt": "jugge",
  "hochdeutsch": "jucken"
 },
 {
  "dialekt": "Juggbulver",
  "hochdeutsch": "Hagebuttenfrüchte"
 },
 {
  "dialekt": "Jungfer",
  "hochdeutsch": "unverheiratete Frau"
 },
 {
  "dialekt": "Kabbes",
  "hochdeutsch": "Weißkraut"
 },
 {
  "dialekt": "Kaff",
  "hochdeutsch": "abwertend für Dorf"
 },
 {
  "dialekt": "Kapp",
  "hochdeutsch": "Mütze"
 },
 {
  "dialekt": "Käpsele",
  "hochdeutsch": "1. Flaschenverschluss 2. gescheiter Mensch"
 },
 {
  "dialekt": "karonse",
  "hochdeutsch": "1. jemand antreiben 2. die Meinung sagen"
 },
 {
  "dialekt": "Karschd",
  "hochdeutsch": "eine Hacke mit drei Zinken (Gartengerät)"
 },
 {
  "dialekt": "kauzig",
  "hochdeutsch": "ungesellig"
 },
 {
  "dialekt": "Kehrwisch",
  "hochdeutsch": "Handfeger"
 },
 {
  "dialekt": "kei, kai",
  "hochdeutsch": "kein (ich häb kei Zitt)"
 },
 {
  "dialekt": "Kaib",
  "hochdeutsch": "gemeiner Mensch"
 },
 {
  "dialekt": "Kend'l, Känn'l",
  "hochdeutsch": "Dachrinne"
 },
 {
  "dialekt": "Kepfer",
  "hochdeutsch": "Kopfsprung ins Wasser"
 },
 {
  "dialekt": "Keschde",
  "hochdeutsch": "Kastanien"
 },
 {
  "dialekt": "kiddare",
  "hochdeutsch": "kichern, lachen Kiddl"
 },
 {
  "dialekt": "Ki-echle",
  "hochdeutsch": "Küchlein"
 },
 {
  "dialekt": "Kii-e",
  "hochdeutsch": "Kühe"
 },
 {
  "dialekt": "Kinderschuel",
  "hochdeutsch": "Kindergarten"
 },
 {
  "dialekt": "Kinds'daif",
  "hochdeutsch": "Kindstaufe"
 },
 {
  "dialekt": "kinne",
  "hochdeutsch": "können"
 },
 {
  "dialekt": "Gitz'lbuhne",
  "hochdeutsch": "Graupel, leichter Hagel"
 },
 {
  "dialekt": "Kiwwl",
  "hochdeutsch": "Kübel"
 },
 {
  "dialekt": "Klamodde",
  "hochdeutsch": "Kleider, alte Kleider"
 },
 {
  "dialekt": "Klapp",
  "hochdeutsch": "Mund (halt diene Klapp)"
 },
 {
  "dialekt": "Klaue",
  "hochdeutsch": "große Hände"
 },
 {
  "dialekt": "Knepfler",
  "hochdeutsch": "Gehilfe des Nikolaus"
 },
 {
  "dialekt": "knitz",
  "hochdeutsch": "schlau, verschmitzt"
 },
 {
  "dialekt": "Knorre",
  "hochdeutsch": "1. verkrüppelter Ast 2. Knoblauch"
 },
 {
  "dialekt": "Knupper",
  "hochdeutsch": "leichter Stoß"
 },
 {
  "dialekt": "Koched",
  "hochdeutsch": "Maßeinheit (gerade soviel, wie man Essen braucht)"
 },
 {
  "dialekt": "Kommod'",
  "hochdeutsch": "kleiner Schrank mit Schublade"
 },
 {
  "dialekt": "gnoodsche",
  "hochdeutsch": "langsam gehen"
 },
 {
  "dialekt": "groddefaalsch",
  "hochdeutsch": "absolut falsch"
 },
 {
  "dialekt": "Kribbele",
  "hochdeutsch": "Weihnachtskrippe"
 },
 {
  "dialekt": "krutze-dirke",
  "hochdeutsch": "Fluchwort"
 },
 {
  "dialekt": "Kuddl'muddl",
  "hochdeutsch": "ineinander verheddelte Schnüre oder Bänder"
 },
 {
  "dialekt": "Kummet",
  "hochdeutsch": "Halsjoch der Zugtiere"
 },
 {
  "dialekt": "Kumpf",
  "hochdeutsch": "Behälter für Wasser und Wetzstein zum Schärfen der Sense"
 },
 {
  "dialekt": "kuraschiert",
  "hochdeutsch": "mutig (couragiert)"
 },
 {
  "dialekt": "Kuseng",
  "hochdeutsch": "Vetter, Cousin"
 },
 {
  "dialekt": "Kuttle",
  "hochdeutsch": "Eingeweide"
 },
 {
  "dialekt": "Laadsche",
  "hochdeutsch": "ausgetretene Schuhe"
 },
 {
  "dialekt": "Labb",
  "hochdeutsch": "ordinärer Ausdruck für Mund (halt mol diene Labb)"
 },
 {
  "dialekt": "läbbare",
  "hochdeutsch": "mit Wasser spielen"
 },
 {
  "dialekt": "labbarri",
  "hochdeutsch": "dünnflüssig, oder schlaff, welk"
 },
 {
  "dialekt": "läbbisch",
  "hochdeutsch": "albern"
 },
 {
  "dialekt": "Lach",
  "hochdeutsch": "Pfütze"
 },
 {
  "dialekt": "Lafeed",
  "hochdeutsch": "Gesicht"
 },
 {
  "dialekt": "Lagg'l",
  "hochdeutsch": "eingebildeter Mann"
 },
 {
  "dialekt": "Läitseil",
  "hochdeutsch": "Lenk- und Leitseil"
 },
 {
  "dialekt": "läse",
  "hochdeutsch": "lesen"
 },
 {
  "dialekt": "lätz",
  "hochdeutsch": "verkehrt"
 },
 {
  "dialekt": "Lätzhau, Lätzhöu",
  "hochdeutsch": "große Hacke, beidseitg nutzbar"
 },
 {
  "dialekt": "lätzrum",
  "hochdeutsch": "verkehrt herum"
 },
 {
  "dialekt": "löuufe",
  "hochdeutsch": "gehen"
 },
 {
  "dialekt": "löuwarm",
  "hochdeutsch": "lauwarm"
 },
 {
  "dialekt": "lidde",
  "hochdeutsch": "läuten"
 },
 {
  "dialekt": "liide",
  "hochdeutsch": "gut leiden, jemand gern haben"
 },
 {
  "dialekt": "lii-eche",
  "hochdeutsch": "Heu rausziehen mit einem spitzen Haken (Höuulii-echer)"
 },
 {
  "dialekt": "lii-ederli, lidderli",
  "hochdeutsch": "liederlich, schlecht"
 },
 {
  "dialekt": "lii-ere",
  "hochdeutsch": "1.drehen, leiern 2.etwas umschlingen"
 },
 {
  "dialekt": "liin",
  "hochdeutsch": "lasst („liin des gi!“)"
 },
 {
  "dialekt": "Liine",
  "hochdeutsch": "Leinen"
 },
 {
  "dialekt": "linse",
  "hochdeutsch": "mit zusammengekniffenen Augen schauen"
 },
 {
  "dialekt": "lipfe",
  "hochdeutsch": "hochheben"
 },
 {
  "dialekt": "noddle",
  "hochdeutsch": "rütteln"
 },
 {
  "dialekt": "longe",
  "hochdeutsch": "zureichen (long ma mol des Glas)"
 },
 {
  "dialekt": "Lohm'arsch",
  "hochdeutsch": "langsamer Mensch"
 },
 {
  "dialekt": "Loschii",
  "hochdeutsch": "Unterkunft (frz. logis)"
 },
 {
  "dialekt": "lorbare",
  "hochdeutsch": "bestrafen"
 },
 {
  "dialekt": "lüdder, ludder",
  "hochdeutsch": "lauter"
 },
 {
  "dialekt": "Lummele",
  "hochdeutsch": "Lende vom Schlachtvieh"
 },
 {
  "dialekt": "lüt, ludd",
  "hochdeutsch": "laut"
 },
 {
  "dialekt": "Lüüs",
  "hochdeutsch": "Laus"
 },
 {
  "dialekt": "Magge",
  "hochdeutsch": "Fehler („der het siine …“) oder Schaden"
 },
 {
  "dialekt": "mädd",
  "hochdeutsch": "fad"
 },
 {
  "dialekt": "Madde",
  "hochdeutsch": "Wiesen"
 },
 {
  "dialekt": "maloche",
  "hochdeutsch": "hart arbeiten"
 },
 {
  "dialekt": "Mäddle",
  "hochdeutsch": "kleine Wiesen"
 },
 {
  "dialekt": "Mähl",
  "hochdeutsch": "Mehl"
 },
 {
  "dialekt": "Mählbab",
  "hochdeutsch": "1.aus Mehl und Wasser hergestellter Kleister 2.eine pappige Speise"
 },
 {
  "dialekt": "Maidl",
  "hochdeutsch": "Mädchen"
 },
 {
  "dialekt": "maije",
  "hochdeutsch": "mähen"
 },
 {
  "dialekt": "mäkle",
  "hochdeutsch": "tadeln"
 },
 {
  "dialekt": "malaad",
  "hochdeutsch": "krank"
 },
 {
  "dialekt": "Maläschde",
  "hochdeutsch": "leichte Krankheiten"
 },
 {
  "dialekt": "Maleer",
  "hochdeutsch": "Missgeschick (frz. Malheur)"
 },
 {
  "dialekt": "Mänscher",
  "hochdeutsch": "abwertend für Mädchen"
 },
 {
  "dialekt": "ä suwers Mänsch",
  "hochdeutsch": "Anerkennung für hübsche Frau"
 },
 {
  "dialekt": "meecht",
  "hochdeutsch": "möchte"
 },
 {
  "dialekt": "Meesmer",
  "hochdeutsch": "Messner, Kirchendiener"
 },
 {
  "dialekt": "mehner",
  "hochdeutsch": "mehr"
 },
 {
  "dialekt": "mäije, määge",
  "hochdeutsch": "mähen"
 },
 {
  "dialekt": "Mäisch",
  "hochdeutsch": "gequetschtes Obst für Brennerei"
 },
 {
  "dialekt": "Maischder",
  "hochdeutsch": "Meister"
 },
 {
  "dialekt": "meschugge",
  "hochdeutsch": "verrückt (hehr. meschuga)"
 },
 {
  "dialekt": "metzle",
  "hochdeutsch": "schlachten"
 },
 {
  "dialekt": "Middele",
  "hochdeutsch": "Arznei, Medikamente"
 },
 {
  "dialekt": "Engelesdropfe",
  "hochdeutsch": "\"Aechtes Wunderbalsam\" (brennt höllisch!)"
 },
 {
  "dialekt": "mi-eße",
  "hochdeutsch": "müssen"
 },
 {
  "dialekt": "mi-eßt",
  "hochdeutsch": "müsste"
 },
 {
  "dialekt": "Migg",
  "hochdeutsch": "Bremse am Wagen"
 },
 {
  "dialekt": "migge",
  "hochdeutsch": "bremsen"
 },
 {
  "dialekt": "Miggedriller",
  "hochdeutsch": "Bremskurbel"
 },
 {
  "dialekt": "mii-ed",
  "hochdeutsch": "müde"
 },
 {
  "dialekt": "Millich",
  "hochdeutsch": "Milch"
 },
 {
  "dialekt": "Minz",
  "hochdeutsch": "Kleingeld"
 },
 {
  "dialekt": "mirb",
  "hochdeutsch": "mürbe"
 },
 {
  "dialekt": "Mischdhüffe",
  "hochdeutsch": "Misthaufen"
 },
 {
  "dialekt": "Moggele",
  "hochdeutsch": "dicker Mensch"
 },
 {
  "dialekt": "moggli",
  "hochdeutsch": "dicklich"
 },
 {
  "dialekt": "mampfe",
  "hochdeutsch": "kauen, mundvoll kauen"
 },
 {
  "dialekt": "mongle",
  "hochdeutsch": "fehlen, entbehren"
 },
 {
  "dialekt": "monnemorje, munnermorje",
  "hochdeutsch": "morgen früh"
 },
 {
  "dialekt": "Montur",
  "hochdeutsch": "der ganze Anzug"
 },
 {
  "dialekt": "moole",
  "hochdeutsch": "malen"
 },
 {
  "dialekt": "Mooler",
  "hochdeutsch": "Maler"
 },
 {
  "dialekt": "Moor",
  "hochdeutsch": "Mutterschwein"
 },
 {
  "dialekt": "morje",
  "hochdeutsch": "morgen"
 },
 {
  "dialekt": "Moschdkopf",
  "hochdeutsch": "Schimpfwort"
 },
 {
  "dialekt": "motze",
  "hochdeutsch": "kritisieren, schimpfen"
 },
 {
  "dialekt": "Mucks",
  "hochdeutsch": "geringer Laut"
 },
 {
  "dialekt": "Mü-eder",
  "hochdeutsch": "Mutter"
 },
 {
  "dialekt": "muffle",
  "hochdeutsch": "unangenehm riechen"
 },
 {
  "dialekt": "Mugg",
  "hochdeutsch": "Fliege"
 },
 {
  "dialekt": "Muggefug",
  "hochdeutsch": "Malzkaffee"
 },
 {
  "dialekt": "Muggeschiß",
  "hochdeutsch": "Mückenschiss, kleiner Punkt auf einem Bild/Blatt"
 },
 {
  "dialekt": "Mumpfl",
  "hochdeutsch": "ein Bissen, was gerade in den Mund passt"
 },
 {
  "dialekt": "Munges",
  "hochdeutsch": "ein Mensch, der den Gruß nicht erwidert und kaum mit anderen spricht"
 },
 {
  "dialekt": "munkle",
  "hochdeutsch": "geheimnisvoll erzählen, Gerüchte verbreiten"
 },
 {
  "dialekt": "Mür, Muur",
  "hochdeutsch": "Mauer"
 },
 {
  "dialekt": "Mürer, Muurer",
  "hochdeutsch": "Maurer"
 },
 {
  "dialekt": "murgse",
  "hochdeutsch": "schlechte Arbeit machen, fehlerhaft arbeiten"
 },
 {
  "dialekt": "Müs, Muus",
  "hochdeutsch": "Maus"
 },
 {
  "dialekt": "müsare, muusare",
  "hochdeutsch": "mausern"
 },
 {
  "dialekt": "Mutze",
  "hochdeutsch": "Kittel"
 },
 {
  "dialekt": "d'r Muu",
  "hochdeutsch": "der Mond"
 },
 {
  "dialekt": "müüdare, muudere",
  "hochdeutsch": "kränkeln"
 },
 {
  "dialekt": "Muul",
  "hochdeutsch": "Mund"
 },
 {
  "dialekt": "naa",
  "hochdeutsch": "hinab"
 },
 {
  "dialekt": "Nachtihl",
  "hochdeutsch": "Nachteule"
 },
 {
  "dialekt": "Nachtkrabb",
  "hochdeutsch": "Kinderschreck"
 },
 {
  "dialekt": "nadiirli",
  "hochdeutsch": "natürlich"
 },
 {
  "dialekt": "Naggertschisser",
  "hochdeutsch": "nacktes Kind (humorvoll ausgedrückt)"
 },
 {
  "dialekt": "naggerzi",
  "hochdeutsch": "nackt"
 },
 {
  "dialekt": "Näi-fade",
  "hochdeutsch": "Nähfaden"
 },
 {
  "dialekt": "näije",
  "hochdeutsch": "nähen"
 },
 {
  "dialekt": "Nasewasser",
  "hochdeutsch": "Geringfügigkeit"
 },
 {
  "dialekt": "näwwli",
  "hochdeutsch": "neblig"
 },
 {
  "dialekt": "Neegl",
  "hochdeutsch": "Nägel"
 },
 {
  "dialekt": "Nej-ichkäide",
  "hochdeutsch": "Neuigkeiten"
 },
 {
  "dialekt": "nemme",
  "hochdeutsch": "nehmen"
 },
 {
  "dialekt": "Niggerle",
  "hochdeutsch": "Schläfchen"
 },
 {
  "dialekt": "nidd",
  "hochdeutsch": "nicht"
 },
 {
  "dialekt": "nidde'mol",
  "hochdeutsch": "nicht einmal („nidde'mol donkschii hat er g'seit“)"
 },
 {
  "dialekt": "ni-e nix",
  "hochdeutsch": "nie etwas, nichts"
 },
 {
  "dialekt": "Nied",
  "hochdeutsch": "Neid"
 },
 {
  "dialekt": "niemes",
  "hochdeutsch": "niemand"
 },
 {
  "dialekt": "ning'gläärd",
  "hochdeutsch": "hineingeschüttet"
 },
 {
  "dialekt": "niin",
  "hochdeutsch": "neun"
 },
 {
  "dialekt": "niinzig",
  "hochdeutsch": "neunzig"
 },
 {
  "dialekt": "niine",
  "hochdeutsch": "neun Uhr"
 },
 {
  "dialekt": "nimm",
  "hochdeutsch": "nimmer, nicht mehr"
 },
 {
  "dialekt": "ning",
  "hochdeutsch": "hinein"
 },
 {
  "dialekt": "ning'le-je, ninglaie",
  "hochdeutsch": "hinliegen (ins Bett)"
 },
 {
  "dialekt": "nit-darwerd",
  "hochdeutsch": "es lohnt sich nicht"
 },
 {
  "dialekt": "nix",
  "hochdeutsch": "nichts"
 },
 {
  "dialekt": "nimutz",
  "hochdeutsch": "unwert"
 },
 {
  "dialekt": "Noch'barre",
  "hochdeutsch": "Nachbarin"
 },
 {
  "dialekt": "Noht",
  "hochdeutsch": "Naht"
 },
 {
  "dialekt": "nommedags",
  "hochdeutsch": "nachmittags"
 },
 {
  "dialekt": "nongse",
  "hochdeutsch": "weinerlich, quängelig reagieren"
 },
 {
  "dialekt": "Nongsgret'",
  "hochdeutsch": "Heulsuse, Jammerlappen"
 },
 {
  "dialekt": "no-nitt",
  "hochdeutsch": "noch nicht"
 },
 {
  "dialekt": "nooch",
  "hochdeutsch": "nach"
 },
 {
  "dialekt": "noolonge",
  "hochdeutsch": "1. hinfassen. 2. höchst motiviert"
 },
 {
  "dialekt": "Noowe",
  "hochdeutsch": "guten Abend"
 },
 {
  "dialekt": "noowäsche",
  "hochdeutsch": "1. hinschlagen, verprügeln. 2. hinschlagen im Sinne von stürzen"
 },
 {
  "dialekt": "nuff",
  "hochdeutsch": "hinauf"
 },
 {
  "dialekt": "numm",
  "hochdeutsch": "hinüber"
 },
 {
  "dialekt": "niwwer",
  "hochdeutsch": "hinüber"
 },
 {
  "dialekt": "O lätz!",
  "hochdeutsch": "Ausruf der Erschreckens"
 },
 {
  "dialekt": "o'bäffze",
  "hochdeutsch": "anschreien"
 },
 {
  "dialekt": "o'binge",
  "hochdeutsch": "anbinden"
 },
 {
  "dialekt": "O'gsetzter",
  "hochdeutsch": "angesetzter Schnaps"
 },
 {
  "dialekt": "o menno!",
  "hochdeutsch": "bei leichter Verärgerung bei Kindern"
 },
 {
  "dialekt": "o'ronze",
  "hochdeutsch": "ansprechen"
 },
 {
  "dialekt": "o'schugge",
  "hochdeutsch": "anschieben"
 },
 {
  "dialekt": "irnends, irnedz",
  "hochdeutsch": "an irgendeinem Ort"
 },
 {
  "dialekt": "onenonder, onnenonner",
  "hochdeutsch": "aneinander"
 },
 {
  "dialekt": "Ongl",
  "hochdeutsch": "Angel"
 },
 {
  "dialekt": "ongle",
  "hochdeutsch": "angeln"
 },
 {
  "dialekt": "Öngschd, Ongschd",
  "hochdeutsch": "Angst"
 },
 {
  "dialekt": "Ongschdhas",
  "hochdeutsch": "Angsthase"
 },
 {
  "dialekt": "Oüwwedeggl",
  "hochdeutsch": "Augenlid"
 },
 {
  "dialekt": "Öüe",
  "hochdeutsch": "Auge"
 },
 {
  "dialekt": "Owe",
  "hochdeutsch": "Abend"
 },
 {
  "dialekt": "owend's, oweddz",
  "hochdeutsch": "abends"
 },
 {
  "dialekt": "owwe",
  "hochdeutsch": "oben"
 },
 {
  "dialekt": "Owwerdorf, Ewwerdorf",
  "hochdeutsch": "Oberdorf"
 },
 {
  "dialekt": "paffe",
  "hochdeutsch": "rauchen"
 },
 {
  "dialekt": "päb",
  "hochdeutsch": "nahe dran, eng an der Wand, knapp"
 },
 {
  "dialekt": "patzig",
  "hochdeutsch": "nicht gerade freundlich"
 },
 {
  "dialekt": "pfätze",
  "hochdeutsch": "zwicken, kneifen"
 },
 {
  "dialekt": "Pfennifuchser",
  "hochdeutsch": "geiziger Mensch, > Schwabe"
 },
 {
  "dialekt": "Pfiffedeggl",
  "hochdeutsch": "Schlauberger"
 },
 {
  "dialekt": "Pfipfes",
  "hochdeutsch": "Halsweh, starke Erkältung"
 },
 {
  "dialekt": "Pfirschi",
  "hochdeutsch": "Pfirsich"
 },
 {
  "dialekt": "Pflootsch",
  "hochdeutsch": "Schimpfwort für schlampige Frau"
 },
 {
  "dialekt": "Pflegl",
  "hochdeutsch": "Dreschflegel"
 },
 {
  "dialekt": "Pflenzl",
  "hochdeutsch": "Pflanze, empfindlicher Charakter"
 },
 {
  "dialekt": "Pflitterli",
  "hochdeutsch": "der Jüngste, der Kleinste"
 },
 {
  "dialekt": "Pflueg",
  "hochdeutsch": "Pflug"
 },
 {
  "dialekt": "Pflumme",
  "hochdeutsch": "Pflaume"
 },
 {
  "dialekt": "Pfludd",
  "hochdeutsch": "dicke weibliche Person"
 },
 {
  "dialekt": "Pfludde",
  "hochdeutsch": "Grießknödel (Grießpflutte)"
 },
 {
  "dialekt": "Pfohl",
  "hochdeutsch": "Pfahl"
 },
 {
  "dialekt": "Pfrimme",
  "hochdeutsch": "Ginster"
 },
 {
  "dialekt": "palde",
  "hochdeutsch": "behalten"
 },
 {
  "dialekt": "pluschdere",
  "hochdeutsch": "schwer atmen"
 },
 {
  "dialekt": "Pläsier",
  "hochdeutsch": "Freude"
 },
 {
  "dialekt": "plotze",
  "hochdeutsch": "schwerfällig hinfallen"
 },
 {
  "dialekt": "plumpe",
  "hochdeutsch": "Butter machen"
 },
 {
  "dialekt": "Plumpfaß",
  "hochdeutsch": "Butterfass"
 },
 {
  "dialekt": "quengli",
  "hochdeutsch": "unruhig, weinerlich"
 },
 {
  "dialekt": "Quengserli",
  "hochdeutsch": "kleines Kind"
 },
 {
  "dialekt": "racke",
  "hochdeutsch": "schinden, abmühen"
 },
 {
  "dialekt": "Raddegiggl",
  "hochdeutsch": "schlechter Schnaps"
 },
 {
  "dialekt": "Raffel",
  "hochdeutsch": "Gerät zum Heidelbeeren sammeln"
 },
 {
  "dialekt": "Riffe",
  "hochdeutsch": "Raureif"
 },
 {
  "dialekt": "rawose",
  "hochdeutsch": "toben, herumtollen"
 },
 {
  "dialekt": "reduur",
  "hochdeutsch": "zurück (retour)"
 },
 {
  "dialekt": "ra-ille",
  "hochdeutsch": "1.ein Rad vor sich herrollen lassen 2.selbst schnell gehen"
 },
 {
  "dialekt": "Raije, Rägge",
  "hochdeutsch": "Regen"
 },
 {
  "dialekt": "Raijewädder",
  "hochdeutsch": "Regenwetter"
 },
 {
  "dialekt": "raine",
  "hochdeutsch": "regnen"
 },
 {
  "dialekt": "Raismateis, Rematiss",
  "hochdeutsch": "Rheumatismus"
 },
 {
  "dialekt": "retzle",
  "hochdeutsch": "nach der Weinlese die noch hängen-gebliebenen Trauben suchen"
 },
 {
  "dialekt": "Ring",
  "hochdeutsch": "Rhein"
 },
 {
  "dialekt": "Rhingschnog",
  "hochdeutsch": "Rheinschnake"
 },
 {
  "dialekt": "rämmli, rommli",
  "hochdeutsch": "Paarungsbereitschaft von Hasen (Häsin)"
 },
 {
  "dialekt": "ri-edere, rudere",
  "hochdeutsch": "lenken, steuern"
 },
 {
  "dialekt": "her-ri-eschdere",
  "hochdeutsch": "reparieren, ausbessern, zusammenflicken"
 },
 {
  "dialekt": "riewe",
  "hochdeutsch": "reiben"
 },
 {
  "dialekt": "rii-ere",
  "hochdeutsch": "hacken"
 },
 {
  "dialekt": "Rombe",
  "hochdeutsch": "ein großes Stück"
 },
 {
  "dialekt": "Ronze",
  "hochdeutsch": "Bauch"
 },
 {
  "dialekt": "Ronzeblitze",
  "hochdeutsch": "Bauchweh"
 },
 {
  "dialekt": "Rosskeschde",
  "hochdeutsch": "Rosskastanie"
 },
 {
  "dialekt": "rucke",
  "hochdeutsch": "rücken, beiseite rücken"
 },
 {
  "dialekt": "Rucke, Buckel",
  "hochdeutsch": "Rücken"
 },
 {
  "dialekt": "Ruckkorb",
  "hochdeutsch": "Tragekorb auf dem Rücken, Rückkorb"
 },
 {
  "dialekt": "rum",
  "hochdeutsch": "herum"
 },
 {
  "dialekt": "rumm-drebble",
  "hochdeutsch": "ungeduldig sein, nicht still stehen können"
 },
 {
  "dialekt": "rumm-grueschdle",
  "hochdeutsch": "arbeiten, suchen, ordnen"
 },
 {
  "dialekt": "rumm-scheese",
  "hochdeutsch": "viel unterwegs sein mit dem Fahrzeug"
 },
 {
  "dialekt": "Rumpfl",
  "hochdeutsch": "Falte"
 },
 {
  "dialekt": "rumpfle",
  "hochdeutsch": "zerknittern"
 },
 {
  "dialekt": "rumrii-ere",
  "hochdeutsch": "rühren mit dem Kochlöffel"
 },
 {
  "dialekt": "Ri-eb",
  "hochdeutsch": "Kopf, oder Rübe"
 },
 {
  "dialekt": "Rüsch",
  "hochdeutsch": "Rausch"
 },
 {
  "dialekt": "Rutznoos'",
  "hochdeutsch": "Nasenschleim"
 },
 {
  "dialekt": "s'Fir",
  "hochdeutsch": "das Feuer („ich mach's Fir“)"
 },
 {
  "dialekt": "S'iwwl",
  "hochdeutsch": "das Übel"
 },
 {
  "dialekt": "S'Grimme",
  "hochdeutsch": "Bauchschmerz"
 },
 {
  "dialekt": "s'longt nid",
  "hochdeutsch": "es ist nicht genug („s'longt hinge un vorne nid!“)"
 },
 {
  "dialekt": "s'pressiert",
  "hochdeutsch": "ich bin eilig"
 },
 {
  "dialekt": "sa, g'säit",
  "hochdeutsch": "sagen, gesagt"
 },
 {
  "dialekt": "sääije",
  "hochdeutsch": "sägen"
 },
 {
  "dialekt": "Sackdüech",
  "hochdeutsch": "Taschentuch"
 },
 {
  "dialekt": "Säich, Soaich",
  "hochdeutsch": "Gülle"
 },
 {
  "dialekt": "Säichbrie, Soaichbriie",
  "hochdeutsch": "1. Gülle 2. schlecht schmeckendes Getränk"
 },
 {
  "dialekt": "säiche, soaiche",
  "hochdeutsch": "1. stark regnen 2.Wasser lassen (urinieren)"
 },
 {
  "dialekt": "sakramoschd",
  "hochdeutsch": "Fluch"
 },
 {
  "dialekt": "säll",
  "hochdeutsch": "jenes"
 },
 {
  "dialekt": "Sawackl",
  "hochdeutsch": "Rausch"
 },
 {
  "dialekt": "schäbs",
  "hochdeutsch": "krumm"
 },
 {
  "dialekt": "Schädde",
  "hochdeutsch": "Schatten"
 },
 {
  "dialekt": "schalde",
  "hochdeutsch": "schieben"
 },
 {
  "dialekt": "schasse",
  "hochdeutsch": "fortjagen"
 },
 {
  "dialekt": "Schbicher",
  "hochdeutsch": "Speicher"
 },
 {
  "dialekt": "Schbinatwachtel",
  "hochdeutsch": "Schimpfwort für dummes Weib"
 },
 {
  "dialekt": "Schbonnbengl",
  "hochdeutsch": "ein starker Stab oder Stecken zum Anziehen einer Kette oder eines Seils"
 },
 {
  "dialekt": "schbood",
  "hochdeutsch": "spät"
 },
 {
  "dialekt": "Schärwe",
  "hochdeutsch": "Fasnachtsküchle (in Butter oder Schmalz gebratene Hefeteigstücke)"
 },
 {
  "dialekt": "Schbrissl",
  "hochdeutsch": "kleiner Holzsplitter in der Haut"
 },
 {
  "dialekt": "Schdäät",
  "hochdeutsch": "Holztreppe"
 },
 {
  "dialekt": "Schniitzer",
  "hochdeutsch": "Oberlippenbart"
 },
 {
  "dialekt": "schnarmüle",
  "hochdeutsch": "extrem sparen („Wenn man sich nur das Nötigste leisten kann“)"
 },
 {
  "dialekt": "schnipfle",
  "hochdeutsch": "mit Schere oder Messer kleine Stücke schneiden"
 },
 {
  "dialekt": "Schnoog",
  "hochdeutsch": "Schnake, Stechmücke"
 },
 {
  "dialekt": "schnuddle",
  "hochdeutsch": "schnell und undeutlich sprechen"
 },
 {
  "dialekt": "Schnuffl",
  "hochdeutsch": "abwertend für Mund"
 },
 {
  "dialekt": "schlurfe",
  "hochdeutsch": "beim Gehen die Füße am Boden entlang ziehen"
 },
 {
  "dialekt": "Schnützer",
  "hochdeutsch": "Oberlippenbart"
 },
 {
  "dialekt": "schoddle",
  "hochdeutsch": "schütteln, schaukeln"
 },
 {
  "dialekt": "schoofl",
  "hochdeutsch": "gemein, fies"
 },
 {
  "dialekt": "Seng-gl",
  "hochdeutsch": "zur Rede stellen (in den Senkel stellen)"
 },
 {
  "dialekt": "Schopf",
  "hochdeutsch": "Schuppen"
 },
 {
  "dialekt": "Schpaltklotz",
  "hochdeutsch": "Spaltklotz"
 },
 {
  "dialekt": "Schplien",
  "hochdeutsch": "leicht verrückt, Ideen die man nicht verwirklichen kann (engl. Spleen)"
 },
 {
  "dialekt": "Schuckkarch",
  "hochdeutsch": "Schubkarre"
 },
 {
  "dialekt": "Schwall",
  "hochdeutsch": "kleine Böschung, Randeinfassung eines Rebstücks"
 },
 {
  "dialekt": "schwalle",
  "hochdeutsch": "undeutlich reden"
 },
 {
  "dialekt": "schwarde",
  "hochdeutsch": "schlagen"
 },
 {
  "dialekt": "schwätze",
  "hochdeutsch": "reden"
 },
 {
  "dialekt": "schwong-ge",
  "hochdeutsch": "leichter Rausch"
 },
 {
  "dialekt": "schwonze",
  "hochdeutsch": "affektiert gehen"
 },
 {
  "dialekt": "Seggl",
  "hochdeutsch": "unbeliebte männliche Person"
 },
 {
  "dialekt": "Säli",
  "hochdeutsch": "Säge"
 },
 {
  "dialekt": "Säije",
  "hochdeutsch": "Segen"
 },
 {
  "dialekt": "Sengenesl",
  "hochdeutsch": "Brennnessel"
 },
 {
  "dialekt": "sengle",
  "hochdeutsch": "sich an Brennnessel verbrennen"
 },
 {
  "dialekt": "Sepp",
  "hochdeutsch": "Josef"
 },
 {
  "dialekt": "si-eß",
  "hochdeutsch": "süß"
 },
 {
  "dialekt": "simmer",
  "hochdeutsch": "wir sind"
 },
 {
  "dialekt": "Simbl",
  "hochdeutsch": "Dummkopf"
 },
 {
  "dialekt": "Sind",
  "hochdeutsch": "Sünde"
 },
 {
  "dialekt": "sing",
  "hochdeutsch": "seinem"
 },
 {
  "dialekt": "sinniere",
  "hochdeutsch": "grübeln"
 },
 {
  "dialekt": "suffe",
  "hochdeutsch": "saufen"
 },
 {
  "dialekt": "Süffkutl",
  "hochdeutsch": "Säufer"
 },
 {
  "dialekt": "Suh",
  "hochdeutsch": "Sohn"
 },
 {
  "dialekt": "Sunni / Sunndi(g)",
  "hochdeutsch": "Sonntag"
 },
 {
  "dialekt": "sunndis, sunnigs",
  "hochdeutsch": "sonntags"
 },
 {
  "dialekt": "sunschd",
  "hochdeutsch": "sonst"
 },
 {
  "dialekt": "Sunn",
  "hochdeutsch": "Sonne"
 },
 {
  "dialekt": "sür, sur",
  "hochdeutsch": "sauer"
 },
 {
  "dialekt": "Süre-Buhne",
  "hochdeutsch": "Standbohnen"
 },
 {
  "dialekt": "Sürrompfer",
  "hochdeutsch": "Sauerampfer"
 },
 {
  "dialekt": "Suume",
  "hochdeutsch": "Samen"
 },
 {
  "dialekt": "Tranfunzel",
  "hochdeutsch": "1. langweiliger Mensch 2. schlechtes Licht Lampe"
 },
 {
  "dialekt": "tri-ele",
  "hochdeutsch": "sich verkleckern"
 },
 {
  "dialekt": "trotte",
  "hochdeutsch": "Auspressen der Trauben oder Äpfel"
 },
 {
  "dialekt": "trottle",
  "hochdeutsch": "langsam gehen"
 },
 {
  "dialekt": "Trottwa",
  "hochdeutsch": "Bürgersteig, Gehweg (fr. trottoir)"
 },
 {
  "dialekt": "truerig",
  "hochdeutsch": "traurig"
 },
 {
  "dialekt": "uffenonder, uffenonner",
  "hochdeutsch": "aufeinander"
 },
 {
  "dialekt": "uff",
  "hochdeutsch": "auf"
 },
 {
  "dialekt": "Uhmed",
  "hochdeutsch": "Öhmd, zweite Heuernte"
 },
 {
  "dialekt": "ufmüpfi",
  "hochdeutsch": "aufmüpfig"
 },
 {
  "dialekt": "uff'risse",
  "hochdeutsch": "aufreißen"
 },
 {
  "dialekt": "uff'schdipfle",
  "hochdeutsch": "aufwiegeln"
 },
 {
  "dialekt": "uff-are",
  "hochdeutsch": "auf einer (Bank)"
 },
 {
  "dialekt": "Ugeziffer",
  "hochdeutsch": "Ungeziefer"
 },
 {
  "dialekt": "uh'längschd",
  "hochdeutsch": "unlängst"
 },
 {
  "dialekt": "Uhmues",
  "hochdeutsch": "kleine Probleme bewältigen"
 },
 {
  "dialekt": "um'mache",
  "hochdeutsch": "1. Konkurs anmelden 2. einen Baum fällen"
 },
 {
  "dialekt": "um'moddle",
  "hochdeutsch": "umändern"
 },
 {
  "dialekt": "umknaggse",
  "hochdeutsch": "Knöchel vertreten"
 },
 {
  "dialekt": "ungerschi",
  "hochdeutsch": "hinab"
 },
 {
  "dialekt": "ungerm",
  "hochdeutsch": "unterm"
 },
 {
  "dialekt": "üs'däsche",
  "hochdeutsch": "aus der gekochten Kastanie mit den Zähnen den Kern herausquetschen"
 },
 {
  "dialekt": "üs'schbodde",
  "hochdeutsch": "verspotten"
 },
 {
  "dialekt": "Üsbrechdolder",
  "hochdeutsch": "junge Seitentriebe, die ausgebrochen Yrerden am Rebstock"
 },
 {
  "dialekt": "üsmällige",
  "hochdeutsch": "ausmelken"
 },
 {
  "dialekt": "üsrüme, usrume",
  "hochdeutsch": "ausräumen"
 },
 {
  "dialekt": "üsse, usse",
  "hochdeutsch": "außen"
 },
 {
  "dialekt": "uuliedi",
  "hochdeutsch": "lästig, unangenehm"
 },
 {
  "dialekt": "verleid, verdleid",
  "hochdeutsch": "ängstlich, vor dem was kommt"
 },
 {
  "dialekt": "va'budse",
  "hochdeutsch": "1. alles essen 2. nicht ertragen können"
 },
 {
  "dialekt": "va'gliggare",
  "hochdeutsch": "erklären"
 },
 {
  "dialekt": "va'ebblt",
  "hochdeutsch": "an der Nase herum geführt"
 },
 {
  "dialekt": "va'schdegglt",
  "hochdeutsch": "versteckt"
 },
 {
  "dialekt": "va'zehle",
  "hochdeutsch": "1. erzählen 2. falsch zählen"
 },
 {
  "dialekt": "verdrebblt",
  "hochdeutsch": "zertreten"
 },
 {
  "dialekt": "verhutzlt",
  "hochdeutsch": "ausgetrocknet"
 },
 {
  "dialekt": "Vedderleswirtschaft",
  "hochdeutsch": "Machenschaften, nicht legal"
 },
 {
  "dialekt": "verhunze",
  "hochdeutsch": "ungeschickt etwas kaputt machen"
 },
 {
  "dialekt": "versure",
  "hochdeutsch": "versauern"
 },
 {
  "dialekt": "vorne-no",
  "hochdeutsch": "vorne dran"
 },
 {
  "dialekt": "Wöuuw",
  "hochdeutsch": "Waage"
 },
 {
  "dialekt": "Weschbl",
  "hochdeutsch": "Wespe"
 },
 {
  "dialekt": "wissle",
  "hochdeutsch": "weiß tünchen, weiß anstreichen"
 },
 {
  "dialekt": "wem-ma",
  "hochdeutsch": "wenn wir"
 },
 {
  "dialekt": "Werdi",
  "hochdeutsch": "Werktag"
 },
 {
  "dialekt": "wie-d widd",
  "hochdeutsch": "wie du willst / deine Entscheidung"
 },
 {
  "dialekt": "Wiede",
  "hochdeutsch": "Weiden"
 },
 {
  "dialekt": "wissawie",
  "hochdeutsch": "gegenüber (vis-a-vis)"
 },
 {
  "dialekt": "Wissbaam",
  "hochdeutsch": "lange starke Stange, um die Ladung von Heu oder Stroh fest zu zurren"
 },
 {
  "dialekt": "Wissbaamschlupf",
  "hochdeutsch": "Spezieller Knoten für den Wissbaam"
 },
 {
  "dialekt": "wewware",
  "hochdeutsch": "herumfuchteln"
 },
 {
  "dialekt": "Wöuw",
  "hochdeutsch": "Waage"
 },
 {
  "dialekt": "d'Wohret",
  "hochdeutsch": "Wahrheit"
 },
 {
  "dialekt": "wurgse",
  "hochdeutsch": "hoch würgen"
 },
 {
  "dialekt": "wuhne",
  "hochdeutsch": "wohnen"
 },
 {
  "dialekt": "Wunnerfitz",
  "hochdeutsch": "neugierige Person"
 },
 {
  "dialekt": "Wäscher",
  "hochdeutsch": "enorm großes Ding, Tier oder Mensch"
 },
 {
  "dialekt": "Waldtrauf",
  "hochdeutsch": "Waldrand"
 },
 {
  "dialekt": "womse",
  "hochdeutsch": "prügeln"
 },
 {
  "dialekt": "Wauwe",
  "hochdeutsch": "Wagen"
 },
 {
  "dialekt": "Wauweseil",
  "hochdeutsch": "Wagenseil"
 },
 {
  "dialekt": "wegge-dem",
  "hochdeutsch": "wegen dem"
 },
 {
  "dialekt": "wegge-mir!",
  "hochdeutsch": "meinetwegen"
 },
 {
  "dialekt": "Wäll, Räwäll",
  "hochdeutsch": "Reisigbündel, Rebholzbündel"
 },
 {
  "dialekt": "wällig",
  "hochdeutsch": "welk"
 },
 {
  "dialekt": "Wällebengl",
  "hochdeutsch": "Holzknüppel"
 },
 {
  "dialekt": "Wälschkorn",
  "hochdeutsch": "Mais"
 },
 {
  "dialekt": "wemmer",
  "hochdeutsch": "wenn wir"
 },
 {
  "dialekt": "wärre",
  "hochdeutsch": "werden"
 },
 {
  "dialekt": "Wärr",
  "hochdeutsch": "Maulwurfsgrille"
 },
 {
  "dialekt": "Werschi",
  "hochdeutsch": "1. Wirsing 2. Kopf (bekommsch glich eine uff der Werschi)"
 },
 {
  "dialekt": "wäddare",
  "hochdeutsch": "schimpfen"
 },
 {
  "dialekt": "Wiewer, Wieber",
  "hochdeutsch": "Frauen"
 },
 {
  "dialekt": "wu",
  "hochdeutsch": "wo"
 },
 {
  "dialekt": "wuher",
  "hochdeutsch": "woher"
 },
 {
  "dialekt": "Wurb",
  "hochdeutsch": "Sensegriff"
 },
 {
  "dialekt": "omme schiene Daa",
  "hochdeutsch": "irgendwann"
 },
 {
  "dialekt": "zemble",
  "hochdeutsch": "streiten"
 },
 {
  "dialekt": "zingsle",
  "hochdeutsch": "zündeln, mit Feuer spielen"
 },
 {
  "dialekt": "Ziringe",
  "hochdeutsch": "Flieder"
 },
 {
  "dialekt": "Zischdi",
  "hochdeutsch": "Dienstag"
 },
 {
  "dialekt": "ziddi",
  "hochdeutsch": "reif"
 },
 {
  "dialekt": "Ziddung",
  "hochdeutsch": "Zeitung"
 },
 {
  "dialekt": "z'letschd",
  "hochdeutsch": "zuletzt"
 },
 {
  "dialekt": "z'nachd",
  "hochdeutsch": "nachts, in der Nacht"
 },
 {
  "dialekt": "zottle",
  "hochdeutsch": "schlendern"
 },
 {
  "dialekt": "Zottel",
  "hochdeutsch": "verklebte Haare"
 },
 {
  "dialekt": "zowle",
  "hochdeutsch": "zupfen"
 },
 {
  "dialekt": "Zeigs",
  "hochdeutsch": "Zeug"
 },
 {
  "dialekt": "zomme",
  "hochdeutsch": "zusammen"
 },
 {
  "dialekt": "Ziwl, Zibbl",
  "hochdeutsch": "Zwiebel"
 },
 {
  "dialekt": "Zornigigl",
  "hochdeutsch": "zorniger Mensch"
 },
 {
  "dialekt": "zwiwle",
  "hochdeutsch": "schikanieren"
 },
 {
  "dialekt": "zwazli",
  "hochdeutsch": "unruhig, zappelig"
 },
 {
  "dialekt": "verschachere",
  "hochdeutsch": "verkaufen, tauschen"
 },
 {
  "dialekt": "buche",
  "hochdeutsch": "hauchen oder keuchen"
 },
 {
  "dialekt": "Borbel",
  "hochdeutsch": "Haardutt"
 },
 {
  "dialekt": "verkassemaduggle",
  "hochdeutsch": "für etwas verwenden"
 },
 {
  "dialekt": "rumm, numm",
  "hochdeutsch": "von einer Seite auf die andere"
 },
 {
  "dialekt": "z'letschd, z'erschd",
  "hochdeutsch": "zuletzt, zuerst"
 },
 {
  "dialekt": "ehnder, schbäder",
  "hochdeutsch": "eher, später hingenoch"
 },
 {
  "dialekt": "vornuus",
  "hochdeutsch": "voraus"
 },
 {
  "dialekt": "verlööwe, verlogge",
  "hochdeutsch": "nicht wahr, erfunden und erlogen"
 },
 {
  "dialekt": "versaichd, versoaicht",
  "hochdeutsch": "die Hosen voll mit Dickes (Urin + Stuhl)"
 },
 {
  "dialekt": "ruff, raa",
  "hochdeutsch": "rauf, runter"
 },
 {
  "dialekt": "hingevier",
  "hochdeutsch": "durcheinander"
 },
 {
  "dialekt": "verhuddelt",
  "hochdeutsch": "zerzaust"
 },
 {
  "dialekt": "herre-noh",
  "hochdeutsch": "hin und her"
 },
 {
  "dialekt": "drumm-rumm",
  "hochdeutsch": "drum herum"
 },
 {
  "dialekt": "fadegrad",
  "hochdeutsch": "sehr genau"
 },
 {
  "dialekt": "verschdesch?",
  "hochdeutsch": "hast du verstanden?"
 },
 {
  "dialekt": "hodlätz",
  "hochdeutsch": "verkehrt"
 },
 {
  "dialekt": "villiechd",
  "hochdeutsch": "vielleicht"
 },
 {
  "dialekt": "hähli",
  "hochdeutsch": "leise, unbemerkt"
 },
 {
  "dialekt": "munner-morje",
  "hochdeutsch": "morgen früh"
 },
 {
  "dialekt": "nochenonner",
  "hochdeutsch": "nacheinander"
 },
 {
  "dialekt": "Schdopfe",
  "hochdeutsch": "Stöpsel aus Kork"
 },
 {
  "dialekt": "Ähä",
  "hochdeutsch": "Ja"
 },
 {
  "dialekt": "Hä-ä",
  "hochdeutsch": "Nein"
 },
 {
  "dialekt": "irridiridi?",
  "hochdeutsch": "verwirre ich Dich?"
 },
 {
  "dialekt": "Hagotzack",
  "hochdeutsch": "Herrgott, Sakrament, Nochemol"
 },
 {
  "dialekt": "dipfelesglich",
  "hochdeutsch": "identisch, koinzident"
 },
 {
  "dialekt": "nebbeznu's gonge",
  "hochdeutsch": "fremd gegangen"
 },
 {
  "dialekt": "giehn vunond!",
  "hochdeutsch": "auseinander, Ihr Streithähne!"
 },
 {
  "dialekt": "(i-)Dipfelesschisser",
  "hochdeutsch": "Pedant"
 },
 {
  "dialekt": "Grabbenoddler",
  "hochdeutsch": "Störrischer alter Mann"
 },
 {
  "dialekt": "Bruddler",
  "hochdeutsch": "Beschwerdeträger"
 },
 {
  "dialekt": "nongse",
  "hochdeutsch": "wehleidig klagen"
 },
 {
  "dialekt": "mudere (er mudert ä bissel)",
  "hochdeutsch": "erkältet sein / er laboriert an einer leichten Erkältung (Männergrippe)"
 },
 {
  "dialekt": "ebbes onners",
  "hochdeutsch": "etwas anderes"
 },
 {
  "dialekt": "iiemes",
  "hochdeutsch": "Jemand"
 },
 {
  "dialekt": "niiemes",
  "hochdeutsch": "Niemand"
 },
 {
  "dialekt": "ebbs rechts",
  "hochdeutsch": "hochwertig"
 },
 {
  "dialekt": "Debbich",
  "hochdeutsch": "Tagesdecke auf dem Bett"
 },
 {
  "dialekt": "Eberschde",
  "hochdeutsch": "Haueneberstein"
 },
 {
  "dialekt": "Sondwiir",
  "hochdeutsch": "Sandweier"
 },
 {
  "dialekt": "Helse",
  "hochdeutsch": "Hügelsheim"
 },
 {
  "dialekt": "Balli",
  "hochdeutsch": "Balg"
 },
 {
  "dialekt": "Kuppene",
  "hochdeutsch": "Kuppenheim"
 },
 {
  "dialekt": "Raschdi",
  "hochdeutsch": "Rastatt"
 },
 {
  "dialekt": "Eeschdreich",
  "hochdeutsch": "Österreich"
 },
 {
  "dialekt": "lidderli",
  "hochdeutsch": "schlecht, liederlich"
 },
 {
  "dialekt": "saggzement!",
  "hochdeutsch": "Sack Zement, fluchende Verballhornung von Sakrament"
 },
 {
  "dialekt": "d'Händ im Sack",
  "hochdeutsch": "die Hände in den Hosentaschen"
 },
 {
  "dialekt": "Luugebiddel",
  "hochdeutsch": "Lügner"
 },
 {
  "dialekt": "Labbeduddel",
  "hochdeutsch": "Nichtsnutz"
 },
 {
  "dialekt": "Siidjohn",
  "hochdeutsch": "Hinterlistiger Mensch"
 },
 {
  "dialekt": "Hondhebetz",
  "hochdeutsch": "1. Griff 2. Handlauf am Geländer"
 },
 {
  "dialekt": "allefurzlong",
  "hochdeutsch": "andauernd, in kurzen regelmäßigen Abständen"
 },
 {
  "dialekt": "Babbedegglschachtl",
  "hochdeutsch": "Karton"
 },
 {
  "dialekt": "Gnitzer Schdinker",
  "hochdeutsch": "Gerissener Hund"
 },
 {
  "dialekt": "Schierdor",
  "hochdeutsch": "Scheunentor"
 },
 {
  "dialekt": "Awwa!",
  "hochdeutsch": "1. Achwas, hör bloß auf! Das gibt es doch nicht! 2. Natürlich nicht!"
 },
 {
  "dialekt": "Ibbergongsjäggel",
  "hochdeutsch": "Halbdünnes Jäckchen für zwischen den Jahreszeiten"
 },
 {
  "dialekt": "Rieberessel",
  "hochdeutsch": "Unsensibler Mensch"
 },
 {
  "dialekt": "Rupfiggel",
  "hochdeutsch": "Frecher Kerl"
 },
 {
  "dialekt": "Dunnerweddel",
  "hochdeutsch": "Störrischer Mensch"
 },
 {
  "dialekt": "Malefitzdeifel",
  "hochdeutsch": "Unruhestifter"
 },
 {
  "dialekt": "Saddänner",
  "hochdeutsch": "Satansbraten"
 },
 {
  "dialekt": "Schlabbedengler",
  "hochdeutsch": "Nichtsnutz"
 },
 {
  "dialekt": "Sakramoschder",
  "hochdeutsch": "Unruhestifter"
 },
 {
  "dialekt": "Letzhau",
  "hochdeutsch": "Weible Nichtsnutzin"
 },
 {
  "dialekt": "hottlätz",
  "hochdeutsch": "verwirrt, verkehrt herum"
 },
 {
  "dialekt": "Budderschwämmlesupp",
  "hochdeutsch": "Klare Suppe mit Butterklösschen"
 },
 {
  "dialekt": "Schnitzbierlebaam",
  "hochdeutsch": "Obstbaum mit kleinen Mostbirnchen"
 },
 {
  "dialekt": "gsi-si",
  "hochdeutsch": "gewesen sein"
 },
 {
  "dialekt": "z'fir gsi-si",
  "hochdeutsch": "er/sie ist (das Tal) vorgelaufen"
 },
 {
  "dialekt": "Hä?",
  "hochdeutsch": "Wie bitte?"
 },
 {
  "dialekt": "Sülz",
  "hochdeutsch": "Pansen"
 },
 {
  "dialekt": "gebrennde Mehlsubb",
  "hochdeutsch": "Armenessen"
 },
 {
  "dialekt": "Wurschdsubb",
  "hochdeutsch": "ich bin jo au nitt uff der Wurschdsubb herg'schwomne"
 },
 {
  "dialekt": "Schunke",
  "hochdeutsch": "Schinken"
 },
 {
  "dialekt": "Eenteköpfer",
  "hochdeutsch": "Regionalzug"
 },
 {
  "dialekt": "Haugoogele",
  "hochdeutsch": "Nicht der Hellste"
 },
 {
  "dialekt": "Haderlump",
  "hochdeutsch": "Betrüger"
 },
 {
  "dialekt": "Scheereschliffer",
  "hochdeutsch": "Scherenschleifer (Schimpfwort: keine vertrauensvolle Person)"
 },
 {
  "dialekt": "Honnewaggel",
  "hochdeutsch": "nicht erntzunehmende Person"
 },
 {
  "dialekt": "Schoofseggel",
  "hochdeutsch": "Depp"
 },
 {
  "dialekt": "Brunstulp",
  "hochdeutsch": "blöde Kuh"
 },
 {
  "dialekt": "Schlabbedengler",
  "hochdeutsch": "durchtriebener Nichtsnutz"
 },
 {
  "dialekt": "Hoiblümler",
  "hochdeutsch": "Depp"
 },
 {
  "dialekt": "Lötseggel",
  "hochdeutsch": "Depp"
 },
 {
  "dialekt": "Hudsimbel",
  "hochdeutsch": "arroganter Depp"
 },
 {
  "dialekt": "Dirmel",
  "hochdeutsch": "Depp"
 },
 {
  "dialekt": "Grasdaggl",
  "hochdeutsch": "Depp/Dackel"
 },
 {
  "dialekt": "Regimentsmarie",
  "hochdeutsch": "Familienoberhäuptin / Kommandeurin"
 },
 {
  "dialekt": "d'Lefze hänge lasse",
  "hochdeutsch": "traurig sein"
 },
 {
  "dialekt": "ebbs bessers",
  "hochdeutsch": "hochnäsige Menschen"
 },
 {
  "dialekt": "umenond",
  "hochdeutsch": "umher"
 },
 {
  "dialekt": "Staffel",
  "hochdeutsch": "Steintreppe im Aussenberrich"
 },
 {
  "dialekt": "Stäh",
  "hochdeutsch": "Holztreppe im Innenausbau"
 },
 {
  "dialekt": "Kirchestaffle",
  "hochdeutsch": "klassischer Dorftratsch-Treff"
 },
 {
  "dialekt": "rätsche",
  "hochdeutsch": "tratschen"
 },
 {
  "dialekt": "rätze",
  "hochdeutsch": "aufstacheln"
 },
 {
  "dialekt": "reggene / reene / rain",
  "hochdeutsch": "regnen"
 },
 {
  "dialekt": "Katze raa mache",
  "hochdeutsch": "Unwetter"
 },
 {
  "dialekt": "bäbbig",
  "hochdeutsch": "klebrig"
 },
 {
  "dialekt": "bädschnass",
  "hochdeutsch": "triefend nass"
 },
 {
  "dialekt": "bussiere",
  "hochdeutsch": "flirten"
 },
 {
  "dialekt": "Griesse",
  "hochdeutsch": "Kirschen"
 },
 {
  "dialekt": "Kirschde",
  "hochdeutsch": "Kirschen"
 },
 {
  "dialekt": "Dalle",
  "hochdeutsch": "Beule"
 },
 {
  "dialekt": "Homme",
  "hochdeutsch": "Hügel"
 },
 {
  "dialekt": "Ladschi",
  "hochdeutsch": "großer/ungehobelter Mensch"
 },
 {
  "dialekt": "ludd",
  "hochdeutsch": "laut"
 },
 {
  "dialekt": "Mäni / Mändi",
  "hochdeutsch": "Montag"
 },
 {
  "dialekt": "Miierle",
  "hochdeutsch": "kleines Mäuerchen"
 },
 {
  "dialekt": "Muggesäggele",
  "hochdeutsch": "sehr geringes Abstandsmass"
 },
 {
  "dialekt": "noddle",
  "hochdeutsch": "wackeln, rum reißen"
 },
 {
  "dialekt": "Päper",
  "hochdeutsch": "Blasinstrument"
 },
 {
  "dialekt": "pfuuse",
  "hochdeutsch": "beleidigt sein"
 },
 {
  "dialekt": "schelle",
  "hochdeutsch": "klingeln"
 },
 {
  "dialekt": "schbachdle",
  "hochdeutsch": "gierig essen / verschlingen"
 },
 {
  "dialekt": "tripple / drepple",
  "hochdeutsch": "drängeln"
 },
 {
  "dialekt": "Trottwar",
  "hochdeutsch": "Gehweg (frz.: Trottoir)"
 },
 {
  "dialekt": "Tschoobes",
  "hochdeutsch": "Jacke, Kittel, Mantel"
 },
 {
  "dialekt": "ummesunschd",
  "hochdeutsch": "umsonst"
 },
 {
  "dialekt": "uusruume",
  "hochdeutsch": "ausräumen"
 },
 {
  "dialekt": "verbuzze",
  "hochdeutsch": "hinunterschlingen"
 },
 {
  "dialekt": "verdruggd",
  "hochdeutsch": "schüchtern, verklemmt"
 },
 {
  "dialekt": "verseggle",
  "hochdeutsch": "veräppeln"
 },
 {
  "dialekt": "wahrschiens",
  "hochdeutsch": "wahrscheinlich zustimmend"
 },
 {
  "dialekt": "zabbeduschder",
  "hochdeutsch": "totale Finsternis"
 },
 {
  "dialekt": "Abord",
  "hochdeutsch": "Toilette"
 },
 {
  "dialekt": "Bolle",
  "hochdeutsch": "Kugel"
 },
 {
  "dialekt": "Schnoog",
  "hochdeutsch": "Schnake"
 },
 {
  "dialekt": "Billeddel",
  "hochdeutsch": "Ticket, Fahrschein"
 },
 {
  "dialekt": "ä Maleer",
  "hochdeutsch": "Malheur"
 },
 {
  "dialekt": "Moores",
  "hochdeutsch": "Angst, Furcht"
 },
 {
  "dialekt": "aschnide / oschnide",
  "hochdeutsch": "anschneidend (Kuche)"
 },
 {
  "dialekt": "Alla nott",
  "hochdeutsch": "Also dann,…"
 },
 {
  "dialekt": "Baggaasch",
  "hochdeutsch": "Lumpenpack"
 },
 {
  "dialekt": "s'bressiert",
  "hochdeutsch": "es ist eilig"
 },
 {
  "dialekt": "ä bäbbigs Gutsl",
  "hochdeutsch": "1. klebriges Bonbon 2. anhängliche Person"
 },
 {
  "dialekt": "blotze lasse",
  "hochdeutsch": "fallen lassen"
 },
 {
  "dialekt": "daube Funzel",
  "hochdeutsch": "1. Taschenlampe 2. unterbelichtete Person"
 },
 {
  "dialekt": "forzdrogge",
  "hochdeutsch": "sehr trocken"
 },
 {
  "dialekt": "gruuschdle",
  "hochdeutsch": "herumkramen"
 },
 {
  "dialekt": "Grabb",
  "hochdeutsch": "1. Rabe 2. sehr hässliche Person"
 },
 {
  "dialekt": "Geggerle",
  "hochdeutsch": "(Halbes) Hähnchen"
 },
 {
  "dialekt": "Gääleriebe",
  "hochdeutsch": "Karotten"
 },
 {
  "dialekt": "geschterd",
  "hochdeutsch": "gestern"
 },
 {
  "dialekt": "Vurgsjohr",
  "hochdeutsch": "letztes Jahr"
 },
 {
  "dialekt": "Kusseng",
  "hochdeutsch": "Cousin"
 },
 {
  "dialekt": "Krizweh",
  "hochdeutsch": "Rückenschmerzen"
 },
 {
  "dialekt": "lubfe",
  "hochdeutsch": "heben"
 },
 {
  "dialekt": "Muggedatscher",
  "hochdeutsch": "Fliegenklatsche"
 },
 {
  "dialekt": "Noobett!",
  "hochdeutsch": "Einen schönen guten Abend zusammen!"
 },
 {
  "dialekt": "noohogge",
  "hochdeutsch": "hinsitzen"
 },
 {
  "dialekt": "Ranzepfiffe",
  "hochdeutsch": "Bauchweh"
 },
 {
  "dialekt": "pfetze",
  "hochdeutsch": "kneifen"
 },
 {
  "dialekt": "Pederli",
  "hochdeutsch": "Petersilie"
 },
 {
  "dialekt": "Schnittli",
  "hochdeutsch": "Schnittlauch"
 },
 {
  "dialekt": "Schlabbe",
  "hochdeutsch": "Hausschuh"
 },
 {
  "dialekt": "Sunnewirbele",
  "hochdeutsch": "Feldsalat"
 },
 {
  "dialekt": "schnuufe",
  "hochdeutsch": "atmen"
 },
 {
  "dialekt": "selles, sell",
  "hochdeutsch": "dasjenige"
 },
 {
  "dialekt": "seller",
  "hochdeutsch": "derjenige"
 },
 {
  "dialekt": "Salli!",
  "hochdeutsch": "Hallo!"
 },
 {
  "dialekt": "Mach kei Fürz!",
  "hochdeutsch": "Mach keine Dummheiten"
 },
 {
  "dialekt": "Schwätz kei Babb!",
  "hochdeutsch": "Erzähl mir keine Märchen!"
 },
 {
  "dialekt": "G'schpraddel",
  "hochdeutsch": "1. Zeugs 2. Theater machen"
 },
 {
  "dialekt": "D'Sun schingt schu long!",
  "hochdeutsch": "Zeit zum Aufstehn!!"
 },
 {
  "dialekt": "Höuwöuwedissel, Hauwauedissel",
  "hochdeutsch": "Heiwagendeichsel"
 },
 {
  "dialekt": "hingerschi",
  "hochdeutsch": "rückwärts"
 },
 {
  "dialekt": "virschi",
  "hochdeutsch": "vorwärts"
 },
 {
  "dialekt": "Gawwel",
  "hochdeutsch": "Gabel"
 },
 {
  "dialekt": "Grutzebibbelefasenacht!",
  "hochdeutsch": "Fluch"
 },
 {
  "dialekt": "Goschmussi",
  "hochdeutsch": "Mundharmonika"
 },
 {
  "dialekt": "aaner päpere",
  "hochdeutsch": "einen Heben"
 },
 {
  "dialekt": "hafferes ho'",
  "hochdeutsch": "betrunken sein"
 },
 {
  "dialekt": "longe Haxe",
  "hochdeutsch": "langes Gebein"
 },
 {
  "dialekt": "Klepperle",
  "hochdeutsch": "magere Person"
 },
 {
  "dialekt": "guudsche",
  "hochdeutsch": "mit dem Stuhl wippen/schaukeln"
 },
 {
  "dialekt": "Sackrattepfetzer",
  "hochdeutsch": "Frauenheld, Hallodri"
 },
 {
  "dialekt": "Fuss",
  "hochdeutsch": "gesamter Beinbereich, vom kleinen Zeh bis zum Oberschenkelhalsknochen"
 },
 {
  "dialekt": "Klepperkarch",
  "hochdeutsch": "klappriges Fahrrad/Auto"
 },
 {
  "dialekt": "(„X“ wie) Xongverein",
  "hochdeutsch": "Gesangverein"
 },
 {
  "dialekt": "(Schutzblech) kleppert",
  "hochdeutsch": "Schutzblech klappert"
 },
 {
  "dialekt": "Streffer",
  "hochdeutsch": "1. Streif-Kratzer 2. Strafzettel"
 },
 {
  "dialekt": "Schnoogeloch",
  "hochdeutsch": "sumpfiges Wasserloch/Wiese"
 },
 {
  "dialekt": "schlorbe",
  "hochdeutsch": "schlurfen"
 },
 {
  "dialekt": "Badwonn'",
  "hochdeutsch": "Badewanne"
 },
 {
  "dialekt": "Breide Nuudle",
  "hochdeutsch": "sind die bessere Spätzle"
 },
 {
  "dialekt": "Schpargeddi",
  "hochdeutsch": "importierte Nudelspezialität"
 },
 {
  "dialekt": "Brotesoß'",
  "hochdeutsch": "wichtigste Essenszutat"
 },
 {
  "dialekt": "Hunnimugge",
  "hochdeutsch": "Bienen"
 },
 {
  "dialekt": "Schalkarch",
  "hochdeutsch": "Schubkarre"
 },
 {
  "dialekt": "dreiseggelfetze",
  "hochdeutsch": "17:45h"
 },
 {
  "dialekt": "Viertelsechse",
  "hochdeutsch": "17:15h"
 },
 {
  "dialekt": "zehn nach Viertelsechse",
  "hochdeutsch": "kurz vor halb sechs (17:25h)"
 },
 {
  "dialekt": "uffbasse",
  "hochdeutsch": "1. Achtung! 2. Schmiere stehen"
 },
 {
  "dialekt": "dusche",
  "hochdeutsch": "austauschen"
 },
 {
  "dialekt": "Licht abmache",
  "hochdeutsch": "Licht ausschalten"
 },
 {
  "dialekt": "Schesslong",
  "hochdeutsch": "Sofa"
 },
 {
  "dialekt": "Paraplü",
  "hochdeutsch": "Regenschirm (frz.: Parapluie)"
 },
 {
  "dialekt": "Mugg'",
  "hochdeutsch": "Stubenfliege"
 },
 {
  "dialekt": "G'schmeissmugg'",
  "hochdeutsch": "Schmeißfliege"
 },
 {
  "dialekt": "Schopf",
  "hochdeutsch": "Schuppen, Nebengebäude"
 },
 {
  "dialekt": "Gugglfuri",
  "hochdeutsch": "unnötiger Aufwand"
 },
 {
  "dialekt": "uu-gaddi",
  "hochdeutsch": "groß & umständlich zu heben (z.B. ein Behältnis)"
 },
 {
  "dialekt": "ebbene",
  "hochdeutsch": "ungefähr / „an die (z.B. hundert)“"
 },
 {
  "dialekt": "Schneggehiesl",
  "hochdeutsch": "Schneckenhäuschen"
 },
 {
  "dialekt": "Uppsalla!",
  "hochdeutsch": "Hoppla!"
 },
 {
  "dialekt": "hasch Mugge?",
  "hochdeutsch": "Geht's Dir grad nicht gut?"
 },
 {
  "dialekt": "Grumbiere",
  "hochdeutsch": "Kartoffeln"
 },
 {
  "dialekt": "Quetschekuuche",
  "hochdeutsch": "Zwetschgenkuchen"
 },
 {
  "dialekt": "Simbl",
  "hochdeutsch": "Depp"
 },
 {
  "dialekt": "Fierowe / Fierobett",
  "hochdeutsch": "Feierabend"
 },
 {
  "dialekt": "Schlecksl",
  "hochdeutsch": "Konfitüre"
 },
 {
  "dialekt": "d'r Budder",
  "hochdeutsch": "die Butter"
 },
 {
  "dialekt": "Ebberdorf",
  "hochdeutsch": "Oberdorf"
 },
 {
  "dialekt": "Ungerdorf",
  "hochdeutsch": "Unterdorf"
 },
 {
  "dialekt": "d'r Homme nuff",
  "hochdeutsch": "den Hügel hinauf"
 },
 {
  "dialekt": "dribberna-g'schdürzt",
  "hochdeutsch": "hinuntergefallen"
 },
 {
  "dialekt": "suur's Sprudl",
  "hochdeutsch": "Mineralwasser mit Kohlensäure"
 },
 {
  "dialekt": "si-eß' Sprudl",
  "hochdeutsch": "Limonade"
 },
 {
  "dialekt": "Dallewatscher",
  "hochdeutsch": "Depp"
 },
 {
  "dialekt": "Grumbiere no'hängge",
  "hochdeutsch": "Kartoffeln aufsetzen (zum Kochen)"
 },
 {
  "dialekt": "Hundsbrunser",
  "hochdeutsch": "Schutzstein am Haus gegen urinierende Hunde"
 },
 {
  "dialekt": "Hornschröder",
  "hochdeutsch": "Depp"
 },
 {
  "dialekt": "Baggewatsch",
  "hochdeutsch": "Ohrfeige"
 },
 {
  "dialekt": "Watschebaam",
  "hochdeutsch": "„Watschenbaum“, eine ganze „Tracht Prügel“"
 },
 {
  "dialekt": "Wasserstei'",
  "hochdeutsch": "Waschbecken, Spülbecken (aus Stein)"
 },
 {
  "dialekt": "juumere",
  "hochdeutsch": "jammern"
 },
 {
  "dialekt": "Kälbl",
  "hochdeutsch": "kleiner Junge, meist etwas wehleidig"
 },
 {
  "dialekt": "nongse",
  "hochdeutsch": "ständiges jammern, plagend"
 },
 {
  "dialekt": "Bloog",
  "hochdeutsch": "1. Gruppe von Menschen 2. Menschheitsschicksal, Plage, 3. abwertend für Kind"
 },
 {
  "dialekt": "(Rum-) Nongser",
  "hochdeutsch": "Person, die anderen Mitmenschen jesusmässig auf die Nüsse geht"
 },
 {
  "dialekt": "sakramentsmässig",
  "hochdeutsch": "Synonym: unglaublich, tierisch,"
 },
 {
  "dialekt": "ä Fidzele",
  "hochdeutsch": "Badische Masseinheit für „ein ganz kleines Stückchen“"
 },
 {
  "dialekt": "Kawenzmonn",
  "hochdeutsch": "riesiger Mann, evtl. mit großem Bauchumfang"
 },
 {
  "dialekt": "Morzdrum",
  "hochdeutsch": "korpulente Frau, gemeinhin auch gerne mal als „Waschweib“ bezeichnet"
 },
 {
  "dialekt": "MortzAtzventzkrontzkertz",
  "hochdeutsch": "Wort mit 5 „tz“"
 },
 {
  "dialekt": "Achduschande",
  "hochdeutsch": "stärker gemeinter Ausruf für „Hoppla“"
 },
 {
  "dialekt": "ujuuses",
  "hochdeutsch": "achherrjemine"
 },
 {
  "dialekt": "Ulschder",
  "hochdeutsch": "schwerer Wintermantel aus Tuch/Wolle"
 },
 {
  "dialekt": "Boddschamber",
  "hochdeutsch": "Nachttopf, franz.: „pot de chambre“"
 },
 {
  "dialekt": "(rum-) schugge",
  "hochdeutsch": "(herum-) schubsen"
 },
 {
  "dialekt": "ra'bengle",
  "hochdeutsch": "1. herunterpurzeln 2. Baumobst ernten"
 },
 {
  "dialekt": "Suuribbel, Süüriwwel",
  "hochdeutsch": "säuerlicher Most, qualitativ nicht ganz aus dem oberen Regalfach"
 },
 {
  "dialekt": "Uffsatz schriewe",
  "hochdeutsch": "Aufsatz schreiben (Schulfach „Deutsch“)"
 },
 {
  "dialekt": "Hänglmoschd",
  "hochdeutsch": "minderwertiger, streitstiftender Most"
 },
 {
  "dialekt": "hängle",
  "hochdeutsch": "streiten"
 },
 {
  "dialekt": "pfetzen",
  "hochdeutsch": "kneifen"
 },
 {
  "dialekt": "ä Pfetz",
  "hochdeutsch": "eine Kneifzange"
 },
 {
  "dialekt": "lehn mer e Mark!",
  "hochdeutsch": "unglaublich, zum Kuckuck! (da leih' mir doch einer eine Mark!)"
 },
 {
  "dialekt": "schwätz mer keinfünf Mark in d'Dasch!",
  "hochdeutsch": "Erzähl mir keine Geschichten"
 },
 {
  "dialekt": "schwätz kei Babb",
  "hochdeutsch": "red kein Blödsinn"
 },
 {
  "dialekt": "pfupfere",
  "hochdeutsch": "sich ärgern („dess pfupfert mi jetz doch!“)"
 },
 {
  "dialekt": "fuchse",
  "hochdeutsch": "1. sich ärgern („dess fuchst mi jetz doch!“) 2. Münzspiel an der Hasuwand & Boden"
 },
 {
  "dialekt": "ujuuses, do worz pfuuse",
  "hochdeutsch": "Eieiei, das wird noch Ärger geben"
 },
 {
  "dialekt": "kiiwiedi",
  "hochdeutsch": "wütend, zornig (wie eine Kuh)"
 },
 {
  "dialekt": "(macht mi) ronndeesi",
  "hochdeutsch": "das regt mich tierisch auf"
 },
 {
  "dialekt": "zabbeduschder",
  "hochdeutsch": "wirklich sehr dunkel"
 },
 {
  "dialekt": "Luffbump'",
  "hochdeutsch": "aufgeblasener Taugenichts"
 },
 {
  "dialekt": "Schilleeweschdl-Bruschddiechl",
  "hochdeutsch": "Brusttuch einer Gilet Weste (Mode)"
 },
 {
  "dialekt": "blärre",
  "hochdeutsch": "weinen"
 },
 {
  "dialekt": "Griewe",
  "hochdeutsch": "ausgelassene Speckwürfel"
 },
 {
  "dialekt": "Daig-aff'",
  "hochdeutsch": "eingebildeter Schnösel"
 },
 {
  "dialekt": "Hott Vollee",
  "hochdeutsch": "Haute Volé, Elitäres Gesinde"
 },
 {
  "dialekt": "durchvor",
  "hochdeutsch": "Richtungsangabe: Das Dorf/Tal vor laufen"
 },
 {
  "dialekt": "durchnuff",
  "hochdeutsch": "Richtungsangabe: das Tal in Richtung hintere Ecken durchschreiten"
 },
 {
  "dialekt": "dribbernuff",
  "hochdeutsch": "Richtungsangabe: den Hügel hochschreiten"
 },
 {
  "dialekt": "dribbernibber",
  "hochdeutsch": "Richtungsangabe: über eine Brücke das Gelände wechseln"
 },
 {
  "dialekt": "dribberna'",
  "hochdeutsch": "Richtungsangabe: hinunter, von wo auch immer"
 },
 {
  "dialekt": "lädschi",
  "hochdeutsch": "der Salat ist schon etwas „drüber“"
 },
 {
  "dialekt": "wieschd",
  "hochdeutsch": "wüst, hässlich"
 },
 {
  "dialekt": "än wieschder Grabb",
  "hochdeutsch": "ein hässlicher Vogel, keine attraktive Frau"
 },
 {
  "dialekt": "JesmandJosef!",
  "hochdeutsch": "Kurzform: Ausruf der Verzeiflung/Verwunderung: Jesses, Maria und Josef!"
 },
 {
  "dialekt": "obbedobbe, owwedowwe",
  "hochdeutsch": "droben"
 },
 {
  "dialekt": "Triewle",
  "hochdeutsch": "Träubchen"
 },
 {
  "dialekt": "Truuwe",
  "hochdeutsch": "Trauben"
 },
 {
  "dialekt": "Gitzelbuhne",
  "hochdeutsch": "Graupel"
 },
 {
  "dialekt": "Katze ra g'macht",
  "hochdeutsch": "sehr regnerisch, Schlagwetter"
 },
 {
  "dialekt": "Millich-Hiesl",
  "hochdeutsch": "Milchsammelstelle"
 },
 {
  "dialekt": "wie ä g'sengte Sau",
  "hochdeutsch": "sehr schnell, Raser"
 },
 {
  "dialekt": "Ferz mit Krigge",
  "hochdeutsch": "Blödsinn"
 },
 {
  "dialekt": "nimme do sing g'sehne",
  "hochdeutsch": "nicht mehr da"
 },
 {
  "dialekt": "Noochg'schwischderking",
  "hochdeutsch": "Neffen & Nichten"
 },
 {
  "dialekt": "Noog'schwischderkuhkälbl",
  "hochdeutsch": "Umschreibung einer Person mit sehr komplexen Verwandtschaftsverhältnisse"
 },
 {
  "dialekt": "leggmi om hemm",
  "hochdeutsch": "Ja, leck mich am Hemd"
 },
 {
  "dialekt": "Daagdieb",
  "hochdeutsch": "Gauner"
 },
 {
  "dialekt": "Mischdlach fiehre",
  "hochdeutsch": "Mist ausfahren (auf den Acker)"
 },
 {
  "dialekt": "Geggerle",
  "hochdeutsch": "(halbes) Hähnchen"
 },
 {
  "dialekt": "bräche (z.B. Buhne)",
  "hochdeutsch": "pflücken (z.B. Bohnen)"
 },
 {
  "dialekt": "sodde",
  "hochdeutsch": "sollten"
 },
 {
  "dialekt": "schiints",
  "hochdeutsch": "wahrscheinlich"
 },
 {
  "dialekt": "dozmols",
  "hochdeutsch": "damals"
 },
 {
  "dialekt": "allewiel",
  "hochdeutsch": "ständig"
 },
 {
  "dialekt": "als",
  "hochdeutsch": "immer"
 },
 {
  "dialekt": "alle Dä long",
  "hochdeutsch": "andauernd, jeden Tag"
 },
 {
  "dialekt": "nirnedz",
  "hochdeutsch": "nirgendwo"
 },
 {
  "dialekt": "wungerfitzi, wunnerfitzi",
  "hochdeutsch": "neugierig"
 },
 {
  "dialekt": "Hosseschisser",
  "hochdeutsch": "Angsthase"
 },
 {
  "dialekt": "rumfuuchtle",
  "hochdeutsch": "gestikulieren"
 },
 {
  "dialekt": "Maidle",
  "hochdeutsch": "Mädchen"
 },
 {
  "dialekt": "Zwuggel",
  "hochdeutsch": "kleiner Mensch"
 },
 {
  "dialekt": "ä Gugg",
  "hochdeutsch": "eine Tüte"
 },
 {
  "dialekt": "adjee",
  "hochdeutsch": "Adieu, Tschüss"
 },
 {
  "dialekt": "vergelschdere",
  "hochdeutsch": "jemanden erschrecken"
 },
 {
  "dialekt": "debigsisi, debigwä",
  "hochdeutsch": "dabei gewesen sein"
 },
 {
  "dialekt": "gsi, gwä",
  "hochdeutsch": "gewesen"
 },
 {
  "dialekt": "Pferrschi",
  "hochdeutsch": "Pfirsiche"
 },
 {
  "dialekt": "hebe",
  "hochdeutsch": "halten, nicht lupfen"
 },
 {
  "dialekt": "hingervürschi",
  "hochdeutsch": "verkehrt herum"
 },
 {
  "dialekt": "Erdepfelbabb",
  "hochdeutsch": "Kartoffelbrei"
 },
 {
  "dialekt": "ibberzwerch",
  "hochdeutsch": "aus der Reihe tanzend"
 },
 {
  "dialekt": "letzrum",
  "hochdeutsch": "verkehrt herum"
 },
 {
  "dialekt": "umenondergingele",
  "hochdeutsch": "Arbeit vortäuschen"
 },
 {
  "dialekt": "knaue",
  "hochdeutsch": "hinknieen"
 },
 {
  "dialekt": "Froschgöschel",
  "hochdeutsch": "Löwenmaul"
 },
 {
  "dialekt": "schiebutzi",
  "hochdeutsch": "genieren"
 },
 {
  "dialekt": "Mädelschmegger",
  "hochdeutsch": "Mädchenschwärmer"
 },
 {
  "dialekt": "ä Pfludd",
  "hochdeutsch": "eine stillose blöde Kuh"
 },
 {
  "dialekt": "bäffze",
  "hochdeutsch": "jemanden anschnautzen"
 },
 {
  "dialekt": "bschnodde",
  "hochdeutsch": "zu enge Kleidung"
 },
 {
  "dialekt": "Bätschlach",
  "hochdeutsch": "Wasserpfütze"
 },
 {
  "dialekt": "bludd",
  "hochdeutsch": "nackt"
 },
 {
  "dialekt": "Hilbetritsche, Elwetritsche",
  "hochdeutsch": "Vogelähnliches Fabelwesen"
 },
 {
  "dialekt": "Moo",
  "hochdeutsch": "Mann"
 },
 {
  "dialekt": "kroddefalsch",
  "hochdeutsch": "grundverkehrt"
 },
 {
  "dialekt": "Glumb",
  "hochdeutsch": "altes Zeug"
 },
 {
  "dialekt": "er duurt mi grad",
  "hochdeutsch": "ich bedaure ihn"
 },
 {
  "dialekt": "Graddel",
  "hochdeutsch": "Arroganz"
 },
 {
  "dialekt": "Acherenermerer",
  "hochdeutsch": "Einwohner von Achern (verhaspelt)"
 },
 {
  "dialekt": "Balles",
  "hochdeutsch": "wie Fussball, bloß ohne Regelwerk"
 },
 {
  "dialekt": "baffiesi",
  "hochdeutsch": "barfuß"
 },
 {
  "dialekt": "binond",
  "hochdeutsch": "beieinander"
 },
 {
  "dialekt": "Zudegetz",
  "hochdeutsch": "Bettdecke"
 },
 {
  "dialekt": "Bälljer Blosarsch",
  "hochdeutsch": "Fabelwesen aus Balg (bei Baden-Baden)"
 },
 {
  "dialekt": "nackerzi",
  "hochdeutsch": "nackt"
 },
 {
  "dialekt": "Omlett",
  "hochdeutsch": "Pfannkuchen"
 },
 {
  "dialekt": "verklepperte Eier",
  "hochdeutsch": "Omelett"
 },
 {
  "dialekt": "obbenuus stie, obbenuus gugge",
  "hochdeutsch": "räumlicher Überstand in die Höhe"
 },
 {
  "dialekt": "Honnewaggel",
  "hochdeutsch": "nicht ganz ernstzunehmende Person"
 },
 {
  "dialekt": "Ooschdere",
  "hochdeutsch": "Ostern"
 },
 {
  "dialekt": "Wiehnaachde",
  "hochdeutsch": "Weihnachten"
 },
 {
  "dialekt": "Neijohr",
  "hochdeutsch": "Neujahr"
 },
 {
  "dialekt": "neier Karch",
  "hochdeutsch": "neues Auto"
 },
 {
  "dialekt": "Oohänger",
  "hochdeutsch": "Anhänger"
 },
 {
  "dialekt": "Tschoobes",
  "hochdeutsch": "Jacke"
 },
 {
  "dialekt": "allefurzlong",
  "hochdeutsch": "andauernd"
 },
 {
  "dialekt": "Moschdkopf",
  "hochdeutsch": "Quadratschädel"
 },
 {
  "dialekt": "giegse",
  "hochdeutsch": "quietschen"
 },
 {
  "dialekt": "o'g'stoche",
  "hochdeutsch": "Rausch haben"
 },
 {
  "dialekt": "ra'bisse",
  "hochdeutsch": "runterbeißen"
 },
 {
  "dialekt": "Naijohrsbratschel",
  "hochdeutsch": "Neujahrsbretzel"
 },
 {
  "dialekt": "Bratschel",
  "hochdeutsch": "Bretzel"
 },
 {
  "dialekt": "Mutschle",
  "hochdeutsch": "Einback in der Weihnachtszeit"
 },
 {
  "dialekt": "muulfuul",
  "hochdeutsch": "nicht gerade gesprächig"
 },
 {
  "dialekt": "schwätz odder schiß Bustabe!",
  "hochdeutsch": "Rede mit mir!"
 },
 {
  "dialekt": "numme nit huddle",
  "hochdeutsch": "nur keine Eile"
 },
 {
  "dialekt": "needi",
  "hochdeutsch": "nötig"
 },
 {
  "dialekt": "uuneedi",
  "hochdeutsch": "unnötig"
 },
 {
  "dialekt": "mengsch?",
  "hochdeutsch": "meinst Du wirklich?"
 },
 {
  "dialekt": "bruddli",
  "hochdeutsch": "unzufrieden sein"
 },
 {
  "dialekt": "Hemmglonker",
  "hochdeutsch": "Mensch im Nachthemd"
 },
 {
  "dialekt": "ä weng",
  "hochdeutsch": "wenig"
 },
 {
  "dialekt": "awuuschdle",
  "hochdeutsch": "im Dreck wühlen"
 },
 {
  "dialekt": "arri",
  "hochdeutsch": "sehr"
 },
 {
  "dialekt": "Wasserreserwa",
  "hochdeutsch": "Wasservorrat der Gemeinde"
 },
 {
  "dialekt": "Schisskribbl",
  "hochdeutsch": "nerviges Kind"
 },
 {
  "dialekt": "ä Schlapp",
  "hochdeutsch": "Tratschweib, meist bösartig"
 },
 {
  "dialekt": "ä Schletzmatretz",
  "hochdeutsch": "Tratschweib"
 },
 {
  "dialekt": "Huuschdeguudsel",
  "hochdeutsch": "Hustenbonbon"
 },
 {
  "dialekt": "bäbbigs Guudsel",
  "hochdeutsch": "1. klebriges Bonbon 2. anhängliche Person"
 },
 {
  "dialekt": "Schlotzer",
  "hochdeutsch": "Süssigkeit am Stiel"
 },
 {
  "dialekt": "schlotze",
  "hochdeutsch": "ablecken"
 },
 {
  "dialekt": "Schdimpele",
  "hochdeutsch": "kleiner Stumpen"
 },
 {
  "dialekt": "schiine King",
  "hochdeutsch": "gutaussehende, teils goldige Kinder"
 },
 {
  "dialekt": "Schlenzer",
  "hochdeutsch": "Riß"
 },
 {
  "dialekt": "schlenze",
  "hochdeutsch": "1. etwas aufreißen 2. schlendern"
 },
 {
  "dialekt": "schlengere",
  "hochdeutsch": "schlenkern"
 },
 {
  "dialekt": "Schlawiddi",
  "hochdeutsch": "Kopfhaar"
 },
 {
  "dialekt": "schlombare",
  "hochdeutsch": "unordentlich sein"
 },
 {
  "dialekt": "Schlorum",
  "hochdeutsch": "geringschätzig für Habseligkeiten"
 },
 {
  "dialekt": "schmecke",
  "hochdeutsch": "riechen"
 },
 {
  "dialekt": "Schdubb'",
  "hochdeutsch": "Wohnzimmer"
 },
 {
  "dialekt": "Schdrupfer",
  "hochdeutsch": "Schrubber"
 },
 {
  "dialekt": "schdupfle",
  "hochdeutsch": "frotzeln, aufrührig"
 },
 {
  "dialekt": "schdibarre, abschdibarre",
  "hochdeutsch": "stützen, abstützen"
 },
 {
  "dialekt": "Scheeß",
  "hochdeutsch": "Chaise, Transporthilfe, großes Korbgefleicht mit Rädern"
 },
 {
  "dialekt": "Märkscheeß",
  "hochdeutsch": "Marktchaise, Transporthilfe,"
 },
 {
  "dialekt": "schbränze",
  "hochdeutsch": "gießen"
 },
 {
  "dialekt": "Schbicher",
  "hochdeutsch": "Speicher (Lagerort, keine Gigabite)"
 },
 {
  "dialekt": "Schbinnhuddel",
  "hochdeutsch": "Spinnennetz, -faden"
 },
 {
  "dialekt": "Sackduch",
  "hochdeutsch": "Taschentuch"
 },
 {
  "dialekt": "schäbs",
  "hochdeutsch": "krumm, schief"
 },
 {
  "dialekt": "Rupfl",
  "hochdeutsch": "ein keckes Mädchen"
 },
 {
  "dialekt": "Brodmehlkuche",
  "hochdeutsch": "Artverwandter vom Flammkuchen, oft mit Kümmel"
 },
 {
  "dialekt": "Pfloodsch",
  "hochdeutsch": "schlampige Frau"
 },
 {
  "dialekt": "achde",
  "hochdeutsch": "Acht Uhr"
 },
 {
  "dialekt": "Käpsele",
  "hochdeutsch": "1. Flaschenverschluß 2. gscheiter Mensch"
 },
 {
  "dialekt": "Konsch'ebbser",
  "hochdeutsch": "ein geschicklicher, gescheiter Mensch"
 },
 {
  "dialekt": "verhunze",
  "hochdeutsch": "schlecht gearbeitet, Ergebnis ist Murks"
 },
 {
  "dialekt": "innerli",
  "hochdeutsch": "innerlich"
 },
 {
  "dialekt": "d'Itter",
  "hochdeutsch": "die Euter"
 },
 {
  "dialekt": "ibberg'schnabbt",
  "hochdeutsch": "verrückt geworden"
 },
 {
  "dialekt": "hopse",
  "hochdeutsch": "hüpfen"
 },
 {
  "dialekt": "g'schdeit",
  "hochdeutsch": "ersteigert > 321... meins!"
 },
 {
  "dialekt": "drille",
  "hochdeutsch": "drehen"
 },
 {
  "dialekt": "dräge, dräje",
  "hochdeutsch": "drehen"
 },
 {
  "dialekt": "driggle",
  "hochdeutsch": "trocknen"
 },
 {
  "dialekt": "drii-ele",
  "hochdeutsch": "verkleckern, tropfen lassen"
 },
 {
  "dialekt": "dresche",
  "hochdeutsch": "schlagen (kommt vom Getreide schlagen)"
 },
 {
  "dialekt": "diffesill",
  "hochdeutsch": "diffizil"
 },
 {
  "dialekt": "dirmli",
  "hochdeutsch": "schwindelig"
 },
 {
  "dialekt": "dischber, duschber",
  "hochdeutsch": "Dämmerlicht, recht dunkel"
 },
 {
  "dialekt": "Do'riß",
  "hochdeutsch": "Tannenreißig"
 },
 {
  "dialekt": "Bubbescheeß",
  "hochdeutsch": "Puppenwagen"
 },
 {
  "dialekt": "Kingerscheeß",
  "hochdeutsch": "Kinderwagen"
 },
 {
  "dialekt": "brunse",
  "hochdeutsch": "urinieren"
 },
 {
  "dialekt": "brosel nit",
  "hochdeutsch": "mach keine Brosamen"
 },
 {
  "dialekt": "mir briche",
  "hochdeutsch": "wir brauchen"
 },
 {
  "dialekt": "ich brichd",
  "hochdeutsch": "ich bräuchte"
 },
 {
  "dialekt": "Bogsgichder",
  "hochdeutsch": "Angstzustände"
 },
 {
  "dialekt": "Gichder",
  "hochdeutsch": "Angst"
 },
 {
  "dialekt": "Blaffo",
  "hochdeutsch": "Zimmerdecke (frz.: plafond = Decke)"
 },
 {
  "dialekt": "abschnabbe",
  "hochdeutsch": "fast sterben"
 },
 {
  "dialekt": "ins Schisse mie'ße",
  "hochdeutsch": "seines Stuhlgangs erleichtern"
 },
 {
  "dialekt": "Logus, Lokus",
  "hochdeutsch": "Toilette, Abort"
 },
 {
  "dialekt": "Abord",
  "hochdeutsch": "Toilette, Lokus"
 },
 {
  "dialekt": "zaggere",
  "hochdeutsch": "pflügen"
 },
 {
  "dialekt": "Wackes",
  "hochdeutsch": "großer Stein"
 },
 {
  "dialekt": "welle",
  "hochdeutsch": "1. welche? 2. wollen"
 },
 {
  "dialekt": "Wochedelbl",
  "hochdeutsch": "Mumps"
 },
 {
  "dialekt": "Wißwing",
  "hochdeutsch": "Weißwein"
 },
 {
  "dialekt": "verzwatzle",
  "hochdeutsch": "verzweifeln"
 },
 {
  "dialekt": "lehre",
  "hochdeutsch": "lernen („Was lehre denn dir in dr Schul?!“)"
 },
 {
  "dialekt": "verroozelt",
  "hochdeutsch": "angebrannt"
 },
 {
  "dialekt": "verkassemaduggle",
  "hochdeutsch": "Regelwerk erklären"
 },
 {
  "dialekt": "verblembere",
  "hochdeutsch": "vergeuden"
 },
 {
  "dialekt": "verläbbere",
  "hochdeutsch": "Wasser oder Most vergeuden, verkleckern"
 },
 {
  "dialekt": "dodazunuus",
  "hochdeutsch": "hinaus"
 },
 {
  "dialekt": "ummoddle",
  "hochdeutsch": "umändern"
 },
 {
  "dialekt": "uh-längschd",
  "hochdeutsch": "vor kurzem"
 },
 {
  "dialekt": "uffmuggse",
  "hochdeutsch": "aufmüpfig"
 },
 {
  "dialekt": "uuf'gmutzt",
  "hochdeutsch": "aufgeputzt"
 },
 {
  "dialekt": "uff'gschieft",
  "hochdeutsch": "aufhetzen"
 },
 {
  "dialekt": "uff der Sau fort ritte",
  "hochdeutsch": "unerträglich, macht mich wütend"
 },
 {
  "dialekt": "verbrunse",
  "hochdeutsch": "aus dem Staub machen"
 },
 {
  "dialekt": "u'gschbitzt",
  "hochdeutsch": "ungespitzt (in den Boden schlagen)"
 },
 {
  "dialekt": "Gnoodscher",
  "hochdeutsch": "sehr langsam arbeitende Mensch"
 },
 {
  "dialekt": "kei Fiduz",
  "hochdeutsch": "keinen Mut"
 },
 {
  "dialekt": "Weschbls'neschd",
  "hochdeutsch": "Wespennest"
 },
 {
  "dialekt": "Pfiffedeggel",
  "hochdeutsch": "durchtriebener Mensch"
 },
 {
  "dialekt": "Bardl",
  "hochdeutsch": "„der“ Bartl - wo anderen zeigt, wo man den Most holt"
 },
 {
  "dialekt": "Hau hunge",
  "hochdeutsch": "Ermahnung zum still sein (nott isch d'Hau hunge!)"
 },
 {
  "dialekt": "gebrennte Mehlsupp'",
  "hochdeutsch": "Armenessen (wirklich arm)"
 },
 {
  "dialekt": "heggerisch",
  "hochdeutsch": "genervt, ärgerlich, ungeduldig (kommt von Friedrich Hecker, Anführer in der Badischen Revolution)"
 },
 {
  "dialekt": "machmol s'groß' Licht o'",
  "hochdeutsch": "Die Deckenbeleuchtung einschalten"
 },
 {
  "dialekt": "Buurekirwe",
  "hochdeutsch": "Stilistisch „wilde“, nicht passende Kombination (Deko, Kleidung,…)"
 },
 {
  "dialekt": "Matthä om Ledschde",
  "hochdeutsch": "aussichtslose wirtschaftliche Situation"
 },
 {
  "dialekt": "s'Grimme",
  "hochdeutsch": "Bauchschmerzen"
 },
 {
  "dialekt": "in da Sailer häng'ge",
  "hochdeutsch": "Traurigkeit empfinden"
 },
 {
  "dialekt": "d'Schwermut",
  "hochdeutsch": "heute: Depression"
 },
 {
  "dialekt": "d'Schwindsuucht",
  "hochdeutsch": "1. Tuberkulose 2. antriebsloser & apathischer Zustand"
 },
 {
  "dialekt": "Irus / Schilling",
  "hochdeutsch": "Einachser, landwirtschaftliches Fahrzeug"
 },
 {
  "dialekt": "ins Schnurre gieh'",
  "hochdeutsch": "An Fastnacht zum Schnurren gehen"
 },
 {
  "dialekt": "wie s'Kätzl om Buch",
  "hochdeutsch": "„als ob man das Kätzchen am Bauch krault“: etwas Wohltuendes, Angenehmes (Gutes Essen, Kompliment, nach langem Arbeitstag…)"
 },
 {
  "dialekt": "raubauzi",
  "hochdeutsch": "harter, mühsam zu kauender (Endivie-)Salat"
 },
 {
  "dialekt": "do stimmt's doch daheim schu nimm'",
  "hochdeutsch": "da fehlt komplett die „gute Kunderstube“ (Erziehung, gutes Betragen)"
 },
 {
  "dialekt": "konsch' mol d'Gosch halde jetzerd?",
  "hochdeutsch": "Kannst Du bitte endlich mal still sein?"
 },
 {
  "dialekt": "Salli!",
  "hochdeutsch": "Hallo, schön Dich zu sehen, wie geht es Dir?"
 },
 {
  "dialekt": "Taak!",
  "hochdeutsch": "Schönen guten Tag!"
 },
 {
  "dialekt": "Moorje!",
  "hochdeutsch": "Gott zum Grusse und einen guten Morgen!"
 },
 {
  "dialekt": "(nott abber) Adjee Hut!",
  "hochdeutsch": "abwinkend: dann kannst Du es vergessen"
 },
 {
  "dialekt": "Gudnaacht",
  "hochdeutsch": "Gute Nacht!"
 },
 {
  "dialekt": "nodd hald nitt!",
  "hochdeutsch": "Dann eben nicht"
 },
 {
  "dialekt": "Leggmi'omKabbg'schisse",
  "hochdeutsch": "ördinäre Version für: Heieiei..!"
 },
 {
  "dialekt": "In d'Schissgass' komme",
  "hochdeutsch": "Schwierigkeiten bekommen"
 },
 {
  "dialekt": "uusg'riichd werre",
  "hochdeutsch": "Kannst ihm/ihr ausrichten, dass…"
 },
 {
  "dialekt": "uff'm Schnäpperle hocke",
  "hochdeutsch": "ganz knapp, am vorderen Ende der Sitzfläche sitzen"
 },
 {
  "dialekt": "Der hat anoch kei Besse' kabbudd'g'fegt",
  "hochdeutsch": "Ein Mann, der sich vor der Arbeit drückt"
 },
 {
  "dialekt": "ä gnizz' Mensch",
  "hochdeutsch": "Frau, Mädchen, entweder faul oder durchtrieben"
 },
 {
  "dialekt": "i kennd' grad Lumbe kozze",
  "hochdeutsch": "enttäuscht und wütend sein"
 },
 {
  "dialekt": "fahre wie ä g'sengte Sau",
  "hochdeutsch": "rasen"
 },
 {
  "dialekt": "nodd abber ab ins Guschee!",
  "hochdeutsch": "dann aber schnell ab ins Bett!"
 },
 {
  "dialekt": "onnfirsich",
  "hochdeutsch": "an und für sich"
 },
 {
  "dialekt": "desledschd",
  "hochdeutsch": "vor kurzem"
 },
 {
  "dialekt": "woischwie'i'mein",
  "hochdeutsch": "unnötges Füllwort ohne Sinn und Verstand"
 },
 {
  "dialekt": "wemm g'heersch Du?",
  "hochdeutsch": "Wer sind deine Eltern?"
 },
 {
  "dialekt": "ingbreche",
  "hochdeutsch": "einbrechen"
 },
 {
  "dialekt": "ä g'mähgde Madd",
  "hochdeutsch": "eine sog. „gemähte Wiese“ (>> Heimspiel, mit links)"
 },
 {
  "dialekt": "Schwoobeseggl",
  "hochdeutsch": "ganz schlimme Beleidigung - wünscht man wirklich Niemandem"
 },
 {
  "dialekt": "Trottwarmaidel",
  "hochdeutsch": "Dirne"
 },
 {
  "dialekt": "Haagsaicher",
  "hochdeutsch": "Schimpfwort, tendenziell für Lehrer"
 },
 {
  "dialekt": "o'ziege, o'zieje",
  "hochdeutsch": "anziehen"
 },
 {
  "dialekt": "Schruuwezieger, Schruuweziejer",
  "hochdeutsch": "Schraubendreher"
 },
 {
  "dialekt": "uusschlenkere",
  "hochdeutsch": "ausschütteln"
 },
 {
  "dialekt": "Buurehooge",
  "hochdeutsch": "Anhängerkupplung am PKW"
 },
 {
  "dialekt": "Krutzebibbelefasenacht",
  "hochdeutsch": "halb verniedlichender Fluch"
 },
 {
  "dialekt": "wißle",
  "hochdeutsch": "weißeln, weiß anstreichen"
 },
 {
  "dialekt": "glichli",
  "hochdeutsch": "identisch"
 },
 {
  "dialekt": "ebbs Klaans kriege / krieje",
  "hochdeutsch": "schwanger sein"
 },
 {
  "dialekt": "Zuggerwadd'",
  "hochdeutsch": "Zuckerwatte"
 },
 {
  "dialekt": "wadde",
  "hochdeutsch": "waten, gehen"
 },
 {
  "dialekt": "d'r Homme na'wadde",
  "hochdeutsch": "den Hügel hinunterlaufen"
 },
 {
  "dialekt": "d'r Baam nuff'kraddle",
  "hochdeutsch": "den Baum hochklettern"
 },
 {
  "dialekt": "dabbe",
  "hochdeutsch": "gehen"
 },
 {
  "dialekt": "d'Zitt dodschla'",
  "hochdeutsch": "die Zeit totschlagen"
 },
 {
  "dialekt": "Gäleriewe",
  "hochdeutsch": "Karotten, Möhren"
 },
 {
  "dialekt": "Kirschdeplotzer, Griessplotz",
  "hochdeutsch": "Kirschkuchen"
 },
 {
  "dialekt": "Luffballoo",
  "hochdeutsch": "Luftballon"
 },
 {
  "dialekt": "Klinglbiddl",
  "hochdeutsch": "Klingelbeutel"
 },
 {
  "dialekt": "Häxebässe Offeloch",
  "hochdeutsch": "Auszählreim"
 },
 {
  "dialekt": "Saläädl",
  "hochdeutsch": "kleine Portion Salat"
 },
 {
  "dialekt": "Kardeiserklees",
  "hochdeutsch": "Kartheußerklöße, Armer Ritter"
 },
 {
  "dialekt": "Räppskischd",
  "hochdeutsch": "altes kleppriges Auto"
 },
 {
  "dialekt": "plotzelosse",
  "hochdeutsch": "fallen lassen"
 },
 {
  "dialekt": "Spächele",
  "hochdeutsch": "1. Anfeuerholz 2. dürrer Mensch"
 },
 {
  "dialekt": "Nommesdaa",
  "hochdeutsch": "Namenstag"
 },
 {
  "dialekt": "do schdaibt's bees'",
  "hochdeutsch": "da liegt vieles im Argen"
 },
 {
  "dialekt": "Zoahraffl",
  "hochdeutsch": "Person mit einer Zahnlücke"
 },
 {
  "dialekt": "hi'ene Gwäxhuus'schieb",
  "hochdeutsch": "kaputte Gewächshausfensterscheibe"
 },
 {
  "dialekt": "roaidle, durchg'roaidlt",
  "hochdeutsch": "schütteln, durchschütteln"
 },
 {
  "dialekt": "im Sepp sing Sogge",
  "hochdeutsch": "Josef's Socken"
 },
 {
  "dialekt": "hiie",
  "hochdeutsch": "kaputt"
 },
 {
  "dialekt": "Huugeduubl",
  "hochdeutsch": "Volldepp"
 },
 {
  "dialekt": "hän se g'iehbt",
  "hochdeutsch": "haben sie geübt"
 },
 {
  "dialekt": "s'isch schu schiie",
  "hochdeutsch": "es ist schon schön"
 },
 {
  "dialekt": "zommezehle",
  "hochdeutsch": "addieren"
 },
 {
  "dialekt": "abziege, abziehje",
  "hochdeutsch": "subtrahieren"
 },
 {
  "dialekt": "Furzwurzel",
  "hochdeutsch": "ständig umtriebiger Mensch"
 },
 {
  "dialekt": "Hondorgler",
  "hochdeutsch": "Handharmonikaspieler"
 },
 {
  "dialekt": "Schwitzer",
  "hochdeutsch": "Schweizer Eidgenosse"
 },
 {
  "dialekt": "s' Äckerle zackere",
  "hochdeutsch": "den Acker pflügen"
 },
 {
  "dialekt": "Haschee",
  "hochdeutsch": "Hackfleischsauce zu Grumbeere, Nudle oder Spargeddi"
 },
 {
  "dialekt": "Gaißhäddele",
  "hochdeutsch": "Ziegennachwuchs"
 },
 {
  "dialekt": "rätzle",
  "hochdeutsch": "beobachten, das wachsame Auge des Feldhüters"
 },
 {
  "dialekt": "schdrimmfi",
  "hochdeutsch": "nicht barfuß, sondern mit Socken an"
 },
 {
  "dialekt": "bäffzge",
  "hochdeutsch": "granteln"
 },
 {
  "dialekt": "Schisshuffe",
  "hochdeutsch": "zum Beispiel Hundekot"
 },
 {
  "dialekt": "verblämbere",
  "hochdeutsch": "unnötig Zeit verlieren, unbedarft Geld ausgeben"
 },
 {
  "dialekt": "mansche",
  "hochdeutsch": "matschen"
 },
 {
  "dialekt": "Kluftemichl",
  "hochdeutsch": "fader Zeitgenosse ohne Courage"
 },
 {
  "dialekt": "King unn Keggl",
  "hochdeutsch": "Kind und Kegel"
 },
 {
  "dialekt": "Knäckes",
  "hochdeutsch": "kleine Junge"
 },
 {
  "dialekt": "Duddele",
  "hochdeutsch": "leichter Schwips"
 },
 {
  "dialekt": "ebbes",
  "hochdeutsch": "Universalwort für etwa und jedes"
 },
 {
  "dialekt": "middelning",
  "hochdeutsch": "mitten hinein"
 },
 {
  "dialekt": "Bludde",
  "hochdeutsch": "nicht bedecktes Hinterteil"
 },
 {
  "dialekt": "Selle",
  "hochdeutsch": "badisches Universalpronomen, abwertend für Frau"
 },
 {
  "dialekt": "Schiebiddel",
  "hochdeutsch": "schüchterner Zeitgenosse ohne Selbstbewusstsein"
 },
 {
  "dialekt": "zobble",
  "hochdeutsch": "rabiat an den Haaren ziehen"
 },
 {
  "dialekt": "wussle",
  "hochdeutsch": "wuseln"
 },
 {
  "dialekt": "Baddscher",
  "hochdeutsch": "(Teppich)-Klopfer"
 },
 {
  "dialekt": "Hiffele",
  "hochdeutsch": "kleines Häufchen"
 },
 {
  "dialekt": "Miggle",
  "hochdeutsch": "sehr kleine Fliegen"
 },
 {
  "dialekt": "Häddele",
  "hochdeutsch": "kleiner, süßer, unbeholfener Tiernachwuchs"
 },
 {
  "dialekt": "binnond",
  "hochdeutsch": "beieinander, der ist gut beieinander"
 },
 {
  "dialekt": "hirnwiedi",
  "hochdeutsch": "emotional unguter Mentalzustand"
 },
 {
  "dialekt": "omusche",
  "hochdeutsch": "anziehen"
 },
 {
  "dialekt": "schäpps",
  "hochdeutsch": "schief"
 },
 {
  "dialekt": "Schbennzer",
  "hochdeutsch": "Mode: Spencer"
 },
 {
  "dialekt": "schinnond",
  "hochdeutsch": "schüchtern"
 },
 {
  "dialekt": "winsch",
  "hochdeutsch": "schief, in sich verdreht"
 },
 {
  "dialekt": "doohrgle",
  "hochdeutsch": "torkeln"
 },
 {
  "dialekt": "Gluckser",
  "hochdeutsch": "Schluckauf"
 },
 {
  "dialekt": "Gohgelles",
  "hochdeutsch": "Blödsinn (machen)"
 },
 {
  "dialekt": "Heri",
  "hochdeutsch": "Hering"
 },
 {
  "dialekt": "hoori",
  "hochdeutsch": "haarig"
 },
 {
  "dialekt": "wunnerfizzi",
  "hochdeutsch": "neugierig"
 },
 {
  "dialekt": "z'stroaich",
  "hochdeutsch": "gut miteinander auskommen"
 },
 {
  "dialekt": "Zwu",
  "hochdeutsch": "Zwei, bei weiblichen Begriffen"
 },
 {
  "dialekt": "Zwie",
  "hochdeutsch": "Zwei, bei männlichen Begriffen"
 },
 {
  "dialekt": "Firlefonz",
  "hochdeutsch": "Blödsinn"
 },
 {
  "dialekt": "gruuschdle",
  "hochdeutsch": "suchen"
 },
 {
  "dialekt": "Knipfer",
  "hochdeutsch": "Knoten"
 },
 {
  "dialekt": "wie d'ald Fasenacht",
  "hochdeutsch": "grobe Zeitangabe für zu spät kommen"
 },
 {
  "dialekt": "onn-dem",
  "hochdeutsch": "beinahe, fast"
 },
 {
  "dialekt": "schdrähle",
  "hochdeutsch": "kämmen, bürsten"
 },
 {
  "dialekt": "Schnilli",
  "hochdeutsch": "Schal"
 },
 {
  "dialekt": "Londschlämb",
  "hochdeutsch": "ungebildete weibliche Person"
 },
 {
  "dialekt": "Laitlskuh",
  "hochdeutsch": "Leit-Kuh"
 },
 {
  "dialekt": "verhebe",
  "hochdeutsch": "halten, (zum Beispiel: Uringang, Wasserlassen)"
 },
 {
  "dialekt": "uffgluuble",
  "hochdeutsch": "Knoten auseinanderpfrimeln"
 },
 {
  "dialekt": "luschort",
  "hochdeutsch": "lauert"
 },
 {
  "dialekt": "Boo-Schliddi",
  "hochdeutsch": "Schneeräumer"
 },
 {
  "dialekt": "Bluddkepf",
  "hochdeutsch": "Dampfnudeln"
 },
 {
  "dialekt": "Sackbifferle",
  "hochdeutsch": "Schreckschußpistole"
 },
 {
  "dialekt": "gralle",
  "hochdeutsch": "perlen (Bierschaum)"
 },
 {
  "dialekt": "Saichhaffe",
  "hochdeutsch": "Nachttopf"
 },
 {
  "dialekt": "verglebbert's Ei",
  "hochdeutsch": "Rührei"
 },
 {
  "dialekt": "Schnuudebutzer",
  "hochdeutsch": "Frisör, Barbier"
 },
 {
  "dialekt": "dumml di!",
  "hochdeutsch": "beeil Dich!"
 },
 {
  "dialekt": "Iss",
  "hochdeutsch": "Eis"
 },
 {
  "dialekt": "ing'g'schnappd",
  "hochdeutsch": "1. beleidigt sein, eingeschnappt 2. Türschloß eingschnappt"
 },
 {
  "dialekt": "uff'omsle",
  "hochdeutsch": "den Geist aufgeben"
 },
 {
  "dialekt": "d'r Nischl",
  "hochdeutsch": "Kopf"
 },
 {
  "dialekt": "zipfelsinni",
  "hochdeutsch": "verzweifeln"
 },
 {
  "dialekt": "Schäppsidität",
  "hochdeutsch": "Neigungsgrad"
 },
 {
  "dialekt": "hirnnussi",
  "hochdeutsch": "sehr ambitioniert neugierig, \"journalistisch talentiert\""
 },
 {
  "dialekt": "ziehge",
  "hochdeutsch": "ziehen"
 },
 {
  "dialekt": "o'ziehge",
  "hochdeutsch": "anziehen"
 },
 {
  "dialekt": "uusziehge",
  "hochdeutsch": "ausziehen"
 },
 {
  "dialekt": "ingziehge",
  "hochdeutsch": "einziehen"
 },
 {
  "dialekt": "ibberkondiddld",
  "hochdeutsch": "arrogant"
 },
 {
  "dialekt": "zitter",
  "hochdeutsch": "seit, seither"
 },
 {
  "dialekt": "u'gschiggd",
  "hochdeutsch": "ungeschickt"
 },
 {
  "dialekt": "Nei'gschmeggd(e)",
  "hochdeutsch": "Zugezogene Person, nicht ortsansässig eingeboren"
 },
 {
  "dialekt": "ibberzwerch",
  "hochdeutsch": "zu \"drüber\", zuviel des Guten"
 },
 {
  "dialekt": "Uffschnitt",
  "hochdeutsch": "(Wurst-)Aufschnitt"
 },
 {
  "dialekt": "Särwelah",
  "hochdeutsch": "Cervelat-Wurst"
 },
 {
  "dialekt": "Xundheid!",
  "hochdeutsch": "Gesundheit!"
 },
 {
  "dialekt": "giehmer fort!",
  "hochdeutsch": "ist nicht wahr - geh von dannen!"
 },
 {
  "dialekt": "Gschirr'ab'driggle",
  "hochdeutsch": "den Abwasch abtrocknen (manuell)"
 },
 {
  "dialekt": "Gwädschkuche",
  "hochdeutsch": "Zwetschgenkuchen"
 },
 {
  "dialekt": "Friehmess",
  "hochdeutsch": "katholisch: die Frühmesse, noch vor dem Hochamt"
 },
 {
  "dialekt": "Ing'dinschd'ring",
  "hochdeutsch": "Gummiring zum Einkochen/Einmachen/Einwecken"
 },
 {
  "dialekt": "ing'mache",
  "hochdeutsch": "einwecken, einkochen"
 },
 {
  "dialekt": "widd'du'd'Hudd?",
  "hochdeutsch": "Willst Du die Haut? (beim heißen Kakao, oder Geflügel)"
 },
 {
  "dialekt": "wie'd widd!",
  "hochdeutsch": "wie Du willst!"
 },
 {
  "dialekt": "Briehladschi",
  "hochdeutsch": "Schreihals"
 },
 {
  "dialekt": "Feschdladschi",
  "hochdeutsch": "Festgänger > Original, das auf keinem Fest fehlen darf"
 },
 {
  "dialekt": "Schdongebuhne",
  "hochdeutsch": "Grüne Bohnen"
 },
 {
  "dialekt": "nebezznoh",
  "hochdeutsch": "nebendran, daneben"
 },
 {
  "dialekt": "Neschdel",
  "hochdeutsch": "Schnürsenkel"
 },
 {
  "dialekt": "Saichbliehmel",
  "hochdeutsch": "Löwenzahn"
 },
 {
  "dialekt": "Mischlachbumb",
  "hochdeutsch": "Jauchepumpe"
 },
 {
  "dialekt": "Duhneddguud",
  "hochdeutsch": "Tunichtgut"
 },
 {
  "dialekt": "Schierhooge",
  "hochdeutsch": "Schürhaken (Feuerstelle)"
 },
 {
  "dialekt": "Blaschdig'gugg",
  "hochdeutsch": "Plastiktüte"
 },
 {
  "dialekt": "zommelähse",
  "hochdeutsch": "einsammeln"
 },
 {
  "dialekt": "z'lidderli",
  "hochdeutsch": "unfähig, faul"
 },
 {
  "dialekt": "sodde dädi",
  "hochdeutsch": "ich sollte mal"
 },
 {
  "dialekt": "ringeri",
  "hochdeutsch": "wenn die Kuh \"läufig\" ist"
 },
 {
  "dialekt": "Nägere",
  "hochdeutsch": "Näherin"
 },
 {
  "dialekt": "Schluri",
  "hochdeutsch": "durchtriebener Zeitgenosse"
 },
 {
  "dialekt": "g'sodde",
  "hochdeutsch": "gesotten, gekocht (aber auch: \"Du bisch jo nitt gonz g'sodde!\")"
 },
 {
  "dialekt": "Suhrkrudd",
  "hochdeutsch": "Sauerkraut"
 },
 {
  "dialekt": "Suhrkruttstompfer",
  "hochdeutsch": "Sauerkrautpresse"
 },
 {
  "dialekt": "Nochg'schwischderking",
  "hochdeutsch": "Kinder der Cousine, des Cousins"
 },
 {
  "dialekt": "Häffeles'wing",
  "hochdeutsch": "Faßwein"
 },
 {
  "dialekt": "Hossesaicher",
  "hochdeutsch": "In die Hosenpinkler"
 },
 {
  "dialekt": "Wasserresärwa",
  "hochdeutsch": "Wasserreservoir der örtlichen Wasserversorgung"
 },
 {
  "dialekt": "Duubestall, Duuwestall",
  "hochdeutsch": "Taubenschlag, Hosenladen"
 },
 {
  "dialekt": "Farrewaddel",
  "hochdeutsch": "Geschlechtsteil eines Stiers"
 },
 {
  "dialekt": "Däfelesbuh'",
  "hochdeutsch": "Schilderjunge beim Festumzug"
 },
 {
  "dialekt": "Schwoobeseggl",
  "hochdeutsch": "Schimpfwort für Schwaben (\"Ostbadener\")"
 },
 {
  "dialekt": "Grommboohler",
  "hochdeutsch": "Rabauke, Unfried"
 },
 {
  "dialekt": "Dagdieb",
  "hochdeutsch": "Tagdieb, Schmalspurverbrecher, Unnützer"
 },
 {
  "dialekt": "d'guud Schdubb",
  "hochdeutsch": "Wohnzimmer"
 },
 {
  "dialekt": "d'Grohsel",
  "hochdeutsch": "Großmutter, Oma"
 },
 {
  "dialekt": "spiggle",
  "hochdeutsch": "abschreiben, abspicken, spionieren"
 },
 {
  "dialekt": "Wasser'schdai",
  "hochdeutsch": "Waschbecken, Spülbecken"
 },
 {
  "dialekt": "Haffekäs'",
  "hochdeutsch": "Rahmkäse"
 },
 {
  "dialekt": "Wiebl",
  "hochdeutsch": "Weibchen"
 },
 {
  "dialekt": "Gudsel",
  "hochdeutsch": "Bonbon"
 },
 {
  "dialekt": "Rellele",
  "hochdeutsch": "rundes Stück Holz"
 },
 {
  "dialekt": "grinsi",
  "hochdeutsch": "schlechte Ware, nicht ausreichend gebackene Weck"
 },
 {
  "dialekt": "Bubbel",
  "hochdeutsch": "Beule"
 },
 {
  "dialekt": "Zohweh",
  "hochdeutsch": "Zahnweh"
 },
 {
  "dialekt": "pfupfere",
  "hochdeutsch": "neugierig sein, sich ärgern"
 },
 {
  "dialekt": "Ehdje",
  "hochdeutsch": "Ötigheim"
 },
 {
  "dialekt": "Läbberle",
  "hochdeutsch": "Kinderspiel in Höfen gespielt"
 },
 {
  "dialekt": "k'schisse'guud",
  "hochdeutsch": "noch in einem Top-Zustand!"
 },
 {
  "dialekt": "Feldhieder",
  "hochdeutsch": "Feldhüter, \"Polizist\" der Äcker und Felder"
 },
 {
  "dialekt": "Buhnestägge",
  "hochdeutsch": "Bohnenstange"
 },
 {
  "dialekt": "Diesejähger",
  "hochdeutsch": "Düsenjäger, Kampfjet"
 },
 {
  "dialekt": "Schiehle",
  "hochdeutsch": "kleiner Schuh"
 },
 {
  "dialekt": "Uukrudd",
  "hochdeutsch": "Unkraut"
 },
 {
  "dialekt": "Simeerle",
  "hochdeutsch": "Pantoffelheld"
 },
 {
  "dialekt": "Drieble, Driewwle",
  "hochdeutsch": "Trauben"
 },
 {
  "dialekt": "Muhlwerferhuffe",
  "hochdeutsch": "Maulswurfshügel"
 },
 {
  "dialekt": "Sunnischuh",
  "hochdeutsch": "schicke Sonntagsschuhe"
 },
 {
  "dialekt": "zinsle, zingsle",
  "hochdeutsch": "zündeln"
 },
 {
  "dialekt": "fladiere",
  "hochdeutsch": "schmeicheln"
 },
 {
  "dialekt": "Grumbierschnitz",
  "hochdeutsch": "Kartoffelecke, Kartoffelstäbchen"
 },
 {
  "dialekt": "Loddel",
  "hochdeutsch": "Vagabund, Säufer, Dorfbenziner"
 },
 {
  "dialekt": "Ihrle",
  "hochdeutsch": "kleiner Zeitmesser, Ührlein"
 },
 {
  "dialekt": "Zoohraffel",
  "hochdeutsch": "Zahnlücke"
 },
 {
  "dialekt": "Brodmählkuche",
  "hochdeutsch": "Brotteig mit Schmand, artverwandt mit Flammkuchen"
 },
 {
  "dialekt": "Lackschiehle",
  "hochdeutsch": "schicke Lackschuhe"
 },
 {
  "dialekt": "nixmäh!",
  "hochdeutsch": "Ich bin jetzt satt, ich möchte keinen Nachschlag!"
 },
 {
  "dialekt": "Donde",
  "hochdeutsch": "Tante"
 },
 {
  "dialekt": "Ung'gel",
  "hochdeutsch": "Onkel"
 },
 {
  "dialekt": "ä Boussage ho'",
  "hochdeutsch": "ein Verhältnis/Geliebte(r) haben (Poussage)"
 },
 {
  "dialekt": "do konsch s'Vadderunser durchbedde",
  "hochdeutsch": "minderwertiger, äußerst dünner Stoff"
 },
 {
  "dialekt": "uff d'Carresse gieh'",
  "hochdeutsch": "Ausgehen, um jemanden kennenzulernen (prä-Tinder)"
 },
 {
  "dialekt": "uff d'Rassl gieh",
  "hochdeutsch": "Ausgehen, um es krachen zu lassen"
 },
 {
  "dialekt": "Suure Riebe, Riewe",
  "hochdeutsch": "Saure Rüben"
 },
 {
  "dialekt": "Wurschdsubb",
  "hochdeutsch": "Wurstsuppe"
 },
 {
  "dialekt": "Läbberspätzle",
  "hochdeutsch": "Leberspatzen"
 },
 {
  "dialekt": "suure Nierle",
  "hochdeutsch": "saure Nierchen"
 },
 {
  "dialekt": "Schwardemaage",
  "hochdeutsch": "Schwartenmagen"
 },
 {
  "dialekt": "Suurribbel",
  "hochdeutsch": "ziemlich saurer Apfel oder Most"
 },
 {
  "dialekt": "ohewetz, ohebetz",
  "hochdeutsch": "mittlerweile, \"man müsste langsam mal\""
 },
 {
  "dialekt": "Schnupfnuudle",
  "hochdeutsch": "Schupfnudle (aber mit \"sch-n\"!)"
 },
 {
  "dialekt": "verschdruwwelt, verschdrubbelt",
  "hochdeutsch": "zerzaust (z.B. Haare)"
 },
 {
  "dialekt": "guck'sch hald…!",
  "hochdeutsch": "sieh zu, wie Du damit klar kommst"
 },
 {
  "dialekt": "o varreck!",
  "hochdeutsch": "heieiei, zum Teufel noch eins!"
 },
 {
  "dialekt": "varreck'sch doch grad im Schadde",
  "hochdeutsch": "Achwas, glaubst Du nicht…!"
 },
 {
  "dialekt": "ewwene/ebbene siwezich",
  "hochdeutsch": "ungefähr siebzig"
 },
 {
  "dialekt": "alle Fürzlong",
  "hochdeutsch": "andauernd"
 },
 {
  "dialekt": "in der Sunn gebagge/gebache",
  "hochdeutsch": "nicht ausreichend gebackene Weck/Senmel"
 },
 {
  "dialekt": "dunnerweddel",
  "hochdeutsch": "Donnerwetter!"
 },
 {
  "dialekt": "giehn in d'hö!",
  "hochdeutsch": "steht auf!"
 },
 {
  "dialekt": "gloffe",
  "hochdeutsch": "gelaufen"
 },
 {
  "dialekt": "lehnmer ä Mark!",
  "hochdeutsch": "Donnerwetter, das schlägt dem Fass den Boden aus!"
 },
 {
  "dialekt": "Summerzitt",
  "hochdeutsch": "Sommerszeit, Sommer"
 },
 {
  "dialekt": "dess nemmd mi wunger/wunner",
  "hochdeutsch": "das wundert mich jetzt aber schon"
 },
 {
  "dialekt": "Vegg'l",
  "hochdeutsch": "Vögel"
 },
 {
  "dialekt": "Ärwet, Ärbet",
  "hochdeutsch": "Arbeit"
 },
 {
  "dialekt": "in d'r Gruune",
  "hochdeutsch": "im Gasthaus zur Krone"
 },
 {
  "dialekt": "Verdailerle",
  "hochdeutsch": "Schnaps aller Art"
 },
 {
  "dialekt": "Wiikrug",
  "hochdeutsch": "Weinkrug"
 },
 {
  "dialekt": "zwische finschder un sieh'sch mi nidd",
  "hochdeutsch": "stockdunkel"
 },
 {
  "dialekt": "nidd vum zwölfe bis's litt",
  "hochdeutsch": "sehr kurzer (!) Zeitabstand zwischen 12 Uhr bis zum Mittagsläuten"
 },
 {
  "dialekt": "Donk'schie",
  "hochdeutsch": "Dankeschön"
 },
 {
  "dialekt": "omme schiene Da",
  "hochdeutsch": "eines Tages"
 },
 {
  "dialekt": "wenni dess gwisst hädd",
  "hochdeutsch": "wenn ich das gewusst hätte"
 },
 {
  "dialekt": "Joo, om Arsch hinge!",
  "hochdeutsch": "Ja, von wegen!"
 },
 {
  "dialekt": "g'hobbst wie g'schbrunge",
  "hochdeutsch": "grad völlig egal"
 },
 {
  "dialekt": "do geht mer s'Mässer im Sagg uff",
  "hochdeutsch": "das bringt mich aus der Fassung"
 },
 {
  "dialekt": "schwätz oder schiss' Buschtabe",
  "hochdeutsch": "Rede mit mir oder schreibe es in Worten, (per körperlichen Ausscheidungen)"
 },
 {
  "dialekt": "der hoggd mä ford",
  "hochdeutsch": "er ist immer irgendwo unterwegs"
 },
 {
  "dialekt": "hänn di kei Neschd?",
  "hochdeutsch": "haben die kein Zuhause?"
 },
 {
  "dialekt": "sibzee",
  "hochdeutsch": "siebzehn"
 },
 {
  "dialekt": "achzee",
  "hochdeutsch": "achtzehn"
 },
 {
  "dialekt": "wulewuu der Ronze voll?",
  "hochdeutsch": "Willst Du Ärger?!"
 },
 {
  "dialekt": "Iseboo",
  "hochdeutsch": "Zug, Eisenbahn"
 },
 {
  "dialekt": "wenn d'Katz ä Ross wär kindsch der Baam nuffritte",
  "hochdeutsch": "wenn das Wörtchen \"wenn\" nicht wär"
 },
 {
  "dialekt": "lieber ä Wonn voll Flee hiede wie ä Härd Maidle",
  "hochdeutsch": "lieber Flöhe hüten als auf ein paar wilde Mädchen aufpassen"
 },
 {
  "dialekt": "in d'r Not esstmer d'Wursch au uhne Brot",
  "hochdeutsch": "In der Not isst man Wurst auch ohne Brot"
 },
 {
  "dialekt": "doderfir ischmer's z'schaad",
  "hochdeutsch": "Dafür ist es mir zu schade"
 },
 {
  "dialekt": "Grieene Dunschdi(g)",
  "hochdeutsch": "Gründonnerstag"
 },
 {
  "dialekt": "ä fuule Uusred",
  "hochdeutsch": "eine faule Ausrede"
 },
 {
  "dialekt": "ane Dubag",
  "hochdeutsch": "Anno Dazumals"
 },
 {
  "dialekt": "än rächter Kerl hat ä Mässer im Sagg",
  "hochdeutsch": "Ein richtiger Kerl hat immer ein Taschenmesser dabei"
 },
 {
  "dialekt": "bliibe losse / bliibe luu",
  "hochdeutsch": "bleiben lassen"
 },
 {
  "dialekt": "ehnder än Furz verhebe wie s'Muul halde",
  "hochdeutsch": "Er/Sie kann nichts für sich behalten"
 },
 {
  "dialekt": "bisch om Kalender mache?",
  "hochdeutsch": "Sitzt Du noch lange auf dem Klo?"
 },
 {
  "dialekt": "wodde dädi schu, aber derfe du i nidd!",
  "hochdeutsch": "Wollen tu ich, darf aber nicht!"
 },
 {
  "dialekt": "i kinnd grad blärre",
  "hochdeutsch": "mir ist zum Heulen zumute"
 },
 {
  "dialekt": "Ning'g'schmeggde(r)",
  "hochdeutsch": "Zugezogene(r), Einheimische(r)"
 },
 {
  "dialekt": "blärr nidd rum…!",
  "hochdeutsch": "heul nicht!"
 },
 {
  "dialekt": "fuffzee, fuchzee",
  "hochdeutsch": "fünfzehn"
 },
 {
  "dialekt": "uff d'Hee nuff",
  "hochdeutsch": "auf die Schwarzwaldhostrasse pilgern"
 },
 {
  "dialekt": "gieh mol näger noo",
  "hochdeutsch": "geh mal näher ran"
 },
 {
  "dialekt": "d'Labb verbrennd",
  "hochdeutsch": "den Mund verbrennen"
 },
 {
  "dialekt": "drissig",
  "hochdeutsch": "dreißig"
 },
 {
  "dialekt": "iwwerdrissi",
  "hochdeutsch": "überdrüssig"
 },
 {
  "dialekt": "s'ledschd Mool",
  "hochdeutsch": "das letzte Mal"
 },
 {
  "dialekt": "abbuzze",
  "hochdeutsch": "abwischen"
 },
 {
  "dialekt": "wenn d'r Buggel än Buch wär",
  "hochdeutsch": "wenn der Rücken auch noch Platz fürs gute Essen hätte"
 },
 {
  "dialekt": "kommt d'Brie diierer wie d'Brogge",
  "hochdeutsch": "wenn das Drumrum teurer ist als das Wesentliche"
 },
 {
  "dialekt": "komm'sch widder heim, wie'd fortgonge bisch",
  "hochdeutsch": "werd mir ja nicht schwanger"
 },
 {
  "dialekt": "bliebd nidd im Kiddel häng'ge",
  "hochdeutsch": "geht einem doch sehr nah"
 },
 {
  "dialekt": "Unn wie? - Halwer hie!",
  "hochdeutsch": "gegenseitige Begrüßung"
 },
 {
  "dialekt": "ränne davu wie'd Säu vum Trog",
  "hochdeutsch": "etwas vergessen, aufzuräumen"
 },
 {
  "dialekt": "Die blärrt wegge jedem Haffekäs",
  "hochdeutsch": "so eine Heulsuse"
 },
 {
  "dialekt": "die Biiere sinn gschiddelt…",
  "hochdeutsch": "jetzt ist es zu spät (die Birnen sind schon geerntet (geschüttelt))"
 },
 {
  "dialekt": "der Miies gepfiffe",
  "hochdeutsch": "das ist nicht der Rede wert"
 },
 {
  "dialekt": "do bisst kei Muus kei Faade nidd ab",
  "hochdeutsch": "da beißt die Maus keinen Faden ab"
 },
 {
  "dialekt": "d'r Katz on'd Schelle g'longd",
  "hochdeutsch": "mir ist was Dummes passiert"
 },
 {
  "dialekt": "mäh wie gnuu!",
  "hochdeutsch": "mehr als genug"
 },
 {
  "dialekt": "dess isch vorne hinge wi heecher",
  "hochdeutsch": "das passt doch nicht! (\"vorne hinten wie höher\")"
 },
 {
  "dialekt": "Lumbegrodd",
  "hochdeutsch": "ungepflegtes, geschwätziges Mädchen"
 },
 {
  "dialekt": "lieber Schieber!",
  "hochdeutsch": "Achherrjeminee!"
 },
 {
  "dialekt": "Hakulanum!",
  "hochdeutsch": "anderes Wirt für: Fixe-nochemol!"
 },
 {
  "dialekt": "dätschmer grad g'schwind…?",
  "hochdeutsch": "harmlose Einforderung eines meist ausufernden Gefallens"
 },
 {
  "dialekt": "ing'gebildter Deig-Aff",
  "hochdeutsch": "eingebildeter Fatzke"
 },
 {
  "dialekt": "dess isch noch g'schisse gut!",
  "hochdeutsch": "das ist noch in einem sehr gutem Zustand - zu schade zum wegwerfen"
 },
 {
  "dialekt": "om Buckel kusse",
  "hochdeutsch": "weniger wüste Variante von \"am Arsch lecken\""
 },
 {
  "dialekt": "hingedrin (\"des laid hingedrin\")",
  "hochdeutsch": "\"das liegt wohl im hinteren Zimmer\", tiefer im Haus, kann zwischen mehreren variieren"
 },
 {
  "dialekt": "Schuhneschdl",
  "hochdeutsch": "Schnürsenkel"
 },
 {
  "dialekt": "ebbs Kleins",
  "hochdeutsch": "ein Kind, Baby"
 },
 {
  "dialekt": "ebber",
  "hochdeutsch": "Jemand > iehmes"
 },
 {
  "dialekt": "hatz ebbs?",
  "hochdeutsch": "Ist das Kind krank?"
 },
 {
  "dialekt": "Was hatz?",
  "hochdeutsch": "Welche Krankheit hat das Kind?"
 },
 {
  "dialekt": "der isch ebbes!",
  "hochdeutsch": "Der hat es zu etwas gebracht"
 },
 {
  "dialekt": "ding Gruuschd",
  "hochdeutsch": "Dein Zeug"
 },
 {
  "dialekt": "Wiihnaachtsbräädle",
  "hochdeutsch": "Weihnachtsgebäck"
 },
 {
  "dialekt": "Karrussellbremsere",
  "hochdeutsch": "sehr (!) unordentlich gekleidete Frau"
 },
 {
  "dialekt": "Bräädle",
  "hochdeutsch": "Plätzchen"
 },
 {
  "dialekt": "Fingerdoobse",
  "hochdeutsch": "Fingerabdrücke (am Fenster, Glas)"
 },
 {
  "dialekt": "hännse Äcker/Reebe?",
  "hochdeutsch": "Sind sie vermögend? Haben sie Grundbesitz (Latifundien)?"
 },
 {
  "dialekt": "konse melge/melige?",
  "hochdeutsch": "Ist sie praktisch veranlagt? Kann sie melken?"
 },
 {
  "dialekt": "s'wär nidd needi gwä/gsi",
  "hochdeutsch": "das wär doch nicht nötig gewesen.."
 },
 {
  "dialekt": "dess war z'liicht",
  "hochdeutsch": "das war jetzt zu leicht (beim Rechnen z.B.)"
 },
 {
  "dialekt": "Gwadraadladsche",
  "hochdeutsch": "großes Schuhwerk"
 },
 {
  "dialekt": "Friseer",
  "hochdeutsch": "Friseur"
 },
 {
  "dialekt": "Friseese",
  "hochdeutsch": "Friseurin"
 },
 {
  "dialekt": "saichts dusse?",
  "hochdeutsch": "regnet es draußen?"
 },
 {
  "dialekt": "muusch frisch mischle",
  "hochdeutsch": "Du musst die Karten neu durchmischen"
 },
 {
  "dialekt": "mach kei Firz",
  "hochdeutsch": "red keinen Unsinn"
 },
 {
  "dialekt": "ä Drägdier",
  "hochdeutsch": "eine Drehtür"
 },
 {
  "dialekt": "Lumbelieder",
  "hochdeutsch": "nicht ganz salonfähiger Lästergesang"
 },
 {
  "dialekt": "Werrschikrudd",
  "hochdeutsch": "Wirsingkraut"
 },
 {
  "dialekt": "do wäri jo scheebleed!",
  "hochdeutsch": "Ja, bin ich denn bescheuert?"
 },
 {
  "dialekt": "Epflkischd",
  "hochdeutsch": "leichte Holzkiste"
 },
 {
  "dialekt": "Grumbiersagg",
  "hochdeutsch": "Kartoffelsack"
 },
 {
  "dialekt": "Budzlumbe",
  "hochdeutsch": "Putzlappen"
 },
 {
  "dialekt": "Lugebiddel",
  "hochdeutsch": "Lügner"
 },
 {
  "dialekt": "Feetz",
  "hochdeutsch": "ausgelassener Spaß"
 },
 {
  "dialekt": "Bindel",
  "hochdeutsch": "Paket, Bündel"
 },
 {
  "dialekt": "Babbe",
  "hochdeutsch": "Papa, Vater"
 },
 {
  "dialekt": "Momme",
  "hochdeutsch": "Mama, Mutter"
 },
 {
  "dialekt": "Uugrudd jädde/ri-iehre",
  "hochdeutsch": "Unkraut jäten"
 },
 {
  "dialekt": "d'Noochrichde",
  "hochdeutsch": "die Tagesschau"
 },
 {
  "dialekt": "Konradzbläddl",
  "hochdeutsch": "kath. Zeitschrift (Konradsblatt)"
 },
 {
  "dialekt": "Rahmbläddle",
  "hochdeutsch": "Kartoffelscheiben (&Lyoner) in Rahmsauce"
 },
 {
  "dialekt": "Dombedei",
  "hochdeutsch": "Weckmann"
 },
 {
  "dialekt": "Weggle",
  "hochdeutsch": "Brötchen, Semmeln"
 },
 {
  "dialekt": "Weggmähl",
  "hochdeutsch": "Paniermehl"
 },
 {
  "dialekt": "fier zeh' Pfenni Hef'",
  "hochdeutsch": "kleiner (Back-) Hefewürfel"
 },
 {
  "dialekt": "Veschbergugg'",
  "hochdeutsch": "Pausenbrotbeutel"
 },
 {
  "dialekt": "bisch'schu g'ri-icht?",
  "hochdeutsch": "Bist Du schon zum Fest(-Gottesdienst) angezogen?"
 },
 {
  "dialekt": "uff Bische",
  "hochdeutsch": "nach/in Rheinbischofsheim"
 },
 {
  "dialekt": "Biehl",
  "hochdeutsch": "Bühl"
 },
 {
  "dialekt": "Erbse, Buhne, Linse",
  "hochdeutsch": "bloß kei Fraa vun Sinse ;-)"
 },
 {
  "dialekt": "Eberschder/e",
  "hochdeutsch": "Hauenebersteiner Bürger/in"
 },
 {
  "dialekt": "d'bugglige G'sippschaft",
  "hochdeutsch": "die \"gerngesehene und gütige\" Verwandschaft"
 },
 {
  "dialekt": "Fohne",
  "hochdeutsch": "Alkoholgeruch"
 },
 {
  "dialekt": "s'Fischdl",
  "hochdeutsch": "kleiner Hammer (Fäustling)"
 },
 {
  "dialekt": "Fierdi",
  "hochdeutsch": "Feiertag"
 },
 {
  "dialekt": "fiecht",
  "hochdeutsch": "feucht"
 },
 {
  "dialekt": "Huusgong",
  "hochdeutsch": "Hausflur"
 },
 {
  "dialekt": "Dachziggl",
  "hochdeutsch": "Dachziegel"
 },
 {
  "dialekt": "Ingfahrt",
  "hochdeutsch": "Hofeinfahrt"
 },
 {
  "dialekt": "Bässestägge",
  "hochdeutsch": "Besenstiel"
 },
 {
  "dialekt": "Dreggschuufl",
  "hochdeutsch": "Kehrschaufel"
 },
 {
  "dialekt": "käärdle",
  "hochdeutsch": "Karten spielen"
 },
 {
  "dialekt": "Jaha, nu' ebbs g'macht, ihr Kerl!",
  "hochdeutsch": "Jawoll, immer proaktiv bleiben!"
 },
 {
  "dialekt": "uff d'r fuule Hudd rumlaie",
  "hochdeutsch": "auf der faulen Haut liegen"
 },
 {
  "dialekt": "so isch reecht!",
  "hochdeutsch": "jawoll"
 },
 {
  "dialekt": "dess meini schulong!",
  "hochdeutsch": "sag ich doch die ganze Zeit!"
 },
 {
  "dialekt": "Duubenaatz",
  "hochdeutsch": "richtiger Volldepp"
 },
 {
  "dialekt": "Ingsatzkarch",
  "hochdeutsch": "Einsatzfahrzeug (Feuerwehr, Polizei)"
 },
 {
  "dialekt": "Gaardederle",
  "hochdeutsch": "Gartentor"
 },
 {
  "dialekt": "s'gidd immerä Holz zu'rer Pfiff",
  "hochdeutsch": "die Hoffnung stirbt zuletzt"
 },
 {
  "dialekt": "Poosée",
  "hochdeutsch": "Stiefmütterchen (Zierpflanze)"
 },
 {
  "dialekt": "Kabbeobett",
  "hochdeutsch": "Prunksitzung (Fastnacht)"
 },
 {
  "dialekt": "laie lu",
  "hochdeutsch": "liegen lassen"
 },
 {
  "dialekt": "herwommse",
  "hochdeutsch": "heftig verprügeln"
 },
 {
  "dialekt": "ussder Hudd fahre",
  "hochdeutsch": "aus der Haut fahren"
 },
 {
  "dialekt": "denn raid'lz bees",
  "hochdeutsch": "den schüttelt es aber kräftig durch"
 },
 {
  "dialekt": "ingverstonne",
  "hochdeutsch": "okay / einverstanden"
 },
 {
  "dialekt": "Hildabräädle",
  "hochdeutsch": "Hildaplätzchen"
 },
 {
  "dialekt": "fuxe",
  "hochdeutsch": "Geschicklichkeitsspiel mit Münzen an der Hauswand"
 },
 {
  "dialekt": "Lass d'r Geischd ruge",
  "hochdeutsch": "Lass es gut sein"
 },
 {
  "dialekt": "jetz abber ab ins Guschée!",
  "hochdeutsch": "Nun aber flott ins Bett!"
 },
 {
  "dialekt": "Mach kei Schagrille jetz!",
  "hochdeutsch": "Stell' Dich jetzt bitte nicht so an!"
 },
 {
  "dialekt": "unn i riefe ne noch hingenooch…",
  "hochdeutsch": "und ich rufe ihnen noch hinterher…"
 },
 {
  "dialekt": "Ingdinschdring",
  "hochdeutsch": "Einweck-Dichtring"
 },
 {
  "dialekt": "mach kei Läbdaa jetz!",
  "hochdeutsch": "veranstalte jetzt aber bitte kein Theater"
 },
 {
  "dialekt": "hän die än Läbdaa im Gaarde",
  "hochdeutsch": "die haben ihren Garten aber mal böse verunstaltet"
 },
 {
  "dialekt": "uss'm Lameng rus'",
  "hochdeutsch": "aus der Hüfte geschossen"
 },
 {
  "dialekt": "dess gonze Lameng",
  "hochdeutsch": "das ganze Drumherum"
 },
 {
  "dialekt": "Dambedei",
  "hochdeutsch": "Weckmann"
 },
 {
  "dialekt": "Schalamagei",
  "hochdeutsch": "\"Kronjuwelen\" des Mannes"
 },
 {
  "dialekt": "no g'hersch d'r Katz!",
  "hochdeutsch": "dann bist Du aber sowas von erledigt, mein Freund!"
 },
 {
  "dialekt": "Gwäxhuus",
  "hochdeutsch": "Treibhaus"
 },
 {
  "dialekt": "Sakramoschder",
  "hochdeutsch": "Durchtriebener Mensch"
 },
 {
  "dialekt": "vergelt's Gott",
  "hochdeutsch": "Gott möge es Dir lohnen"
 },
 {
  "dialekt": "so \"Göttersprich\"",
  "hochdeutsch": "anders ausgedrückt"
 }
];
