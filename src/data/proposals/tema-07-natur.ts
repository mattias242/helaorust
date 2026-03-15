import type { Proposal } from '../types';

export const tema07: Proposal[] = [
  {
    id: 61,
    themeId: 7,
    title: 'Ö-vandringen — runt Orust på en vecka',
    subtitle: 'En sammanhängande vandringsleds runt hela ön',
    story:
      'Det är dag tre av din övandringsrunda. Du är vid Åbyfjordens strand och ser vattnet glittra blått i kvällssolen. Bakom dig ek- och bokskogar, framför dig klippkust och ett litet fiskeläge. Du sovar i ett vandrarhem i Mollösund och börjar nästa etapp i gryningen.',
    what:
      'En sammanhängande och skyltad vandringsled runt hela Orust — ca 100 kilometer. Med rastplatser, övernattningsalternativ och digital karta. Etappindelad för veckovistelse.',
    why:
      'Orust är Skandinaviens tredje största ö men saknar en tydlig rundvandringsled. En välskyltad öled lockar vandringsentusiaster från hela landet och skapar ny turisttrafik.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Länsstyrelsen Västra Götaland', 'Visit Bohuslän', 'Friluftsfrämjandet'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Vandringsentusiaster, turister',
    season: 'Vår/sommar/höst',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Friluftsfrämjandet Orust', 'Visit Bohuslän'],
    type: 'Infrastruktur',
  },
  {
    id: 62,
    themeId: 7,
    title: 'Åbyfjordens naturreservat — utforska',
    subtitle: 'Guidade turer i Orusts vackraste fjord',
    story:
      'Du paddlar kajak in i Åbyfjordens lugna vik. Vattnet speglar granarna på bergssidorna. En bäver arbetar vid stranden. Din guide viskar att det är en av södra Sveriges tystaste platser. Du hör inget utom paddeln och vinden.',
    what:
      'Guidade kajakturer och naturvandringar i och kring Åbyfjorden med fokus på ekosystemet, djurlivet och landskapets historia. Startpunkt vid Varekil eller Tegneby.',
    why:
      'Åbyfjorden är en av Orusts mest fantastiska naturmiljöer men är okänd för de flesta besökare. Guidade turer gör det tillgängligt och skapar intäkter till naturvård.',
    who: {
      primary: 'Lokala naturguider',
      supporting: ['Länsstyrelsen Västra Götaland', 'Orusts turistbyrå', 'Orusts Naturskyddsförening'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Naturintresserade, turister',
    season: 'Vår/sommar/höst',
    location: 'Åbyfjorden',
    sustainability: { social: 3, ecological: 5, economic: 3 },
    associations: ['Orusts Naturskyddsförening', 'Friluftsfrämjandet Orust'],
    type: 'Tjänst',
  },
  {
    id: 63,
    themeId: 7,
    title: 'Naturskola för Orusts barn',
    subtitle: 'Utomhuspedagogik i Orusts natur',
    story:
      'Du är åtta år och din klass är ute i ekskogen bakom Tegneby. Läraren visar hur man läser årsringar, en insekt och ett mössor av lav. Du lär dig att identifiera tre fågelläten. Nästa dag berättar du för dina föräldrar om allt du sett.',
    what:
      'En utomhuspedagogisk satsning för Orusts grundskolor med naturskoledag en gång i månaden i Orusts varierande naturmiljöer: havet, skog, myr och insjöar.',
    why:
      'Barn som växer upp på Orust har tillgång till en oerhört rik naturmiljö men undervisningen sker sällan utomhus. Naturskola stärker miljöengagemanget och skapar koppling till hemön.',
    who: {
      primary: 'Orusts grundskolor',
      supporting: ['Orusts Naturskyddsförening', 'Orusts kommun', 'Friluftsfrämjandet'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Barn 6–12 år',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 5, economic: 1 },
    associations: ['Orusts Naturskyddsförening', 'Friluftsfrämjandet Orust'],
    type: 'Tjänst',
  },
  {
    id: 64,
    themeId: 7,
    title: 'Friluftsgym längs kusten',
    subtitle: 'Utomhusträningsmöjligheter vid havet',
    story:
      'Det är en klar höstmorgon och du joggar längs strandpromenaden vid Henåns hamnbad. Vid bryggan stannar du vid ett utegym med bars, bänkpressar och rep. En pensionär jobbar med sin styrka. En tonåring hoppar rep. Du tar ett pass med havet som vägg.',
    what:
      'Fem utegymstationer längs Orusts kust och vandringsplatser med enkel träningsutrustning av trä och metall. Placerade vid populära promenadstråk i Henån, Mollösund och Ellös.',
    why:
      'Möjligheten att träna utomhus vid havet är en av Orusts starkaste livsvalitetsargument. Utegym gör det tillgängligt för alla åldrar och bidrar till ett rörligare ösamhälle.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Orusts IF', 'Friluftsfrämjandet', 'Lokala sponsorer'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Henån, Mollösund, Ellös',
    sustainability: { social: 4, ecological: 2, economic: 1 },
    associations: ['Orusts IF', 'Friluftsfrämjandet Orust'],
    type: 'Plats',
  },
  {
    id: 65,
    themeId: 7,
    title: 'Fågelskådningsled — Orusts fågelrika kust',
    subtitle: 'Skyltad led för fågelentusiaster',
    story:
      'Det är gryning i april. Du står vid ett gömsle vid Gullmarsfjordens strand med kikaren. Tranorna har kommit tillbaka. En pilgrimsfalk sveper ner mot vattnet. Din guide pekar mot busken: "Näktergalen." Du hör den. Orust är ett fågelparadis.',
    what:
      'En skyltad fågelskådningsled längs Gullmarsfjordens stränder och vid Åbyfjorden, med gömslen, informationsskyltar och digital artguide. Lämplig för alla nivåer.',
    why:
      'Orusts fågelrika miljöer lockar redan fågelentusiaster men utan infrastruktur. En led med gömslen och information maximerar upplevelsen och lockar fler besökare.',
    who: {
      primary: 'BirdLife Sverige, Orustkretsen',
      supporting: ['Länsstyrelsen Västra Götaland', 'Orusts naturskyddsförening', 'Visit Bohuslän'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Fågelentusiaster, naturturister',
    season: 'Vår/höst',
    location: 'Gullmarsfjorden och Åbyfjorden',
    sustainability: { social: 3, ecological: 5, economic: 2 },
    associations: ['BirdLife Sverige', 'Orusts Naturskyddsförening'],
    type: 'Infrastruktur',
  },
  {
    id: 66,
    themeId: 7,
    title: 'Stjärnhimlen på Orust',
    subtitle: 'Mörklagda områden och guidade stjärnnätter',
    story:
      'Det är en klar vinternatt. Du ligger på rygg på en klippa i Tegneby, långt från gatulyktor. Ovanför dig ett band av stjärnor som du aldrig sett förut — Vintergatan i full glans. Din guide pekar ut konstellationer. Orust är mörkare än de flesta vet.',
    what:
      'Utpekade mörkläggninsområden på Orust och guidade stjärnnätter för grupper och turister. Kopplade till vandringsleder och enkla observationsplatser.',
    why:
      'Orust har relativt lite ljusföroreningar och ger fantastiska möjligheter till stjärnskådning. Att marknadsföra detta skapar ett unikt turistutbud och skyddar naturens mörker.',
    who: {
      primary: 'Orusts Naturskyddsförening',
      supporting: ['Orusts turistbyrå', 'Astronomiföreningen Göteborgsregionen', 'Länsstyrelsen Västra Götaland'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Naturintresserade, turister',
    season: 'Höst/vinter',
    location: 'Tegneby, Myckleby och övriga mörkare delar av Orust',
    sustainability: { social: 3, ecological: 4, economic: 2 },
    associations: ['Orusts Naturskyddsförening', 'Friluftsfrämjandet Orust'],
    type: 'Tjänst',
  },
  {
    id: 67,
    themeId: 7,
    title: 'Badplatsupprustning',
    subtitle: 'Rusta upp Orusts bästa badplatser',
    story:
      'Du tar med barnfamiljen till badplatsen i Stocken. Parkeringsplatsen är röjd, toaletterna är rena och det finns en grillplats med ved och en uppkympad sandstrand. Du stannar hela dagen. Nästa sommar berättar du för vänner i Göteborg.',
    what:
      'En upprustning av Orusts fem populäraste badplatser med bättre parkeringar, toaletter, skräphantering, grillplatser och informationsskyltar om naturen runt omkring.',
    why:
      'Orusts badplatser är fantastiska men otillräckligt underhållna. Välskötta anläggningar lockar fler besökare, minskar slitaget på känsliga miljöer och stärker öns attraktion.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Länsstyrelsen Västra Götaland', 'Lokala föreningar', 'Visit Bohuslän'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Familjer, turister',
    season: 'Sommaren',
    location: 'Stocken, Hälleviksstrand och andra badplatser',
    sustainability: { social: 4, ecological: 3, economic: 3 },
    associations: ['Orusts Naturskyddsförening', 'Visit Bohuslän'],
    type: 'Plats',
  },
  {
    id: 68,
    themeId: 7,
    title: 'Skogsbadsprogram',
    subtitle: 'Guidat friluftsliv med fokus på stress och återhämtning',
    story:
      'Du arbetar med stress och din läkare rekommenderar skogsbringa. Det nya skogsbadsprogrammet på Orust tar dig in i en bokskog i Myckleby. Du andas djupt. Guiden ber dig lägga händerna på bark. En timme senare är axlarna lägre och tankarna stillare.',
    what:
      'Guidade skogsbads- och mindfulnessvandringsprogram i Orusts bok- och ekskogar. Riktat till stressade yrkesverksamma och rehabilitering. Samarrangemang med landstinget.',
    why:
      'Orusts skogar är ett underutnyttjat hälsoresurs. Skogsbad är en global hälsotrend och Orust har alla naturförutsättningar att positionera sig som en hälsodestination.',
    who: {
      primary: 'Orusts folkhögskola',
      supporting: ['Västra Götalandsregionen', 'Lokala naturterapeuter', 'Orusts turistbyrå'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Vuxna, stressade yrkesverksamma',
    season: 'Året runt',
    location: 'Mycleby och Tegneby skogsområden',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Orusts Naturskyddsförening', 'Friluftsfrämjandet Orust'],
    type: 'Tjänst',
  },
  {
    id: 69,
    themeId: 7,
    title: 'Naturkartan Orust',
    subtitle: 'Digital karta över alla friluftslivsmöjligheter',
    story:
      'Du planerar din semester på Orust och öppnar Naturkartan-appen. Den visar alla vandringsleder, badplatser, kajak-puts, fågelgömslen och rastplatser — med betygssättning och bilder från besökare. Du ritar din drömrunda på kartan. Det tar tio minuter.',
    what:
      'En uppdaterad digital naturkarta för Orust som samlar vandringsleder, bad, kajakrutter, fågelskådning och naturreservat. Tillgänglig som app och webbsida.',
    why:
      'Orusts naturupplevelser är utspridda och svåra att hitta. En samlad digital karta sänker tröskeln, lockar fler friluftsmänniskor och minskar belastningen på överfulla platser.',
    who: {
      primary: 'Orusts turistbyrå',
      supporting: ['Länsstyrelsen Västra Götaland', 'Visit Bohuslän', 'Lokala friluftföreningar'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 3, economic: 3 },
    associations: ['Friluftsfrämjandet Orust', 'Orusts Naturskyddsförening'],
    type: 'Tjänst',
  },
  {
    id: 70,
    themeId: 7,
    title: 'Gröna korridorer — viltpassager',
    subtitle: 'Säkra viltets rörelsefrihet på Orust',
    story:
      'Du kör längs vägen mot Henån i skymningen och ser ett rådjur stanna vid vägkanten. Den nya viltpassagen under vägen gör att den slipper korsa trafiken. Rådjursstammen har börjat växa igen i Tegnebydalen. Det är en liten sak — men det märks.',
    what:
      'Kartläggning och anläggning av gröna korridorer och viltpassager på Orust för att koppla ihop naturreservat och skogsområden. Prioriterar de mest trafikfarliga punkterna.',
    why:
      'Orusts natur fragmenteras av vägar och bebyggelse. Gröna korridorer säkrar biologisk mångfald, minskar trafikolyckor med vilt och stärker ekosystemens motståndskraft.',
    who: {
      primary: 'Länsstyrelsen Västra Götaland',
      supporting: ['Orusts kommun', 'Trafikverket', 'Orusts Naturskyddsförening'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla, naturen',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 2, ecological: 5, economic: 2 },
    associations: ['Orusts Naturskyddsförening', 'WWF Sverige'],
    type: 'Infrastruktur',
  },
];
