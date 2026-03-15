import type { Proposal } from '../types';

export const tema03: Proposal[] = [
  {
    id: 21,
    themeId: 3,
    title: 'Öppet varv — Hallberg-Rassy besöksdag',
    subtitle: 'Låt allmänheten se världens bästa båtbyggeri',
    story:
      'Du kliver in genom porten till Hallberg-Rassys varv i Ellös och stannar upp. Snickarnas handplaning av mahogny, fibern som läggs för hand, lacket som torkar under starka lampor. Du förstår varför dessa båtar kostar miljoner — och varför Orust är världskänt inom segling.',
    what:
      'Hallberg-Rassy öppnar varvet för allmänheten en dag per månad under sommaren. Guidade turer visar produktionen, hantverkarna berättar om sina yrken och besökare kan prova enklare moment.',
    why:
      'Hallberg-Rassy är Orusts stoltaste varumärke men de flesta öbor har aldrig sett produktionen. Öppet varv skapar stolthet, rekryterar framtida hantverkare och lockar turist­er.',
    who: {
      primary: 'Hallberg-Rassy AB',
      supporting: ['Orusts turistbyrå', 'Visit Bohuslän', 'Orusts folkhögskola'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla, seglingsintresserade',
    season: 'Sommaren',
    location: 'Hallberg-Rassy, Ellös',
    sustainability: { social: 4, ecological: 2, economic: 4 },
    associations: ['Orusts Hembygdsförbund', 'Svenska Båtunionen'],
    type: 'Event',
  },
  {
    id: 22,
    themeId: 3,
    title: 'Träbåtsskola för unga',
    subtitle: 'Lär dig bygga och segla en träbåt',
    story:
      'Du är sexton år och har aldrig hållit i en hyvel. Men nu vet du hur man lägger kölen, böjer en bordläggning och tätar en foga. Under sommaren har du byggt din första lilla julle av ek med egna händer. Du sjösätter den i Ellösviken och det är ett av de bästa ögonblicken i ditt liv.',
    what:
      'En sommarlång träbåtsskola för ungdomar 14–18 år vid Ellös. Deltagarna bygger en liten träbåt från grunden under ledning av erfarna båtbyggare, och lär sig segla den.',
    why:
      'Träbåtsbyggeri riskerar att dö ut om inte unga lär sig hantverket. En båtskola rekryterar till yrket, skapar stolthet och ger unga orusungdomar en unik kompetens.',
    who: {
      primary: 'Orusts folkhögskola',
      supporting: ['Hallberg-Rassy AB', 'Orusts kommun', 'Svenska Båtbyggarförbundet'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Ungdomar 14–18 år',
    season: 'Sommaren',
    location: 'Ellös',
    sustainability: { social: 5, ecological: 3, economic: 3 },
    associations: ['Orusts folkhögskola', 'Svenska Båtunionen'],
    type: 'Event',
  },
  {
    id: 23,
    themeId: 3,
    title: 'Båtmuseum i Ellös',
    subtitle: 'Orusts båtbyggarhistoria samlad under ett tak',
    story:
      'Du går längs Ellös kajen och kliver in i den gamla maskinhallen som nu är museum. Gamla ritningar från 1950-talets varv sitter inramade på väggarna. En äldre träbåt hänger från taket. Din farfar pekar och säger: "Den byggde en kompis till mig." Det är Orusts minne.',
    what:
      'Ett båtmuseum i Ellös med historiska båtar, ritningar, verktyg och berättelser om öns båtbyggartradition — från träbåtarnas guldålder till Hallberg-Rassys framgångar.',
    why:
      'Orusts rika båtbyggarhistoria riskerar att glömmas bort. Ett museum bevarar hantverket, lockar turister och stärker öns unika identitet som Skandinaviens båtbyggarcentrum.',
    who: {
      primary: 'Orusts Hembygdsförbund',
      supporting: ['Orusts kommun', 'Hallberg-Rassy AB', 'Bohusläns Museum'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla, turister',
    season: 'Året runt',
    location: 'Ellös',
    sustainability: { social: 4, ecological: 1, economic: 3 },
    associations: ['Orusts Hembygdsförbund', 'Bohusläns Museum'],
    type: 'Plats',
  },
  {
    id: 24,
    themeId: 3,
    title: 'Klassiska båtar — Ellös träbåtsrally',
    subtitle: 'Samling av klassiska träbåtar i Ellös hamn',
    story:
      'Det är en lördag i juli och Ellös hamn är fylld av lackade mahognybåtar, gamla jollar och klassiska segelbåtar. Ägarna polerar och pratar teknik. Du vandrar längs kajerna och förundras. Lukten av trä och tjära och salt vatten. Det är en annan tid.',
    what:
      'Ett årligt träbåtsrally i Ellös med uppvisning av klassiska träbåtar, tävlingssegling, hantverksdemonstationer och fika i hamnen. Öppet för hela familjen.',
    why:
      'Träbåtarnas kultur är levande men behöver en samlingsplats. Ellös med sin båtbyggartradition är den naturliga platsen för ett rally som lockar både entusiaster och nybörjare.',
    who: {
      primary: 'Ellös Båtsällskap',
      supporting: ['Orusts turistbyrå', 'Orusts Hembygdsförbund', 'Svenska Båtunionen'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Båtentusiaster, turister',
    season: 'Sommaren',
    location: 'Ellös hamn',
    sustainability: { social: 4, ecological: 2, economic: 3 },
    associations: ['Ellös Båtsällskap', 'Svenska Båtunionen'],
    type: 'Event',
  },
  {
    id: 25,
    themeId: 3,
    title: 'Hantverkslärlingsplatser i varv',
    subtitle: 'Subventionerade lärlingsplatser för unga båtbyggare',
    story:
      'Du är arton år och har fått en lärlingsplats på ett litet träbåtsvarv utanför Ellös. Varje dag lär du dig ett nytt moment — i dag är det att laminera en fiberduk. Om ett år kan du kalla dig båtbyggare. Orust behöver fler som dig.',
    what:
      'Kommunen och regionen subventionerar lärlingsplatser för unga båtbyggare vid Orusts varv och hantverksföretag. Lärlingarna kombinerar praktik med teoristudier på folkhögskolan.',
    why:
      'Båtbyggarbranschen på Orust lider av kompetensbrist. Subventionerade lärlingsplatser gör det möjligt för fler varv att ta in unga och säkrar hantverkstraditionen för framtiden.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Hallberg-Rassy AB', 'Orusts folkhögskola', 'Västra Götalandsregionen'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Unga 18–25 år',
    season: 'Året runt',
    location: 'Ellös och övriga varv på Orust',
    sustainability: { social: 5, ecological: 2, economic: 5 },
    associations: ['Svenska Båtbyggarförbundet', 'Orusts folkhögskola'],
    type: 'Tjänst',
  },
  {
    id: 26,
    themeId: 3,
    title: 'Seglingsskola — "Lär dig segla på Orust"',
    subtitle: 'Nybörjarkurser med fokus på klassisk segling',
    story:
      'Det är din första dag på seglingsskolan. Du sitter i en liten jolle i Ellösviken och din instruktör förklarar varför vinden fyller seglet snett. Solen glittrar på vattnet. Du väljer en kurs och seglar för första gången på egen hand. Orust har gett dig en ny passion.',
    what:
      'En seglingsskola för nybörjare — barn, ungdomar och vuxna — med kurser anpassade för alla nivåer. Utgår från Ellös och Mollösund med fokus på klassisk segling i träbåtar.',
    why:
      'Segling är kärnan i Orusts identitet men tillgängligheten är låg för dem utan båt. En nybörjarvänlig seglingsskola demokratiserar segling och rekryterar framtida entusiaster.',
    who: {
      primary: 'Orusts Segelsällskap',
      supporting: ['Orusts turistbyrå', 'Orusts folkhögskola', 'Ellös Båtsällskap'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla åldrar',
    season: 'Sommaren',
    location: 'Ellös och Mollösund',
    sustainability: { social: 5, ecological: 2, economic: 3 },
    associations: ['Orusts Segelsällskap', 'Svenska Seglarförbundet'],
    type: 'Tjänst',
  },
  {
    id: 27,
    themeId: 3,
    title: 'Innovation Lab — Framtidens båt',
    subtitle: 'Öppen verkstad för hållbar båtinnovation',
    story:
      'Du sitter i ett öppet lab vid Ellös, omgiven av designers, ingenjörer och hantverkare. Ni testar ett nytt bioplastharts som kan ersätta polyester. Utanför fönstret ses Hallberg-Rassys hallbyggnad. Det gamla och det nya möts. Framtidens båt byggs här.',
    what:
      'Ett öppet innovationslab på SIC med verkstadsyta, 3D-skrivare och testutrustning för hållbar båtinnovation. Öppet för startups, studenter och hantverkare som vill utveckla framtidens båt.',
    why:
      'Båtindustrin behöver en grön omställning. Orust med sin unika kombination av hantverkstradition och SIC:s innovationsmiljö är den perfekta platsen att leda denna utveckling.',
    who: {
      primary: 'SIC (Scandinavian Innovation Campus)',
      supporting: ['Hallberg-Rassy AB', 'RISE Research Institutes of Sweden', 'Chalmers tekniska högskola'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Innovatörer, ingenjörer, hantverkare',
    season: 'Året runt',
    location: 'SIC, Orust',
    sustainability: { social: 3, ecological: 5, economic: 5 },
    associations: ['SIC Orust', 'Svenska Båtbyggarförbundet'],
    type: 'Plats',
  },
  {
    id: 28,
    themeId: 3,
    title: 'Orusts båtbyggardag',
    subtitle: 'En dag för hela familjen med hantverksdemonstationer',
    story:
      'Det är en lördagsförmiddag i september och du har tagit med dig barnen till varvsområdet i Ellös. En hantverkare visar hur man hyvlar en planka. Din dotter provar att hugga en tapp. I nästa tält målar en konstnär ett gammalt fartyg. Det luktar trä och tjära.',
    what:
      'En årlig hantverks- och kulturdag i Ellös med öppna varv, demonstrationer av träbåtsbygge, verktygsutställning och familjeaktiviteter kopplade till båttraditionen.',
    why:
      'Hantverket syns sällan utanför varvsgatorna. En öppen dag gör det synligt, rekryterar framtida hantverkare och skapar ett kulturarrangemang som skiljer Orust från alla andra.',
    who: {
      primary: 'Orusts Hembygdsförbund',
      supporting: ['Hallberg-Rassy AB', 'Orusts turistbyrå', 'Orusts kulturskola'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Familjer, hantverksintresserade',
    season: 'Sommaren',
    location: 'Ellös varvsområde',
    sustainability: { social: 4, ecological: 2, economic: 3 },
    associations: ['Orusts Hembygdsförbund', 'Svenska Hantverksrådet'],
    type: 'Event',
  },
  {
    id: 29,
    themeId: 3,
    title: 'Båtbyggarcentrum Ellös',
    subtitle: 'Samlad hub för varv, utbildning och showroom',
    story:
      'Du kör in mot Ellös och ser det nya båtbyggarcentret — ett omvandlat industriområde med aktiva varv, elevverkstad, café och ett litet showroom för nybyggda träbåtar. Skyltarna leder turister och studenter till samma plats. Ellös är åter i centrum.',
    what:
      'Ellös varvsområde samordnas till ett båtbyggarcentrum med aktiv produktion, utbildningslokaler, besöksverkstad och showroom. En gemensam identitet och skyltning för hela området.',
    why:
      'Ellös har flera verksamheter relaterade till båtbyggeri men de kommunicerar inte. En samlad hub skapar ett starkare varumärke, lockar fler besökare och gör det enklare att rekrytera.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Hallberg-Rassy AB', 'SIC (Scandinavian Innovation Campus)', 'Orusts folkhögskola'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Turister, studenter, yrkesverksamma',
    season: 'Året runt',
    location: 'Ellös',
    sustainability: { social: 4, ecological: 3, economic: 5 },
    associations: ['Företagarna Orust', 'SIC Orust'],
    type: 'Infrastruktur',
  },
  {
    id: 30,
    themeId: 3,
    title: 'Digitalt hantverksarkiv',
    subtitle: 'Film och dokumentation av levande båtbyggare',
    story:
      'Du sitter hemma och tittar på en film om Bertil, 78 år, som förklarar hur han böjer ekkravet i ångkammare. Hans händer är säkra och snabba. Han visar ett trick han lärde sig av sin far. Utan denna film hade knepet försvunnit med honom. Nu lever det för alltid.',
    what:
      'En dokumentationssatsning med film, ljud och bild av Orusts aktiva och pensionerade båtbyggare. Arkivet läggs öppet online och görs tillgängligt för utbildning och forskning.',
    why:
      'Levande mästare av traditionellt båtbyggeri är en utrotningshotad art. Att dokumentera deras kunskap nu är både kulturarvsbevarande och ett ovärderligt utbildningsmaterial.',
    who: {
      primary: 'Orusts folkhögskola',
      supporting: ['Orusts Hembygdsförbund', 'Bohusläns Museum', 'Orusts kulturskola'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla, hantverksintresserade',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 1, economic: 2 },
    associations: ['Orusts Hembygdsförbund', 'Bohusläns Museum'],
    type: 'Tjänst',
  },
];
