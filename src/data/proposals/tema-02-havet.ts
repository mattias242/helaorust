import type { Proposal } from '../types';

export const tema02: Proposal[] = [
  {
    id: 11,
    themeId: 2,
    title: 'Sillmarknaden i Mollösund',
    subtitle: 'Återuppliva ett levande marint kulturarv',
    story:
      'Det är en lördagsmorgon i juli vid Mollösunds hamn. Lukten av rökt sill hänger tung i luften. Gamla träbåtar ligger förtöjda vid kajen och försäljare ropar ut sina fångster. Du biter i en klassisk sillmacka och blickar ut mot skärgården. Det är så här Orust luktar.',
    what:
      'En storslagen sillmarknad arrangeras i Mollösunds hamn varje sommar, med sillfiskare, rökeridemonstationer, historiska berättelser och lokal mat. Marknaden kopplar det maritima arvet till en folkfest.',
    why:
      'Mollösund har en av Sveriges rikaste fisketraditioner och sillmarknaden var länge en höjdpunkt. Att återuppliva den stärker byns identitet, lockar turister och håller hantverket levande.',
    who: {
      primary: 'Mollösunds Fiskehamnsförening',
      supporting: ['Orusts kommun', 'Visit Bohuslän', 'Lokala rökare och fiskare'],
    },
    cost: 'Medel',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommaren',
    location: 'Mollösunds hamn',
    sustainability: { social: 5, ecological: 3, economic: 4 },
    associations: ['Mollösunds Fiskehamnsförening', 'Orusts Hembygdsförbund'],
    type: 'Marknad',
  },
  {
    id: 12,
    themeId: 2,
    title: 'Hummerpremiär-festival',
    subtitle: 'Fira hummersäsongens öppning på Orust',
    story:
      'Det är den tredje söndagen i september — hummerpremiär. Du är uppe i gryningen och ser fiskebåtarna glida ut från Hälleviksstrand. Tre timmar senare köper du din första hummer direkt av fiskaren vid kajen. Kvällen kokar du den hemma med citron och dill.',
    what:
      'En festival kring hummerpremiären med guidade fiskeutflykter, hummerkväll med lokal kock och direktförsäljning från fiskebåtarna vid Hälleviksstrand och Stocken.',
    why:
      'Hummerpremiären är ett unikt tillfälle att knyta ihop öns fiskekultur med ett folkligt evenemang som lockar besökare och stärker fiskenäringens ekonomi.',
    who: {
      primary: 'Hälleviksstrands Fiskelägeförening',
      supporting: ['Orusts kommun', 'Lokala restauranger', 'Visit Bohuslän'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Matintresserade, turister',
    season: 'Höst',
    location: 'Hälleviksstrand och Stocken',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Hälleviksstrands Fiskelägeförening', 'Orusts Hembygdsförbund'],
    type: 'Event',
  },
  {
    id: 13,
    themeId: 2,
    title: 'Marint upplevelsecentrum',
    subtitle: 'Havets liv tillgängligt för alla',
    story:
      'Du kliver in i det nya maritima upplevelsecentret vid Mollösunds hamn. Glasrutor visar marint liv från Gullmarsfjorden. Barn trängs vid ett akvarium med humrar och sjöborrar. En pensionerad fiskare berättar om sillens vandring. Du förstår för första gången hur havet fungerar.',
    what:
      'Ett litet marint naturum byggs vid Mollösund med akvarier, utställningar om ekosystem och fiskehistoria, och program för skolklasser och familjer.',
    why:
      'Orust omges av ett av Sveriges rikaste marina ekosystem men kunskapen om det är låg. Ett naturum ökar förståelsen, stärker miljöengagemanget och lockar besökare.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Havs- och vattenmyndigheten', 'Göteborgs universitets marina station i Tjärnö', 'Visit Bohuslän'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Familjer, skolelever, turister',
    season: 'Året runt',
    location: 'Mollösund',
    sustainability: { social: 4, ecological: 5, economic: 3 },
    associations: ['Orusts Naturskyddsförening', 'Bohusläns Hav och Fiskeförening'],
    type: 'Plats',
  },
  {
    id: 14,
    themeId: 2,
    title: 'Snorkelleder i Gullmaren',
    subtitle: 'Guidade snorkelupplevelser i havet runt Orust',
    story:
      'Det är en varm augustidag. Du glider under ytan i Gullmarsfjorden och ser en hummerkorg på botten, ett stim av makrill och sjöstjärnor i rosa och orange. Din guide pekar mot en stor torsk som rör sig längs berget. Havet runt Orust är ett under.',
    what:
      'Guidade snorkelturer längs utmärkta snorkelleder i Gullmarsfjorden och vid Orusts kust, med utrustningsuthyrning och säkerhetsbriefing. Tillgängligt för nybörjare från 8 år.',
    why:
      'Orusts undervattensliv är världsklass men nästan okänt för allmänheten. Snorkelleder skapar en ny turistattraktion och bygger kärlek till havet och havsmiljön.',
    who: {
      primary: 'Lokalt dykföretag / naturguide',
      supporting: ['Orusts turistbyrå', 'Orusts Naturskyddsförening', 'Visit Bohuslän'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Familjer, naturturister',
    season: 'Sommaren',
    location: 'Gullmarsfjorden, västra Orust',
    sustainability: { social: 3, ecological: 4, economic: 3 },
    associations: ['Orusts Naturskyddsförening', 'Bohusläns Dyksällskap'],
    type: 'Tjänst',
  },
  {
    id: 15,
    themeId: 2,
    title: 'Fiska med en fiskare',
    subtitle: 'Upplev yrkesfisket inifrån',
    story:
      'Klockan är fem på morgonen. Du kliver ombord på en fiskebåt från Hälleviksstrand i blådimman. Fiskaren berättar om hummerkorgarnas placering och om hur fisket förändrats under fyrtio år. Klockan nio är du tillbaka med en korg full av havets skatter.',
    what:
      'Yrkesfiskare på Orust tar med betalande gäster på sina riktiga fisketurer. Upplevelsen kombineras med frukost ombord och möjlighet att köpa fångsten direkt.',
    why:
      'Yrkesfisket är hotat och illa känt. Att öppna fisket för besökare genererar extra intäkter för fiskarna och skapar en autentisk upplevelse som inget annat kan erbjuda.',
    who: {
      primary: 'Orusts yrkesfiskare',
      supporting: ['Orusts turistbyrå', 'Visit Bohuslän', 'Sveriges Fiskares Riksförbund'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Turister, naturintresserade',
    season: 'Vår/sommar/höst',
    location: 'Hälleviksstrand, Stocken',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Sveriges Fiskares Riksförbund', 'Orusts Hembygdsförbund'],
    type: 'Tjänst',
  },
  {
    id: 16,
    themeId: 2,
    title: 'Flytande kafé vid kusten',
    subtitle: 'Mötesplats på pontonbrygga i skyddat läge',
    story:
      'Det är en stilla augustikväll. Du padlar din kajak in mot en flytande kafébrygga i en liten vik vid Orusts västkust. Du beställer en kopp kaffe och ett stycke sockerkaka och lyssnar på måsar och bockar. Det känns som att sitta mitt i havet.',
    what:
      'Ett litet flytande kafé på pontonbrygga etableras i ett skyddat läge vid kusten, nåbart med kajak, roddbåt och till fots. Enkelt utbud av kaffe, smörgåsar och lokala delikatesser.',
    why:
      'Orusts kust är vacker men det saknas enklare mötesplatser ute i skärgårdsmiljö. Ett flytande kafé skapar en unik upplevelse och ett socialt mål för utflykter.',
    who: {
      primary: 'Lokalt caféföretag',
      supporting: ['Orusts turistbyrå', 'Orusts kommun', 'Lokala kajakuthyrare'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Turister, friluftslivsutövare',
    season: 'Sommaren',
    location: 'Västkusten, Orust',
    sustainability: { social: 3, ecological: 3, economic: 3 },
    associations: ['Orusts Kajakförening', 'Bohusläns Segelsällskap'],
    type: 'Plats',
  },
  {
    id: 17,
    themeId: 2,
    title: 'Maritim museiväg',
    subtitle: 'Skyltad historisk väg längs kusten',
    story:
      'Du följer en skyltad strandpromenad från Mollösund norrut. Vid varje gammalt fiskeläge finns en skylt med bild och text om hur folk levde här. Du stannar vid en gammal brygga och läser om sillfiskeriets boom på 1880-talet. Historien lever i de kala klipporna.',
    what:
      'En skyltad maritim museiväg längs Orusts westkust med informationsskyltar, QR-koder och audioguide. Kopplar fiskelägen, gamla varv och hamnmiljöer till vandringsleder.',
    why:
      'Orusts maritima historia är rik men osynlig för de flesta besökare. En museiväg gör historien tillgänglig och ger vandringen ett kulturellt djup.',
    who: {
      primary: 'Orusts Hembygdsförbund',
      supporting: ['Orusts kommun', 'Visit Bohuslän', 'Länsstyrelsen Västra Götaland'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Turister, historieintresserade',
    season: 'Året runt',
    location: 'Westkusten, Orust',
    sustainability: { social: 3, ecological: 1, economic: 3 },
    associations: ['Orusts Hembygdsförbund', 'Bohusläns Museum'],
    type: 'Infrastruktur',
  },
  {
    id: 18,
    themeId: 2,
    title: 'Havsskola för barn',
    subtitle: 'Sommarläger med marint fokus',
    story:
      'Det är en tisdag i juli. Tio barn från Orust och fem som är på semester deltar i havsskolan vid Hälleviksstrands hamn. De håvar räkor, undersöker dem under lupp och lär sig om havets näringscykel. En av barnen bestämmer sig för att bli biolog.',
    what:
      'En veckos havsskola för barn 8–14 år med snorkling, räkhåvning, fiskenät, marint laboratorium och besök på ett yrkesfiskefartyg. Arrangeras varje sommar.',
    why:
      'Havet är Orusts viktigaste resurs men nästa generation vet för lite om det. Havsskolan skapar kärlek till havet, intresse för marina yrken och en hållbar framtid.',
    who: {
      primary: 'Orusts folkhögskola',
      supporting: ['Orusts kommun', 'Göteborgs universitets marinbiologiska institution', 'Lokala fiskare'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Barn 8–14 år',
    season: 'Sommaren',
    location: 'Hälleviksstrand',
    sustainability: { social: 4, ecological: 5, economic: 2 },
    associations: ['Orusts Naturskyddsförening', 'Friluftsfrämjandet Orust'],
    type: 'Event',
  },
  {
    id: 19,
    themeId: 2,
    title: 'Blå cykelväg — kust-runt Orust',
    subtitle: 'Sammanhängande cykelled längs hela kusten',
    story:
      'Du startar i Mollösund tidigt på morgonen med cykeln lastad med picknickkorg. Längs den nya kustleden passerar du fiskelägen, klipphällar och ett gammalt sliperi. Vid lunchrasten äter du vid en vik med kristallklart vatten. Du ser havet hela vägen.',
    what:
      'En sammanhängande cykelled längs Orusts hela kust, med skyltning, rastplatser och koppling till färjor och orter. Leden ska gå nära vatten hela vägen och passa turister och motionärer.',
    why:
      'Orust saknar en tydlig cykelled längs kusten trots sin vackra kustlinje. En blå cykelväg lockar cykelturister och gör öns vackraste sidor tillgängliga utan bil.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Trafikverket', 'Visit Bohuslän', 'Cykelfrämjandet Västra Götaland'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Cyklister, turister',
    season: 'Vår/sommar/höst',
    location: 'Hela Orusts kust',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Cykelfrämjandet', 'Visit Bohuslän'],
    type: 'Infrastruktur',
  },
  {
    id: 20,
    themeId: 2,
    title: 'Havets dag på Orust',
    subtitle: 'Årlig festival för marint liv och fiskekultur',
    story:
      'Det är Havets dag, sista helgen i juni. Hela Henåns hamn är full av liv: kajaktävling, fisketävling för barn, utställning om marina arter och konsert på bryggan. Familjer från hela ön träffas. En dag i året enas Orust kring havet.',
    what:
      'En helgsfestival i Henåns hamn med kajaktävling, fisketävling, marinbiologisk utställning, matmarknad och konsert. Arrangeras varje år sista helgen i juni.',
    why:
      'Orust saknar ett samlande evenemang som firar öns allra viktigaste resurs — havet. Havets dag skapar en gemensam identitet och lockar besökare från hela regionen.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Orusts Kajakförening', 'Lokala fiskeföreningar', 'Visit Bohuslän'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommaren',
    location: 'Henåns hamn',
    sustainability: { social: 5, ecological: 3, economic: 4 },
    associations: ['Orusts Segelsällskap', 'Orusts Kajakförening'],
    type: 'Event',
  },
];
