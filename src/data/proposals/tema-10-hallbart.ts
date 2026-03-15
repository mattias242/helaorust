import type { Proposal } from '../types';

export const tema10: Proposal[] = [
  {
    id: 91,
    themeId: 10,
    title: 'Solenergi på Orusts tak',
    subtitle: 'Gemensam satsning på solpaneler för hushåll och företag',
    story:
      'Det är en dag i maj och din granne Kerstin berättar att hennes elräkning sjunkit med 60 procent sedan hon gick med i solenergikooperativet. Du funderade länge men nu skriver du under. Det finns tak på hela Orust som ännu inte producerar ett enda watt.',
    what:
      'Ett kommunalt solenergikooperativ som samordnar inköp och installation av solpaneler för hushåll och föreningslokaler på Orust. Gemensamma avtal ger lägre priser.',
    why:
      'Orusts soliga sommarhalvår gör solpaneler till ett ekonomiskt smart val. Gemensamma inköp via kooperativ sänker kostnaden och gör det möjligt för fler att ställa om.',
    who: {
      primary: 'Orusts Energikooperativ',
      supporting: ['Orusts kommun', 'Orust Sparbank', 'Energimyndigheten'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Husägare, föreningar',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 3, ecological: 5, economic: 4 },
    associations: ['Orusts Energikooperativ', 'Orusts Naturskyddsförening'],
    type: 'Tjänst',
  },
  {
    id: 92,
    themeId: 10,
    title: 'Cirkulärt centrum — återbruksmarknad',
    subtitle: 'Marknadsplats för begagnat på Orust',
    story:
      'Det är en lördagsmorgon och du vandrar längs raderna av bord vid Henåns återbruksmarknad. En cykel som behöver lite olja, en gammal fiskeutrustning, böcker och porslin. Du hittar exakt den kastrull du sökt. Pengarna stannar på ön.',
    what:
      'En månadsvis återbruksmarknad i Henån med kläder, möbler, böcker, verktyg och sportredskap. Fri entré för säljare och köpare. Samarbetar med ett lokalt reparationscafé.',
    why:
      'Återbruk minskar avfall och håller pengar i det lokala kretsloppet. En återbruksmarknad normaliserar hållbar konsumtion och skapar en social mötesplats.',
    who: {
      primary: 'Orusts Naturskyddsförening',
      supporting: ['Orusts kommun', 'Lokala föreningar', 'Studiefrämjandet Orust'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Vår/sommar/höst',
    location: 'Henån centrum',
    sustainability: { social: 4, ecological: 5, economic: 3 },
    associations: ['Orusts Naturskyddsförening', 'Studiefrämjandet Orust'],
    type: 'Marknad',
  },
  {
    id: 93,
    themeId: 10,
    title: 'SIC som hållbarhetslabb',
    subtitle: 'Göra Scandinavian Innovation Campus till ett levande labb',
    story:
      'Du är student och besöker SIC i Ellös. I ett av rummen demonstreras ett nytt system för fiskodling med noll avfall. I nästa rum testas ett bioplastharts för båtbottnar. Du träffar ett team på fyra som ska sälja systemet till norska fiskodlare. Det händer här.',
    what:
      'SIC etableras som ett öppet hållbarhetslabb med testbäddar för nya teknologier: förnybar energi, hållbar sjömat, båtteknik och cirkulär design. Öppet för externa företag och studenter.',
    why:
      'SIC har infrastruktur och läge för att bli ett nationellt centrum för hållbar ö-innovation. En tydligare roll som labb stärker Orusts profil och lockar talanger.',
    who: {
      primary: 'SIC (Scandinavian Innovation Campus)',
      supporting: ['RISE Research Institutes of Sweden', 'Chalmers tekniska högskola', 'Orusts kommun'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Innovatörer, forskare, studenter',
    season: 'Året runt',
    location: 'SIC, Orust',
    sustainability: { social: 3, ecological: 5, economic: 5 },
    associations: ['SIC Orust', 'RISE Research Institutes of Sweden'],
    type: 'Plats',
  },
  {
    id: 94,
    themeId: 10,
    title: 'Reparationscafé Orust',
    subtitle: 'Laga istället för att kasta',
    story:
      'Du tar med dig en trasig kaffebryggare till reparationscaféet i Henån. En pensionerad elektriker tittar på den. "Bara en kondensator" säger han. Tjugo minuter senare fungerar den. Du betalar en symbolisk slant. Maskinen hade hamnat på soptippen annars.',
    what:
      'Ett månadsvis reparationscafé med volontärer som reparerar hemelektronik, cyklar, kläder och möbler. Öppet för alla. Samarbetar med folkhögskolan och lokala hantverkare.',
    why:
      'Konsumtionssamhällets "slit och släng" är kostsamt och miljöförstörande. Reparationscaféet erbjuder ett konkret alternativ och förenar generationer kring hantverket att laga.',
    who: {
      primary: 'Orusts folkhögskola',
      supporting: ['Orusts Naturskyddsförening', 'Studieförbundet Vuxenskolan', 'Lokala hantverkare'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Höst/vinter',
    location: 'Henån',
    sustainability: { social: 4, ecological: 5, economic: 3 },
    associations: ['Orusts folkhögskola', 'Orusts Naturskyddsförening'],
    type: 'Event',
  },
  {
    id: 95,
    themeId: 10,
    title: 'Hållbar fiskenäring — certifiering och märkning',
    subtitle: 'Märk Orusts fisk som hållbart fångad',
    story:
      'Du handlar i en Göteborgbutik och ser fisken märkt "Orust Certifierad — hållbart fångad". Du vet nu att den är fångad med selektiva metoder och att fiskaren lever ett etiskt liv. Du väljer den framför ett alternativ utan märkning. Orusts fiskare tjänar mer.',
    what:
      'En certifierings- och märkningssatsning för Orusts yrkesfiskare som uppfyller hållbarhetskrav: selektiva fångstmetoder, låga biprodukter och god djuromsorg.',
    why:
      'Konsumenter efterfrågar hållbar fisk men har svårt att veta vad de väljer. En tydlig Orust-certifiering stärker fiskarnas varumärke, motiverar premiumpriser och driver branschen mot mer hållbara metoder.',
    who: {
      primary: 'Orusts Fiskareförbund',
      supporting: ['Havs- och vattenmyndigheten', 'MSC Marine Stewardship Council', 'Orusts turistbyrå'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Yrkesfiskare, konsumenter',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 3, ecological: 5, economic: 4 },
    associations: ['Sveriges Fiskares Riksförbund', 'Orusts Naturskyddsförening'],
    type: 'Tjänst',
  },
  {
    id: 96,
    themeId: 10,
    title: 'Ekologiska odlingslotter',
    subtitle: 'Stadsodling och gemensamma odlingsytor på Orust',
    story:
      'Du har ingen trädgård men nu har du en lott i Henåns stadsodling. Du odlar tomater, gurka och örter på sex kvadratmeter. Grannen som odlar bredvid byter med dig — hennes potatisar mot dina tomater. Det är august och du handlar inget grönt i butiken.',
    what:
      'Kommunen avsätter mark för gemensamma odlingslotter i Henån, Ellös och Varekil. Föreningarna driver odlingarna, och kommunen erbjuder kompost, vattenuttag och redskap.',
    why:
      'Stadsodling stärker matsäkerheten, minskar matavfall, skapar gemenskap och förbättrar psykisk hälsa. Det är ett konkret sätt att leva hållbart på Orust.',
    who: {
      primary: 'Orusts Naturskyddsförening',
      supporting: ['Orusts kommun', 'Lokala odlingsföreningar', 'Studiefrämjandet Orust'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Vår/sommar/höst',
    location: 'Henån, Ellös, Varekil',
    sustainability: { social: 4, ecological: 5, economic: 3 },
    associations: ['Orusts Naturskyddsförening', 'Studiefrämjandet Orust'],
    type: 'Plats',
  },
  {
    id: 97,
    themeId: 10,
    title: 'Klimatanpassad strandzon',
    subtitle: 'Skydda Orusts kust inför havsnivåhöjning',
    story:
      'Det är en novemberstorm och du ser att vattnet för första gången nått upp mot husknuten i Mollösund. Det är en varningssignal. Kommunens klimatanpassningsplan, som lades fram förra året, har redan börjat genomföras. Strandzonens vegetation skyddar. Det är ett steg framåt.',
    what:
      'En klimatanpassningsplan för Orusts känsligaste kustmiljöer med naturbaserade lösningar: dyngörna, strandvegetation, begränsad byggnation och informationsskyltar om risker.',
    why:
      'Orust är en ö och extremt exponerad för stigande havsnivåer och ökad stormsintensitet. Klimatanpassning skyddar boende, fastigheter och ekosystem.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Länsstyrelsen Västra Götaland', 'SMHI', 'Orusts Naturskyddsförening'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla, framtida generationer',
    season: 'Året runt',
    location: 'Hela Orusts kust',
    sustainability: { social: 3, ecological: 5, economic: 4 },
    associations: ['Orusts Naturskyddsförening', 'WWF Sverige'],
    type: 'Infrastruktur',
  },
  {
    id: 98,
    themeId: 10,
    title: 'Orust energibalans — lokal energiplan',
    subtitle: 'Planera mot ett fossilfritt ösamhälle',
    story:
      'Du sitter i kommunfullmäktige och får presentationen av Orusts nya energiplan. År 2035 ska ön producera mer förnybar energi än den förbrukar. Sol, vind, vågkraft och biogas. Du röstar ja. Det är klart. Orust ska bli det första fossilfria ösamhället i Sverige.',
    what:
      'En lokal energiplan för Orust med mål att bli självförsörjande på förnybar energi till 2035. Inkluderar kartläggning av potential, mål per sektor och investeringsplan.',
    why:
      'En lokal energiplan ger riktning och skapar förutsättningar för att göra Orust till ett föregångsexempel för hållbart ösamhälle i Norden.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Energimyndigheten', 'SIC (Scandinavian Innovation Campus)', 'Orusts Energikooperativ'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 5, economic: 5 },
    associations: ['Orusts Energikooperativ', 'Orusts Naturskyddsförening'],
    type: 'Tjänst',
  },
  {
    id: 99,
    themeId: 10,
    title: 'Hållbarhetsindex för Orust',
    subtitle: 'Mät och publicera öns hållbarhetsarbete',
    story:
      'Du öppnar kommunens webbplats och ser Orusts hållbarhetsindex för i år. Biologisk mångfald är upp, koldioxidutsläpp är ner, andelen lokalt producerad mat är upp. Du delar det med vänner. Transparensen gör att du litar på kommunen.',
    what:
      'Ett årligt hållbarhetsindex för Orust som mäter och publicerar nyckeltal: koldioxid, biologisk mångfald, lokal matproduktion, kollektivtrafikanvändning och förnybar energi.',
    why:
      'Det som mäts förbättras. Ett öppet hållbarhetsindex skapar ansvarsutkrävning, engagerar medborgarna och positionerar Orust som ett föregångars-ösamhälle.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Länsstyrelsen Västra Götaland', 'SIC (Scandinavian Innovation Campus)', 'Orusts Naturskyddsförening'],
    },
    cost: 'Liten',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 5, economic: 3 },
    associations: ['Orusts Naturskyddsförening', 'SIC Orust'],
    type: 'Tjänst',
  },
  {
    id: 100,
    themeId: 10,
    title: 'Orust — pionjärön för hållbar ö-livsstil',
    subtitle: 'Positionera Orust som ett internationellt föredöme',
    story:
      'Du läser en artikel i en brittisk miljötidning: "Orust — the island that chose a different future." Den berättar om solenergikooperativet, certifierat fiske, elcyklar och SIC:s innovationer. Dina vänner skickar länken till dig och frågar om det är sant. Det är sant.',
    what:
      'En aktiv kommunikationssatsning som berättar om Orusts hållbarhetsarbete nationellt och internationellt. Inkluderar studiebesök, konferenser och partnerskap med liknande öar i Europa.',
    why:
      'Orust har alla förutsättningar att bli ett internationellt föredöme för hållbar ö-livsstil. Att kommunicera det aktivt lockar talanger, turister och investeringar.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['SIC (Scandinavian Innovation Campus)', 'Visit Bohuslän', 'Västra Götalandsregionen'],
    },
    cost: 'Medel',
    timeline: 'Långsiktig',
    targetGroup: 'Alla, internationella besökare',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 5, economic: 5 },
    associations: ['SIC Orust', 'Orusts Naturskyddsförening'],
    type: 'Tjänst',
  },
];
