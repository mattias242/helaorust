import type { Proposal } from '../types';

export const tema09: Proposal[] = [
  {
    id: 81,
    themeId: 9,
    title: 'Direktbuss Orust–Göteborg',
    subtitle: 'Snabb pendlingsförbindelse utan byte',
    story:
      'Det är måndag morgon klockan sju. Du sitter i den nya expressbussen från Henån direkt mot Göteborg. Inga byten i Stenungsund. Du öppnar laptopen och jobbar. Tjugo minuter snabbare — trettio extra minuter hemma varje dag. Orust känns lite mindre långt borta.',
    what:
      'En direktbussförbindelse i rusningstid mellan Henån och Göteborg, utan byte. Riktar sig till dagpendlare och kompletterar befintlig trafik.',
    why:
      'Orusts pendlare tvingas idag ofta byta i Stenungsund eller ta bilen. En direktförbindelse till Göteborg i rusningstid minskar restiden och gör ön mer attraktiv att bo på.',
    who: {
      primary: 'Västra Götalandsregionen Kollektivtrafik',
      supporting: ['Orusts kommun', 'Stenungsunds kommun', 'Pendlarorganisationer'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Pendlare',
    season: 'Året runt',
    location: 'Henån–Göteborg',
    sustainability: { social: 5, ecological: 4, economic: 4 },
    associations: ['Orusts Hembygdsförbund', 'Pendlarnas riksorganisation'],
    type: 'Infrastruktur',
  },
  {
    id: 82,
    themeId: 9,
    title: 'Öfärja — intern öbåt',
    subtitle: 'Passagerarfärja längs Orusts kust',
    story:
      'Det är en sommardag och du stiger ombord på den lilla passagerarfärjan i Mollösund. Nästa stopp är Hälleviksstrand, sedan Stocken. Du sitter på däcket i solen och ser öns kust passera. Inga vägar, inget strandat — bara havet och ön.',
    what:
      'En säsongspassagerarfärja längs Orusts kust som kopplar ihop fiskelägena och sommarbyn. Daglig trafik juni–augusti med stopp i Mollösund, Hälleviksstrand, Stocken och Ellös.',
    why:
      'Orusts interna kommunikation är helt bilvägsberoende. En kustfärja kopplar ihop öns västra sida på ett hållbart och turistattraktivt sätt.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Västra Götalandsregionen', 'Lokala båtföretagare', 'Visit Bohuslän'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla, turister',
    season: 'Sommaren',
    location: 'Orusts västkust',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Orusts Segelsällskap', 'Visit Bohuslän'],
    type: 'Infrastruktur',
  },
  {
    id: 83,
    themeId: 9,
    title: 'Elcykelpoolsystem',
    subtitle: 'Delade elcyklar för öns invånare och besökare',
    story:
      'Du landar med bussen i Henån utan cykel. Du skannar QR-koden på det parkerade cykelstativet. En elcykel lossnar. Du ställer in sadeln, pluggar in mobilnavigatorn och cyklar mot Ellös. Femton minuter. Frisk luft. Du lämnar cykeln vid Ellös hamn och tar färjan hem.',
    what:
      'Ett nät av elcykelstationer på Orusts orter — Henån, Ellös, Varekil, Tegneby, Mollösund. Möjlighet att låna elcykel per dag eller timme via app.',
    why:
      'Elcyklar gör det möjligt att resa mellan öns orter utan bil, även för dem utan kondition eller yngre barn. Det minskar biltrafik och ökar livskvaliteten.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Västra Götalandsregionen', 'SIC (Scandinavian Innovation Campus)', 'Orusts turistbyrå'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Alla',
    season: 'Vår/sommar/höst',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 5, economic: 3 },
    associations: ['Cykelfrämjandet', 'Orusts Naturskyddsförening'],
    type: 'Tjänst',
  },
  {
    id: 84,
    themeId: 9,
    title: 'Bättre anslutning Orust–Stenungsund',
    subtitle: 'Tät kollektivtrafik till E6-stationen',
    story:
      'Du ska ta tåget till Göteborg. Tåget går från Stenungsund om 40 minuter. Med det nya bussupplägget finns det fyra avgångar per timme mot bron under rusningstid. Du hinner. Du behöver inte ha bil för att leva normalt på Orust.',
    what:
      'Utökad bussfrekvens på sträckan Henån–Stenungsund med avgångar var kvart under rusningstid och halvtimme övrig tid. Koppling till tågstationen i Stenungsund.',
    why:
      'Tåget till Göteborg är tillgängligt från Stenungsund men bussförbindelsen från Orust är otillräcklig. Bättre koppling gör kollektivtrafik till ett riktigt alternativ till bilen.',
    who: {
      primary: 'Västra Götalandsregionen Kollektivtrafik',
      supporting: ['Orusts kommun', 'Stenungsunds kommun', 'Orusts Hembygdsförbund'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Pendlare',
    season: 'Året runt',
    location: 'Henån–Stenungsund',
    sustainability: { social: 5, ecological: 4, economic: 3 },
    associations: ['Pendlarnas riksorganisation', 'Orusts Hembygdsförbund'],
    type: 'Infrastruktur',
  },
  {
    id: 85,
    themeId: 9,
    title: 'Parkeringshuslösning i Henån',
    subtitle: 'Mer yta för handel och grönska i centrum',
    story:
      'Du kör in till Henån en lördag och hittar direkt parkeringsplats i det nya parkeringshuset. Centrum är friare från bilar. Barn kan leka på torget. Caféer har satt ut bord på ytan som tidigare var asfalt. Henån andas.',
    what:
      'Ett parkeringshus eller markparkering i utkanten av Henåns centrum frigör centrala ytor för gång, cykel, grönska och handel. Kopplat till en plan för bilfriere centrum.',
    why:
      'Henåns centrum domineras av bilar. Att samla parkering på en effektiv plats frigör mark för ett mer levande och attraktivt stadsrum.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Lokala fastighetsägare', 'Företagarna Orust', 'Orust Sparbank'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Henån centrum',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Företagarna Orust', 'Orusts Hembygdsförbund'],
    type: 'Infrastruktur',
  },
  {
    id: 86,
    themeId: 9,
    title: 'Sommarfärja Orust–Lysekil',
    subtitle: 'Ny sjöförbindelse norrut',
    story:
      'Det är en augustidag och du sitter på en passagerarfärja från Ellös mot Lysekil. Resan tar fyrtio minuter och havet är lugnt. Du ska på hummerfest och det är enklaste vägen. Orust är plötsligt kopplat norrut. Det känns helt rätt.',
    what:
      'En säsongspassagerarfärja mellan Ellös eller Mollösund och Lysekil under sommarmånaderna. Ger Orust en sjöburen koppling norrut och lockar turister från både håll.',
    why:
      'Orusts norra koppling saknas helt på havet. En färja till Lysekil öppnar en ny turistkorridor och binder ihop hela Bohusläns kustnäring.',
    who: {
      primary: 'Lokalt färjerederi',
      supporting: ['Orusts turistbyrå', 'Visit Bohuslän', 'Lysekils turistbyrå'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Turister, alla',
    season: 'Sommaren',
    location: 'Ellös–Lysekil',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Visit Bohuslän', 'Orusts Segelsällskap'],
    type: 'Infrastruktur',
  },
  {
    id: 87,
    themeId: 9,
    title: 'Laddinfrastruktur för elfärjor',
    subtitle: 'Förbered Orusts hamnar för elfärjor',
    story:
      'Du kliver ombord på den nya elfärjan från Henån mot Stenungsund. Ingen avgasstank. Inget motorljud. Bara vindens sus och havet. Resan tar trettio minuter. Du bestämmer dig för att aldrig mer ta bilen till E6 om du inte måste.',
    what:
      'Installation av snabbladdstationer för elfärjor i Orusts hamnar: Henån, Ellös, Mollösund och Stocken. Förberedelse för ett framtida el-baserat kust- och öfärjenät.',
    why:
      'Elfärjor är framtidens kusttransport. Att bygga infrastrukturen nu gör Orust redo att ta dem in drift när tekniken mognar och håller hamnarna aktuella.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Energimyndigheten', 'Västra Götalandsregionen', 'SIC (Scandinavian Innovation Campus)'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla, framtida färjeresenärer',
    season: 'Året runt',
    location: 'Henån, Ellös, Mollösund, Stocken',
    sustainability: { social: 3, ecological: 5, economic: 4 },
    associations: ['SIC Orust', 'Orusts Naturskyddsförening'],
    type: 'Infrastruktur',
  },
  {
    id: 88,
    themeId: 9,
    title: 'Digital pendlarguide',
    subtitle: 'App som samlar alla resevägar från Orust',
    story:
      'Du ska till ett möte i Göteborg imorgon bitti. Du öppnar pendlarguiden och ser tre alternativ: buss kl 07:15 med byte i Stenungsund, expressbuss kl 07:40 direkt eller samåkning med en granne kl 07:00. Du väljer samåkning och kontaktar grannen via appen.',
    what:
      'En app som samlar alla kollektiva och halvkollektiva resevägar från Orust: buss, färja, samåkning och framtida elfärja. Realtidsinformation och bokning på ett ställe.',
    why:
      'Komplexiteten i Orusts kollektivtrafik gör att folk väljer bilen. En app som gör alternativen tydliga och enkel att boka kan förändra resvanor på sikt.',
    who: {
      primary: 'Västra Götalandsregionen',
      supporting: ['Orusts kommun', 'SIC (Scandinavian Innovation Campus)', 'Lokala IT-företag'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Pendlare',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Pendlarnas riksorganisation', 'SIC Orust'],
    type: 'Tjänst',
  },
  {
    id: 89,
    themeId: 9,
    title: 'Samåkningsnätverk på Orust',
    subtitle: 'Organiserat samåkande för öbor',
    story:
      'Du ska till Göteborg på fredag men din bil är på service. I samåkningsnätverket hittar du en granne som åker samma väg. Ni åker ihop och delar bensinpengar. Du sparar pengar och du pratar med någon du aldrig träffat förut. Det är en bra dag.',
    what:
      'En samåkningsapp och -anslagstavla specifik för Orust, kopplad till pendlartiderna. Inkluderar ett enkelt bilpoolkoncept för boende utan bil på landsbygden.',
    why:
      'Orust har låg kollektivtrafikdensitet utanför huvudstråken. Samåkning fyller glapp och minskar ensamtrafik på vägarna, vilket minskar utsläpp och skapar sociala kontakter.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['SIC (Scandinavian Innovation Campus)', 'Lokala föreningar', 'Orusts Naturskyddsförening'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Alla',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 4, economic: 3 },
    associations: ['Orusts Naturskyddsförening', 'Cykelfrämjandet'],
    type: 'Tjänst',
  },
  {
    id: 90,
    themeId: 9,
    title: 'Snabb fiberutbyggnad på landsbygden',
    subtitle: 'Bredband till alla hushåll på Orust',
    story:
      'Du har ärvt farmors gård i Lyse och vill flytta dit. Enda hindret är internetuppkopplingen — det är omöjligt att jobba på distans från landsbygden. Men nu drar kommunen fiber längs Lysevägen. Du skriver under ett kontrakt på gården och bokar flytten.',
    what:
      'En plan för att ansluta alla återstående hushåll på Orust till fiberbredband. Prioriterar de mest avlägsna gårdarna och byarna som idag saknar fullgod uppkoppling.',
    why:
      'Dåligt internet är ett av de starkaste hindren för att bo och jobba på Orusts landsbygd. Fiber till alla hushåll är en förutsättning för ett levande ösamhälle i hela kommunen.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Trafikverket bredbandsfinansiering', 'Internetstiftelsen', 'SIC (Scandinavian Innovation Campus)'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Alla landsbygdsbor',
    season: 'Året runt',
    location: 'Hela Orusts landsbygd',
    sustainability: { social: 5, ecological: 2, economic: 5 },
    associations: ['SIC Orust', 'Orusts Hembygdsförbund'],
    type: 'Infrastruktur',
  },
];
