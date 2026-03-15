import type { Proposal } from '../types';

export const tema06: Proposal[] = [
  {
    id: 51,
    themeId: 6,
    title: 'Välkommen till Orust — integrationsguide',
    subtitle: 'Hjälp nyinflyttade att hitta in i föreningslivet',
    story:
      'Du har just flyttat till Varekil från Göteborg. Du vet inte vilka som spelar fotboll, vem som seglar eller var det finns en bokcirkel. En månad in möter du en guide som tar dig med på ett segelsällskapsmöte. Tre månader senare är du kassör i föreningen.',
    what:
      'En digital och fysisk guide riktat till nyinflyttade som presenterar Orusts föreningsliv: idrott, kultur, natur och frivilligarbete. Kopplat till en välkomstdag varje höst.',
    why:
      'Nyinflyttade har svårt att hitta in i ett befintligt föreningsliv. En aktiv välkomstsatsning minskar utanförskap, stärker gemenskapen och ökar föreningarnas base.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Orusts idrottsförbund', 'Orusts kulturskola', 'Orusts Hembygdsförbund'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Nyinflyttade',
    season: 'Höst',
    location: 'Hela Orust',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Orusts idrottsförbund', 'Orusts Hembygdsförbund'],
    type: 'Tjänst',
  },
  {
    id: 52,
    themeId: 6,
    title: 'Föreningsgala',
    subtitle: 'Hedra Orusts föreningsledare',
    story:
      'Det är en novemberkväll och Henåns festsal är full. Kommunalrådet delar ut priset "Årets föreningsledare på Orust" till en tränare som jobbat ideellt i trettio år. Han tar emot priset med tårar i ögonen. Salen applåderar. Kvällen stärker hela öns ideella ande.',
    what:
      'En årlig föreningsgala i Henån som hedrar och synliggör Orusts frivilliga krafter. Priset "Årets föreningsledare" delas ut och föreningarnas berättelser lyfts fram.',
    why:
      'Frivilligarbete bär Orust men är osynligt för de flesta. En gala sätter arbetet på kartan, rekryterar nya volontärer och stärker stoltheten i det ideella engagemanget.',
    who: {
      primary: 'Orusts idrottsförbund',
      supporting: ['Orusts kommun', 'Orust Sparbank', 'Lokala sponsorer'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Föreningsledare, volontärer',
    season: 'Vinter',
    location: 'Henån',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Orusts idrottsförbund', 'RF SISU Västra Götaland'],
    type: 'Event',
  },
  {
    id: 53,
    themeId: 6,
    title: 'Intergenerationellt mötescenter',
    subtitle: 'Bring unga och äldre samman',
    story:
      'Det är tisdag eftermiddag i Ellös. En tonåring lär en 78-åring hur man skapar en Instagram-sida. Den äldre visar i utbyte hur man kniper ett sillfiske. De är väldigt olika men de skrattar åt samma saker. Mötet sker varje vecka i det lilla centret.',
    what:
      'Ett intergenerationellt aktivitetsprogram där unga och äldre gör saker tillsammans: digitala kurser, hantverk, trädgårdsarbete och berättarkvällar. Startar i Ellös och Henån.',
    why:
      'Orust har en åldrande befolkning och unga som känner sig isolerade. Att skapa möten mellan generationerna minskar ensamhet hos äldre och ger unga perspektiv och förankring.',
    who: {
      primary: 'Orusts PRO',
      supporting: ['Orusts kulturskola', 'Orusts kommun', 'KFUM Orust'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Äldre och unga',
    season: 'Höst/vinter',
    location: 'Ellös och Henån',
    sustainability: { social: 5, ecological: 1, economic: 1 },
    associations: ['Orusts PRO', 'KFUM Orust'],
    type: 'Event',
  },
  {
    id: 54,
    themeId: 6,
    title: 'Gemensamma idrottshallar',
    subtitle: 'Sambruk av faciliter för alla föreningar',
    story:
      'Du tränar badminton på tisdagar i Henån. Basketlaget som hade hallen måndag kvällar har precis fått en ny tid — deras förening och tre andra har nu samordnat schemat via ett nytt bokningssystem. Alla har fler tider, ingen hall står tom.',
    what:
      'En koordinering av Orusts idrotts- och föreningslokaler med ett gemensamt digitalt bokningssystem. Fokus på att maximera nyttjandet och sänka trösklarna för nya föreningar.',
    why:
      'Många föreningslokaler på Orust är överfulla på bästa tider men tomma övrig tid. Bättre koordinering låter fler föreningar nyttja resurserna och minskar behovet av nybyggnation.',
    who: {
      primary: 'Orusts idrottsförbund',
      supporting: ['Orusts kommun', 'Lokala föreningar', 'RF SISU Västra Götaland'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla föreningar',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 2, economic: 3 },
    associations: ['Orusts idrottsförbund', 'RF SISU Västra Götaland'],
    type: 'Tjänst',
  },
  {
    id: 55,
    themeId: 6,
    title: 'Medborgarbudget för föreningar',
    subtitle: 'Låt öborna rösta om föreningsbidrag',
    story:
      'Du loggar in och ser tolv projektidéer från Orusts föreningar. En vill bygga en utebasketplan i Mollösund, en annan vill starta en segelklubb för nyanlända. Du röstar på tre. Vinnarna får kommunala medel. Det är ditt Orust.',
    what:
      'En del av kommunens föreningsbidrag läggs i en medborgarbudget där öborna online röstar på vilka projekt de vill se. Föreningarna pitchar sina idéer och de bästa vinner finansiering.',
    why:
      'Föreningsbidragsprocesser är ofta ogenomskinliga. En medborgarbudget ökar engagemanget, stärker legitimiteten och säkerställer att pengarna går dit öborna verkligen vill.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Orusts idrottsförbund', 'Lokala föreningar', 'Orust Sparbank'],
    },
    cost: 'Liten',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 5, ecological: 1, economic: 3 },
    associations: ['Orusts idrottsförbund', 'Studieförbundet Vuxenskolan'],
    type: 'Tjänst',
  },
  {
    id: 56,
    themeId: 6,
    title: 'Friluftsgemenskap för nyanlända',
    subtitle: 'Naturupplevelser som inkluderar',
    story:
      'Det är en lördagsmorgon och du paddlar kajak för första gången. Instruktören är en pensionerad sjöman från Mollösund och i gruppen är du, en familj från Syrien och tre pensionärer. Ingen kan havet men alla älskar det. Hinder och förutfattade meningar försvinner i vattnet.',
    what:
      'Naturbaserade aktivitetsprogram för nyanlända på Orust: paddling, vandring, fiske och naturguidade turer. Gratis för deltagarna, arrangerade i samverkan med lokala friluftsföreningar.',
    why:
      'Naturupplevelser är ett kraftfullt sätt att inkludera nyanlända och bryta isolering. Orusts natur ger en unik möjlighet att skapa äkta möten utan språkhinder.',
    who: {
      primary: 'Orusts Naturskyddsförening',
      supporting: ['Orusts Kajakförening', 'Orusts kommun', 'Friluftsfrämjandet Orust'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Nyanlända, alla',
    season: 'Vår/sommar/höst',
    location: 'Hela Orust',
    sustainability: { social: 5, ecological: 3, economic: 1 },
    associations: ['Orusts Naturskyddsförening', 'Friluftsfrämjandet Orust'],
    type: 'Event',
  },
  {
    id: 57,
    themeId: 6,
    title: 'Föreningsinkubator',
    subtitle: 'Stöd för att starta nya föreningar',
    story:
      'Du har idén om en kulturförening för Orusts konstnärer men vet inte hur man startar en förening. Föreningsinkubatorn ger dig en guide, ett par mötestimmar med en erfaren föreningsledare och hjälp att söka kommunala bidrag. Sex månader senare är Orusts Konstnärsgille en realitet.',
    what:
      'En supportfunktion för nya föreningar på Orust: juridisk guide, bidragssökningshjälp, mentorskap av erfarna föreningsledare och startpaket med stadgar och checklistor.',
    why:
      'Många bra idéer om föreningsliv stannar vid kaffebordet för att hindret att starta känns stort. En inkubator sänker tröskeln och gör det möjligt för fler att organisera sig.',
    who: {
      primary: 'Orusts idrottsförbund',
      supporting: ['Orusts kommun', 'Studieförbundet Vuxenskolan', 'RF SISU Västra Götaland'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla som vill starta förening',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Orusts idrottsförbund', 'Studieförbundet Vuxenskolan'],
    type: 'Tjänst',
  },
  {
    id: 58,
    themeId: 6,
    title: 'Segelsällskap för alla',
    subtitle: 'Segling tillgängligt oavsett ekonomi',
    story:
      'Du har alltid drömt om att segla men tyckt det är för dyrt. Det nya segelsällskapets program erbjuder subventionerade kurser och delade båtar. Du betalar en hundralapp för en heldag på havet. Det är ditt hav nu.',
    what:
      'Orusts Segelsällskap startar ett subventionerat seglingsprogram med delade båtar, låga kursavgifter och ett mentorprogram. Riktat till dem som aldrig haft råd med segling.',
    why:
      'Segling är Orusts hjärta men tillgängligt enbart för de med pengar och kontakter. Att demokratisera segling stärker den gemensamma ö-identiteten och rekryterar fler till sjölivet.',
    who: {
      primary: 'Orusts Segelsällskap',
      supporting: ['Orusts kommun', 'Orust Sparbank', 'Svenska Seglarförbundet'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla, fokus på låginkomstgrupper',
    season: 'Sommaren',
    location: 'Ellös och Mollösund',
    sustainability: { social: 5, ecological: 2, economic: 3 },
    associations: ['Orusts Segelsällskap', 'Svenska Seglarförbundet'],
    type: 'Tjänst',
  },
  {
    id: 59,
    themeId: 6,
    title: 'Orusts kulturfestival',
    subtitle: 'En helg för öns alla kulturformer',
    story:
      'Det är tredje helgen i augusti och hela Henån pulserar. Konsert på kajen, utomhusutställning på torget, poetry slam på folkhögskolan och cirkus i parken. Du springer mellan scenerna och möter grannar från hela ön. Det är Orusts svar på kulturfestival.',
    what:
      'En årlig kulturfestival under tre dagar i Henån med musik, teater, konst, dans och pyssel. Öppet för alla och gratis inträde på de flesta events. Föreningar och artister söker om att delta.',
    why:
      'Orust saknar ett samlande kulturellt evenemang som speglar hela öns kreativa kraft. En kulturfestival stärker gemenskapen och ger lokala artister och föreningar en stor scen.',
    who: {
      primary: 'Orusts kulturskola',
      supporting: ['Orusts folkhögskola', 'Orusts Konstförening', 'Orusts kommun'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommaren',
    location: 'Henån',
    sustainability: { social: 5, ecological: 2, economic: 3 },
    associations: ['Orusts kulturskola', 'Orusts Konstförening'],
    type: 'Event',
  },
  {
    id: 60,
    themeId: 6,
    title: 'Mötesplats Orust — gemensam digital plattform',
    subtitle: 'En samlad plattform för öns föreningsliv',
    story:
      'Du öppnar Mötesplats Orust och ser att handarbetscirkeln söker nya medlemmar, fotbollslaget behöver en kassör och naturskyddsföreningen arrangerar en vandring nästa lördag. Allt på ett ställe. Du anmäler dig till vandringen direkt.',
    what:
      'En gemensam digital plattform för Orusts föreningar med kalender, rekryteringsannonsering och evenemangsinformation. Tillgänglig via webb och app.',
    why:
      'Föreningsliv på Orust är utspritt på Facebook-grupper, papperslappar och mun-till-mun. En gemensam plattform ökar synligheten och gör det lättare att engagera sig.',
    who: {
      primary: 'Orusts idrottsförbund',
      supporting: ['Orusts kommun', 'SIC (Scandinavian Innovation Campus)', 'Lokala IT-företag'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 5, ecological: 1, economic: 3 },
    associations: ['Orusts idrottsförbund', 'Studieförbundet Vuxenskolan'],
    type: 'Tjänst',
  },
];
