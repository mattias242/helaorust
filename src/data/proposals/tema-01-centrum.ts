import type { Proposal } from '../types';

export const tema01: Proposal[] = [
  {
    id: 1,
    themeId: 1,
    title: 'Levande Henånstorg',
    subtitle: 'Marknadshelger med lokala producenter',
    story:
      'Det är en lördagsmorgon i juni. Du parkerar bilen och möts av doften av nyrökta räkor och nybakat surdegsbröd. Stånd med honungsodlingens skördar, keramik och grönsaker från Orusts gårdar kantar torget i Henån. Du stannar vid en fiskhandlare från Hälleviksstrand och köper färsk lax.',
    what:
      'Henånstorg förvandlas till en levande marknadsplats varannan lördag med lokala producenter, hantverkare och matförsäljare. Marknaden kombineras med barnaktiviteter och livemusik.',
    why:
      'Henån är Orusts administrativa centrum men saknar en stark naturlig mötespunkt. Marknadshelger ger invånare och sommarbesökare anledning att söka sig till Henån och handla lokalt.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Orust Sparbank', 'Lokala producenter och bönder', 'Studieförbundet Vuxenskolan'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar/höst',
    location: 'Henån centrum',
    sustainability: { social: 5, ecological: 3, economic: 4 },
    associations: ['Orusts Hembygdsförbund', 'LRF Västra Götaland'],
    type: 'Marknad',
  },
  {
    id: 2,
    themeId: 1,
    title: 'Hamnbadet — hela säsongen',
    subtitle: 'Henåns hamnbad som social kärna',
    story:
      'Det är en varm julitorsdag vid Henåns hamnbad. Barn hoppar från bryggan, en morfar fiskar från stenkanten och du beställer glass från en vagn. Lukten av solkräm och salt vatten. Det är hit folk samlas efter jobbet.',
    what:
      'Henåns hamnbad rustas upp med nya omklädningsrum, flytbryggor, solstolar och en kiosk med glass och dryck. Platsen marknadsförs som en levande social hub hela sommaren.',
    why:
      'Hamnbadet i Henån är redan populärt men underutnyttjat. Med enkla uppgraderingar blir det en naturlig mötespunkt som håller centrum levande under sommarhalvåret.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Henåns IF', 'Lokala företagare', 'Orusts turistbyrå'],
    },
    cost: 'Medel',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Henåns hamnbad',
    sustainability: { social: 5, ecological: 2, economic: 3 },
    associations: ['Henåns IF', 'Orusts Naturskyddsförening'],
    type: 'Plats',
  },
  {
    id: 3,
    themeId: 1,
    title: 'Kulturkvällar i Henån',
    subtitle: 'Öppna kvällar för alla en gång i månaden',
    story:
      'Det är en torsdagskväll i oktober. Du kliver in i lokalen och möts av en fotoutställning om Orusts fiskebyar på 1960-talet. I hörnet spelar en lokal musiker. Du tar en kopp kaffe och sätter dig bredvid grannen från Ellös som du aldrig pratat med förut.',
    what:
      'En gång i månaden ordnas en öppen kulturkväll i Henån med konst, musik, föredrag eller film. Gratis inträde, enkel fika ingår. Föreningar och privatpersoner kan ansöka om att arrangera.',
    why:
      'Henån saknar en naturlig mötesplats för kultur på vardagstid. Öppna kulturkvällar sänker tröskeln och skapar ett kitt mellan öns olika byar och befolkningsgrupper.',
    who: {
      primary: 'Orusts kulturskola',
      supporting: ['Orusts bibliotek', 'Orusts folkhögskola', 'Lokala konstnärer'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Höst/vinter',
    location: 'Henån centrum',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['Orusts Konstförening', 'Studieförbundet Vuxenskolan'],
    type: 'Event',
  },
  {
    id: 4,
    themeId: 1,
    title: 'Orusts historia på promenad',
    subtitle: 'Guidade vandringar med lokal historia i Henån',
    story:
      'Det är en söndagseftermiddag i september. Du följer med en pensionerad lärare längs Henåns gator. Hon stannar vid det gamla handelshuset och berättar om färjeförbindelserna före bron. Du ser gator du kört tusen gånger med helt nya ögon.',
    what:
      'Guidade vandringar i Henån som berättar om samhällets historia, hamnens roll och Orusts utveckling. Vandringarna hålls regelbundet och kan bokas av grupper och turistsällskap.',
    why:
      'Lokal historia stärker identitet och stolthet. Vandringarna ökar känslan av hemhörighet för nya invånare och väcker nyfikenhet hos turister.',
    who: {
      primary: 'Orusts Hembygdsförbund',
      supporting: ['Orusts kommun', 'Orusts bibliotek', 'Visit Bohuslän'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar/höst',
    location: 'Henån centrum',
    sustainability: { social: 4, ecological: 1, economic: 2 },
    associations: ['Orusts Hembygdsförbund', 'Visit Bohuslän'],
    type: 'Event',
  },
  {
    id: 5,
    themeId: 1,
    title: 'Barnens lördag i Henån',
    subtitle: 'Gratis aktiviteter i centrum varje lördag',
    story:
      'Det är lördagsmorgon och din sexåring drar dig mot torget i Henån. Idag är det ansiktsmålning och trollerishow. Förra veckan var det keramikworkshop. Du möter familjer från hela ön och barnen leker vidare medan ni fikar i solen.',
    what:
      'Varje lördag under juni–augusti erbjuds gratis barnaktiviteter i Henåns centrum: pyssel, teater, cirkus och musik. Föreningar och kulturskolan turas om att arrangera.',
    why:
      'Barnfamiljer behöver en anledning att söka sig till Henån. Barnens lördag gör centrum till en destination för hela familjen och skapar sammanhang mellan öns invånare.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Orusts kulturskola', 'Lokala föreningar', 'Orust Sparbank'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Familjer',
    season: 'Sommar',
    location: 'Henån centrum',
    sustainability: { social: 5, ecological: 1, economic: 3 },
    associations: ['Orusts kulturskola', 'Studiefrämjandet Orust'],
    type: 'Event',
  },
  {
    id: 6,
    themeId: 1,
    title: 'Gatumusik vid hamnen',
    subtitle: 'Fast plats för spontan musik i Henån',
    story:
      'Det är fredag eftermiddag och du hör dragspelsljud nere vid Henåns hamn. En äldre man spelar schottis. Några stanna och lyssnar, ett par barn börjar dansa. Imorgon är det en ung gitarrist. Hamnen lever.',
    what:
      'En utpekad gatumusikplats med tak och eluttag etableras vid Henåns hamn. Enkelt bokningssystem gör det möjligt för vem som helst att boka en timme.',
    why:
      'Musik ger liv åt offentliga platser. En utpekad plats signalerar att spontan kultur välkomnas och ger lokala musiker synlighet.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Orusts kulturskola', 'Lokala musiker', 'Orusts turistbyrå'],
    },
    cost: 'Liten',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Sommar',
    location: 'Henåns hamn',
    sustainability: { social: 4, ecological: 1, economic: 2 },
    associations: ['Orusts kulturskola', 'Orusts Musiksällskap'],
    type: 'Plats',
  },
  {
    id: 7,
    themeId: 1,
    title: 'Coworking på Orust',
    subtitle: 'Delat kontor för distansarbetare och småföretagare',
    story:
      'Det är tisdag morgon. Istället för att pendla till Göteborg cyklar du till coworking-lokalen vid Henåns centrum. Du sätter dig vid ett skrivbord med havsutsikt, öppnar datorn och börjar jobba. Vid lunch äter du med grannen som driver webbbyrå.',
    what:
      'En coworking-yta öppnas i centralt läge i Henån med flexibla arbetsplatser, mötesrum och kafé. Riktar sig till distansarbetare, frilansare och småföretagare på Orust.',
    why:
      'Många orusbor pendlar dagligen trots att de jobbar på distans. Coworking ger en professionell arbetsplats på ön och minskar pendling till fastlandet.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['SIC (Scandinavian Innovation Campus)', 'Lokala fastighetsägare', 'Orust Sparbank'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Vuxna yrkesverksamma',
    season: 'Året runt',
    location: 'Henån centrum',
    sustainability: { social: 4, ecological: 4, economic: 4 },
    associations: ['Företagarna Orust', 'SIC Orust'],
    type: 'Plats',
  },
  {
    id: 8,
    themeId: 1,
    title: 'Henåns ljusfestival',
    subtitle: 'Belysningsevent som gör centrum lockande kvällstid',
    story:
      'Det är en novemberkväll och Henån lyser i hangande lampor och ljusinstallationer längs Byavägen. Projekteringar dansar på husväggarna. Du promenerar med familjen och möter grannar du knappt sett sedan sommaren. Mörkret har blivit festligt.',
    what:
      'En årlig ljusfestival i november med ljusinstallationer, projekteringar och lyktvandringar i Henåns centrum. Butiker och restauranger har utökade öppettider under festivalen.',
    why:
      'Höst och vinter i Henån kan kännas tomt. En ljusfestival skapar en anledning att besöka centrum, stärker handeln och lyfter stämningen under årets mörkaste period.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Lokala företagare i Henån', 'Orusts Konstförening', 'Orusts kulturskola'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Vinter',
    location: 'Henån centrum',
    sustainability: { social: 5, ecological: 2, economic: 4 },
    associations: ['Orusts Konstförening', 'Företagarna Orust'],
    type: 'Event',
  },
  {
    id: 9,
    themeId: 1,
    title: 'Torghandel i Henån — hela säsongen',
    subtitle: 'Permanent torghandel varje vecka',
    story:
      'Det är en onsdag i mars. Du svänger förbi torget i Henån på väg hem från jobbet. En bonde från Varekil säljer rotfrukter och ägg, en fiskare erbjuder rökt makrill. Handlaren känner igen dig och frågar om familjen. Torget lever.',
    what:
      'Torghandel i Henån varje onsdag och lördag från maj till oktober, med plats för minst åtta försäljare. Väderskydd och eluttag tillhandahålls. Kommunen erbjuder subventionerade ståndplatser.',
    why:
      'Regelbunden torghandel skapar liv och rörelse och stärker direktkontakten mellan öns producenter och konsumenter. Det är kärnan i ett levande centrum.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Lokala bönder och fiskare', 'LRF Västra Götaland', 'Företagarna Orust'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Sommar/höst',
    location: 'Henån centrum',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['LRF Västra Götaland', 'Orusts Hembygdsförbund'],
    type: 'Marknad',
  },
  {
    id: 10,
    themeId: 1,
    title: 'Orust-appen',
    subtitle: 'Digital guide med evenemang och lokalt utbud',
    story:
      'Du öppnar appen och ser att det är hummerfest i Mollösund i helgen, att bagaren i Henån har nybakat surdegsbröd på lördag och att segelsällskapet söker volontärer. Allt samlat — du vet alltid vad som händer på ön.',
    what:
      'En app och webbplats som samlar alla evenemang, erbjudanden och nyheter från hela Orust. Föreningar, företag och kommunen kan enkelt publicera sina egna aktiviteter.',
    why:
      'Information om öns utbud är utspridd på Facebook-grupper och lokala anslagstavlor. En gemensam plattform gör det lättare att delta i ölivet och stärker det lokala engagemanget.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['SIC (Scandinavian Innovation Campus)', 'Lokala IT-företag', 'Visit Bohuslän'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 1, economic: 4 },
    associations: ['Företagarna Orust', 'SIC Orust'],
    type: 'Tjänst',
  },
];
