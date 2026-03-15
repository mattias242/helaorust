import type { Proposal } from '../types';

export const tema05: Proposal[] = [
  {
    id: 41,
    themeId: 5,
    title: 'Hummerfest på Orust',
    subtitle: 'En vecka som firar öns kronjuvel',
    story:
      'Det är hummerpremiärens kväll i Stocken. Restaurangens kök luktar smör och vitlök, humrarna krälar i korgar vid disken och folk köar utanför. Du har bokat bord tre veckor i förväg. Fisket, maten och gemenskapen är ett. Det är Orust på sitt bästa.',
    what:
      'En veckas hummerfestival i slutet av september med hummerlunch direkt från båt, kokkonkurrens, tasting och hantverksmarknad. Arrangeras i Stocken, Hälleviksstrand och Mollösund.',
    why:
      'Hummerpremiären är Orusts mest välkända matnyheter men utnyttjas inte fullt ut. En hummerfestival drar besökare från hela landet och stärker lokala restauranger och fiskare.',
    who: {
      primary: 'Orusts restaurangföretagare',
      supporting: ['Orusts turistbyrå', 'Visit Bohuslän', 'Lokala fiskare'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Matintresserade, turister',
    season: 'Höst',
    location: 'Stocken, Hälleviksstrand, Mollösund',
    sustainability: { social: 4, ecological: 3, economic: 5 },
    associations: ['Sveriges Kockars Riksförbund lokalt', 'Orusts Hembygdsförbund'],
    type: 'Event',
  },
  {
    id: 42,
    themeId: 5,
    title: 'Orusts gårdsmarked',
    subtitle: 'Direktförsäljning från öns bönder och fiskare',
    story:
      'Det är lördagsmorgon i Henån. Du lyfter på locket av en korg och doften av nybakade kanelbullar blandas med dill och rökt lax. En bonde från Myckleby säljer sina ägg och rotfrukter. En fiskare erbjuder morgonens fångst. Du handlar allt du behöver för helgens mat.',
    what:
      'En permanent bondsmarknad i Henån varje lördag under sommarsäsongen med lokala producenter: bönder, fiskare, charkuterier och hantverksbagare. Direktförsäljning utan mellanhänder.',
    why:
      'Lokala producenter på Orust har svårt att nå konsumenter. En gårdsmarknad skapar en direktkanal, ger producenter bättre marginaler och ger konsumenter färskare råvaror.',
    who: {
      primary: 'Orusts Lantbruksförening',
      supporting: ['Orusts kommun', 'LRF Västra Götaland', 'Lokala restauranger'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar/höst',
    location: 'Henån centrum',
    sustainability: { social: 4, ecological: 4, economic: 4 },
    associations: ['LRF Västra Götaland', 'Orusts Lantbruksförening'],
    type: 'Marknad',
  },
  {
    id: 43,
    themeId: 5,
    title: 'Sill, lax och lust — matfestival',
    subtitle: 'Orusts matnyttohet i ett smakprogram',
    story:
      'Du sitter vid ett bord i Mollösunds hamn. Framför dig ett brett smakprogram: rökt sill med gräddfil och rödlök, grillad lax med dillsås och kokt hummer med aioli. Allt fångat eller odlat på Orust. Du vet inte var du ska börja.',
    what:
      'En endagsfestival med fokus på Orusts råvaror — sill, lax, hummer och gårdsmat. Inkluderar matlagningsvisning, råvarumarknad och guidat smakprogram med lokala kockar.',
    why:
      'Orust har råvaror av världsklass men saknar ett evenemang som sätter dem i centrum. En matfestival lockar matentusiaster och ger restaurangerna ett unikt marknadsföringsfönster.',
    who: {
      primary: 'Orusts restaurangföretagare',
      supporting: ['Orusts turistbyrå', 'Visit Bohuslän', 'Lokala fiskare och bönder'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Matentusiaster, turister',
    season: 'Sommaren',
    location: 'Mollösunds hamn',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Orusts Hembygdsförbund', 'Visit Bohuslän'],
    type: 'Event',
  },
  {
    id: 44,
    themeId: 5,
    title: 'Rökeriet — upplevelse och direktförsäljning',
    subtitle: 'Besöksrökeri för sill, lax och makrill',
    story:
      'Du kliver in i ett litet rökeri vid Hälleviksstrand. Röken biter lite i ögonen. Ägaren öppnar locket och visar fyra lackat rosa laxfilé som ligger i spackla med rök. Du köper ett paket och äter det i bilen på vägen hem. Det smakar Orust.',
    what:
      'Ett besöksrökeri etableras med daglig produktion, guidade visningar, direktförsäljning och möjlighet att boka rökningskurser. Placeras i anslutning till en aktiv fiskehamn.',
    why:
      'Rökt fisk är Orusts signatur men det finns inget besöksrökeri att ta med gäster till. Ett sådant skapar en turistattraktion, ger en verklig upplevelse och säkrar avsättning för lokalt fisk.',
    who: {
      primary: 'Lokalt fiskeföretag',
      supporting: ['Orusts turistbyrå', 'Orusts Hembygdsförbund', 'Visit Bohuslän'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Turister, matintresserade',
    season: 'Sommar/höst',
    location: 'Hälleviksstrand',
    sustainability: { social: 3, ecological: 3, economic: 4 },
    associations: ['Sveriges Fiskares Riksförbund', 'Orusts Hembygdsförbund'],
    type: 'Plats',
  },
  {
    id: 45,
    themeId: 5,
    title: 'Pop-up-krog i fiskeläge',
    subtitle: 'Tillfällig restaurang direkt vid havet',
    story:
      'Det är en julimåndagskväll och du sitter på en provisorisk bänk utanför ett rött fiskebodsläge i Lyse. En kock serverar tre rätter med fisk som fångades i morse. Ingen meny — bara vad havet gav idag. Solen sjunker. Det smakar bättre än vad du haft på länge.',
    what:
      'En pop-up-restaurang öppnar i fiskelägen längs Orusts kust under sommaren. Menyn baseras på dagens fångst, serveras utomhus och byter plats veckorna igenom.',
    why:
      'Orusts kust är en fantastisk scen för matupplevelser men det saknas restauranger i fiskelägen. Pop-up-krogar demokratiserar upplevelsen och skapar en unik turistprodukt.',
    who: {
      primary: 'Lokala kockar och restauratörer',
      supporting: ['Orusts turistbyrå', 'Lokala fiskare', 'Visit Bohuslän'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Turister, matintresserade',
    season: 'Sommaren',
    location: 'Lyse, Stocken och övriga fiskelägen',
    sustainability: { social: 4, ecological: 3, economic: 3 },
    associations: ['Orusts Restaurangförening', 'Sveriges Kockars Riksförbund'],
    type: 'Event',
  },
  {
    id: 46,
    themeId: 5,
    title: 'Matlagningskurs med lokala råvaror',
    subtitle: 'Lär dig laga hummer, sill och lax',
    story:
      'Du vet inte hur man gör klassisk surströmming eller kokar hummer rätt. Nu är du i köket på Orusts folkhögskola med en pensionerad fiskares hustru som lärare. Hon visar hur sillfilén rullas, kryddas och läggs i. Du tar med dig tre burkar hem.',
    what:
      'Matlagningskurser med fokus på Orusts råvaror: hummerkokningens konst, silltillredning, laxberedning och gårdsmatens möjligheter. Kurser för turister och öbor.',
    why:
      'Många vet inte hur man tillagar färska skaldjur och lokalt fångad fisk. Kurser skapar ett unikt turistutbud och stärker uppskattningen för Orusts matkultur.',
    who: {
      primary: 'Orusts folkhögskola',
      supporting: ['Lokala kockar', 'Orusts turistbyrå', 'Lokala fiskare och bönder'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Turister, matintresserade',
    season: 'Sommar/höst',
    location: 'Orusts folkhögskola',
    sustainability: { social: 4, ecological: 3, economic: 3 },
    associations: ['Orusts folkhögskola', 'Studieförbundet Vuxenskolan'],
    type: 'Event',
  },
  {
    id: 47,
    themeId: 5,
    title: 'Orusts gårdsguide',
    subtitle: 'Digital karta över lokala producenter',
    story:
      'Du planerar veckans mat och öppnar Orusts gårdsguide. Den visar direkt att det finns ett äggbonde tre kilometer bort, en charkuteri i Tegneby och en grönsaksgård i Myckleby. Du beställer direkt. Maten är hemma nästa dag, packad med halmstrå.',
    what:
      'En digital och tryckt guide som kartlägger alla lokala producenter på Orust med kontaktinfo, sortiment och öppettider. Uppdateras löpande och distribueras till turister och öbor.',
    why:
      'Orust har fler lokala matproducenter än de flesta vet. En guide gör dem synliga, ökar deras försäljning och hjälper konsumenter att äta mer lokalt.',
    who: {
      primary: 'Orusts Lantbruksförening',
      supporting: ['Orusts turistbyrå', 'Orusts kommun', 'LRF Västra Götaland'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 3, ecological: 4, economic: 4 },
    associations: ['LRF Västra Götaland', 'Orusts Lantbruksförening'],
    type: 'Tjänst',
  },
  {
    id: 48,
    themeId: 5,
    title: 'Ostron och bubbel — Gullmar-provning',
    subtitle: 'Matupplevelse med fokus på Gullmarsfjordens råvaror',
    story:
      'Du sitter i en liten stuga vid Gullmarsfjordens strand. Framför dig en bricka med öppnade ostron direkt från vattenodlingen, glasen fylls med ett svalt vitt vin. En av männen i sällskapet har aldrig ätit ostron förut. Han tar sitt första. "Det smakar hav" säger han.',
    what:
      'Guidade ostronsmakning och råvaruupplevelse vid Gullmarsfjorden med lokal ostronsproduktion, vinsällning och berättelse om fjordens ekosystem.',
    why:
      'Gullmarsfjorden hyser en av landets rikaste sjömatsmiljöer. En ostronsupplevelse skapar ett exklusivt turistutbud och synliggör fjordens unika produkter.',
    who: {
      primary: 'Lokalt ostronsföretag',
      supporting: ['Orusts turistbyrå', 'Visit Bohuslän', 'Göteborgs university Tjärnölaboratoriet'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Turister, matentusiaster',
    season: 'Sommar/höst',
    location: 'Gullmarsfjorden, Orust',
    sustainability: { social: 3, ecological: 4, economic: 4 },
    associations: ['Bohusläns Hav och Fiskeförening', 'Visit Bohuslän'],
    type: 'Tjänst',
  },
  {
    id: 49,
    themeId: 5,
    title: 'Orust matbibel',
    subtitle: 'En kokbok om öns råvaror och recept',
    story:
      'Du bläddrar i kokboken och läser om äggfiskeriets historia i Mollösund. Sedan ett recept på sill i senap från en 80-årig öbo, sedan ett nytt fusionrecept på hummer taco från en ung kock i Henån. Du kokar siillbuljongen, och köket doftar Orust.',
    what:
      'En professionellt producerad kokbok om Orusts mat, råvaror och mattraditioner. Kombinerar historiska recept med moderna tolkningar och berättelser om producenter.',
    why:
      'Orusts matkultur är rik men odokumenterad. En kokbok sprider öns identitet, stärker stoltheten och kan säljas till turister som ett unikt minne.',
    who: {
      primary: 'Orusts turistbyrå',
      supporting: ['Lokala kockar', 'Orusts Hembygdsförbund', 'Orust Sparbank som sponsor'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla, turister',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 2, economic: 3 },
    associations: ['Orusts Hembygdsförbund', 'Studieförbundet Vuxenskolan'],
    type: 'Tjänst',
  },
  {
    id: 50,
    themeId: 5,
    title: 'Fiskrestaurang med eget fiske',
    subtitle: 'En restaurang som äger sin försörjningskedja',
    story:
      'Du kliver in i restaurangen vid Hälleviksstrand. Skylten bakom baren visar dagens fångst — fiskaren kom in i morse med tio humrar, tjugo makrill och en havsabborre. Du väljer hummern. Kocken berättar vad han heter, fiskaren som fångade den.',
    what:
      'Stöd och facilitering för en ny restaurang på Orust som bygger hela sin affärsmodell kring eget eller direkt partnerfiske. Kommunen hjälper med tillståndsprocessen och marknadsföring.',
    why:
      'Restauranger som äger sina leverantörsrelationer med fiskare erbjuder en autentisk upplevelse och skapar starkare lokala ekonomiska cirklar.',
    who: {
      primary: 'Privat restauratör',
      supporting: ['Orusts kommun', 'Orust Sparbank', 'Lokala fiskare'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Turister, matentusiaster',
    season: 'Sommar/höst',
    location: 'Hälleviksstrand',
    sustainability: { social: 4, ecological: 4, economic: 5 },
    associations: ['Orusts Restaurangförening', 'Sveriges Fiskares Riksförbund'],
    type: 'Plats',
  },
];
