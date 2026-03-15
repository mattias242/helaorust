import type { Proposal } from '../types';

export const tema04: Proposal[] = [
  {
    id: 31,
    themeId: 4,
    title: 'Ung entrepreneur-program',
    subtitle: 'Stöd för unga att starta eget på Orust',
    story:
      'Du är tjugo år och har idén om en kajakuthyrning längs Orusts kust. Tidigare visste du inte hur du skulle komma igång. Nu har du en mentor, ett startbidrag och en plats i SIC:s coworking. Om ett år är du din egen chef — och du bor kvar på ön.',
    what:
      'Ett program för unga 18–30 år som vill starta eget på Orust: mentorskap, ekonomiskt startbidrag, affärsutvecklingstöd och tillgång till SIC:s resurser och nätverk.',
    why:
      'Unga lämnar Orust för att möjligheterna upplevs finnas på fastlandet. Med rätt stöd kan fler starta och driva livskraftiga företag på ön och stanna kvar.',
    who: {
      primary: 'SIC (Scandinavian Innovation Campus)',
      supporting: ['Orusts kommun', 'Orust Sparbank', 'Almi Västra Götaland'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Unga 18–30 år',
    season: 'Året runt',
    location: 'SIC, Orust',
    sustainability: { social: 5, ecological: 2, economic: 5 },
    associations: ['SIC Orust', 'Företagarna Orust'],
    type: 'Tjänst',
  },
  {
    id: 32,
    themeId: 4,
    title: 'Ungdomens hus i Henån',
    subtitle: 'Mötesplats och kreativt hub för unga',
    story:
      'Det är en fredagskväll och du cyklar till Ungdomens hus i Henån. I det ena rummet håller ett band repetition, i ett annat sitter en grupp och filmar sin YouTube-kanal. I köket görs pizza gemensamt. Det är hit du vill komma — inte bort från Orust.',
    what:
      'En central lokal i Henån rustas upp som ungdomens hus med repetitionsrum, filmstudio, spelrum, caféhörna och mötesrum. Drivet av och för unga med kommunalt stöd.',
    why:
      'Unga på Orust saknar en neutral plats att samlas, skapa och umgås. Utan en sådan mötesplats hamnar fritiden på sociala medier eller i bilen mot fastlandet.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['KFUM Orust', 'Lokala ungdomsföreningar', 'Orusts kulturskola'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Unga 13–25 år',
    season: 'Året runt',
    location: 'Henån centrum',
    sustainability: { social: 5, ecological: 1, economic: 2 },
    associations: ['KFUM Orust', 'Orusts kulturskola'],
    type: 'Plats',
  },
  {
    id: 33,
    themeId: 4,
    title: 'Distansarbete — flytta till Orust',
    subtitle: 'Kampanj för unga distansarbetare att bosätta sig på ön',
    story:
      'Du jobbar på distans för ett Göteborgföretag. Du är trött på dyr hyra och stadsliv. Orusts kommuns kampanj når dig på Instagram och du inser att du faktiskt kan bo på en vacker ö och ändå ha kvar jobbet. Sex månader senare sitter du på en klippa med datorn.',
    what:
      'En riktad kampanj mot unga distansarbetare med information om bostäder, pendlingsmöjligheter, coworking och Orusts livskvalitet. Inkluderar ett "prova att bo"-program med tillfälliga boenden.',
    why:
      'Orust kan locka unga välutbildade utan att de behöver byta jobb — men de behöver veta att det är möjligt. En aktiv kampanj kan vända trenden av utflyttning.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['SIC (Scandinavian Innovation Campus)', 'Lokala fastighetsägare', 'Visit Bohuslän'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Unga vuxna 25–40 år',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 4, ecological: 3, economic: 4 },
    associations: ['Företagarna Orust', 'SIC Orust'],
    type: 'Tjänst',
  },
  {
    id: 34,
    themeId: 4,
    title: 'Praktiknät — jobb på Orust',
    subtitle: 'Sammankoppla ungdomar med lokala företag',
    story:
      'Du är sexton år och söker sommarjobb. Orusts praktiknät matchar dig med Hallberg-Rassy, som erbjuder en sommarplats i produktionen. Du har ingen erfarenhet men får prova allt. Det slutar med att de vill ha tillbaka dig när du är klar med gymnasiet.',
    what:
      'En digital plattform och ett koordineringsprogram som kopplar unga 15–20 år till praktik och sommarjobb hos Orusts företag — från varven till lantbruk och turistnäringen.',
    why:
      'Unga orusungdomar söker sig till fastlandet för sommarjobb trots att det finns arbetsgivare på ön. Bättre matchning håller ungdomar och pengar lokalt och bygger framtida lojalitet.',
    who: {
      primary: 'Orusts gymnasium och grundskola',
      supporting: ['Orusts kommunstyrelse', 'Hallberg-Rassy AB', 'Lokala arbetsgivare'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Ungdomar 15–20 år',
    season: 'Sommaren',
    location: 'Hela Orust',
    sustainability: { social: 5, ecological: 1, economic: 4 },
    associations: ['Företagarna Orust', 'Orusts Hembygdsförbund'],
    type: 'Tjänst',
  },
  {
    id: 35,
    themeId: 4,
    title: 'Bostadsprojekt för unga',
    subtitle: 'Prisvärda hyresrätter för unga vuxna',
    story:
      'Du är tjugotre år och vill stanna på Orust men kan inte hitta en bostad du har råd med. Det nya bygget i Henån erbjuder hyresrätter med rimliga hyror för under 30. Du skriver på kontraktet och ringer dina föräldrar. Du stannar kvar.',
    what:
      'Kommunen initierar ett bostadsprojekt med 30–50 prisvärda hyresrätter primärt för unga vuxna under 30 år i Henån. Byggd i samverkan med ett lokalt bostadsbolag.',
    why:
      'Bostadsbristen är det enskilt största hindret för unga att stanna på Orust. Utan bostäder tappar ön sin unga generation och ålderstrappan förvärras.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Lokalt bostadsbolag', 'Orust Sparbank', 'Västra Götalandsregionen'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Unga vuxna under 30 år',
    season: 'Året runt',
    location: 'Henån',
    sustainability: { social: 5, ecological: 3, economic: 4 },
    associations: ['Hyresgästföreningen', 'Orust Sparbank'],
    type: 'Infrastruktur',
  },
  {
    id: 36,
    themeId: 4,
    title: 'Talangprogram — Orusts unga stjärnor',
    subtitle: 'Synliggör och premiera unga öbors talanger',
    story:
      'Du är sjutton år och gör musik i sovrummet. Orusts talangprogram matchar dig med en professionell producent för en session i studion. Ditt spår läggs ut på Spotify och du spelar på Havets dag i Henån. Folk hör dig. Du bestämmer dig för att bli kvar.',
    what:
      'Ett kommunalt talangprogram som identifierar och stödjer unga orustalanger inom musik, konst, sport, teknik och entreprenörskap. Mentorer, resurser och scener erbjuds.',
    why:
      'Unga talanger på Orust syns sällan och söker sig ofta bort. Att uppmärksamma och investera i dem lokalt skapar en känsla av att ön värdesätter dem.',
    who: {
      primary: 'Orusts kulturskola',
      supporting: ['Orusts folkhögskola', 'Orusts kommun', 'Lokala företagssponsor'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Unga 13–25 år',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 5, ecological: 1, economic: 3 },
    associations: ['Orusts kulturskola', 'Studiefrämjandet Orust'],
    type: 'Tjänst',
  },
  {
    id: 37,
    themeId: 4,
    title: 'Folkhögskolekurs — havet och hantverket',
    subtitle: 'Unikt program som kombinerar marint och hantverk',
    story:
      'Du är tjugoett och söker en kurs som ger dig något konkret. Orusts folkhögskolas nya program kombinerar maritim biologi, träbåtsbygge och hållbart fiske. Nio månader senare har du en kompetens som ingen annanstans ger. Och du bor kvar på Orust.',
    what:
      'Orusts folkhögskola startar ett unikt program som kombinerar marinbiologi, träbåtshantverk och hållbar fiskenäring. Ettårskurs med praktik hos lokala aktörer.',
    why:
      'Orusts folkhögskola är en viktig resurs men saknar ett program som speglar öns unika styrkor. Ett sådant program lockar unga från hela landet och håller dem kvar.',
    who: {
      primary: 'Orusts folkhögskola',
      supporting: ['Hallberg-Rassy AB', 'Orusts Hembygdsförbund', 'Orusts fiskare'],
    },
    cost: 'Medel',
    timeline: 'Medel',
    targetGroup: 'Unga 18–30 år',
    season: 'Höst/vinter/vår',
    location: 'Orusts folkhögskola',
    sustainability: { social: 5, ecological: 4, economic: 4 },
    associations: ['Orusts folkhögskola', 'Svenska Båtbyggarförbundet'],
    type: 'Tjänst',
  },
  {
    id: 38,
    themeId: 4,
    title: 'Cykelinfrastruktur för unga',
    subtitle: 'Säkra cykelvägar mellan öns orter',
    story:
      'Du är fjorton år och bor i Varekil. Din kompis bor i Henån. Det är tre kilometer men vägen känns farlig. Med de nya cykelbanorna cyklar du dit på tjugo minuter. Föräldrarna är lugna. Du är fri. Orust är plötsligt mycket större.',
    what:
      'Utbyggnad av sammanhängande cykelbanor mellan Henån, Ellös, Varekil och Tegneby. Prioritera trygga lösningar för barn och ungdomar.',
    why:
      'Unga utan körkort är beroende av föräldrar eller buss för att röra sig på Orust. Cykelbanor ger frihet, rörelse och möjlighet att delta i ölivet utan bil.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Trafikverket', 'Västra Götalandsregionen', 'Cykelfrämjandet'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Barn och unga',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 5, ecological: 4, economic: 3 },
    associations: ['Cykelfrämjandet', 'Orusts Naturskyddsförening'],
    type: 'Infrastruktur',
  },
  {
    id: 39,
    themeId: 4,
    title: 'Alumni-nätverk — Orusten som kom tillbaka',
    subtitle: 'Nätverka med framgångsrika öbor som återvänt',
    story:
      'Du studerar i Göteborg och funderar på om du ska flytta tillbaka till Orust. Sedan kommer nätverksträffen med alumner — unga orusungdomar som provat storstaden och valt att komma tillbaka. De berättar om sina jobb och sina liv. Du bestämmer dig för att försöka.',
    what:
      'Ett alumninätverk för unga orusungdomar som lämnat och återvänt, med nätverksträffar, mentorskap och digital community. Visar konkreta exempel på att det går att skapa ett bra liv på Orust.',
    why:
      'Unga ser inte hur ett vuxenliv på Orust kan se ut. Konkreta rollemodeller som återvänt är det starkaste argumentet för att stanna eller komma tillbaka.',
    who: {
      primary: 'Orusts kommun',
      supporting: ['Orusts folkhögskola', 'SIC (Scandinavian Innovation Campus)', 'Företagarna Orust'],
    },
    cost: 'Liten',
    timeline: 'Quick win',
    targetGroup: 'Unga 18–35 år',
    season: 'Året runt',
    location: 'Hela Orust',
    sustainability: { social: 5, ecological: 1, economic: 4 },
    associations: ['Orusts folkhögskola', 'SIC Orust'],
    type: 'Tjänst',
  },
  {
    id: 40,
    themeId: 4,
    title: 'Sportakademi på Orust',
    subtitle: 'Kompetenscenter för unga idrottare',
    story:
      'Du är sexton och spelar fotboll på elitnivå. Hittills har det inneburit dagliga pendlingar till Stenungsund. Med sportakademin på Orust kan du träna på toppnivå hemma på ön. Du slipper byta skola och dina föräldrar slipper köra.',
    what:
      'En sportakademi för Orusts ungdomar med fokus på segling, simning och lagidrott. Inkluderar träningslokaler, träningstider och coachning av professionella tränare.',
    why:
      'Unga idrottare på Orust tvingas pendla till fastlandet för träning på hög nivå. En sportakademi håller dem på ön och stärker öns idrottsliv generellt.',
    who: {
      primary: 'Orusts IF-förbund',
      supporting: ['Orusts kommun', 'Orusts Segelsällskap', 'RF SISU Västra Götaland'],
    },
    cost: 'Stor',
    timeline: 'Långsiktig',
    targetGroup: 'Unga idrottare 12–20 år',
    season: 'Året runt',
    location: 'Henån',
    sustainability: { social: 5, ecological: 1, economic: 3 },
    associations: ['Orusts IF', 'Orusts Segelsällskap'],
    type: 'Plats',
  },
];
