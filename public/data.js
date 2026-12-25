// Alle personen, organisaties en berichten hieronder zijn fictief.
const DAYS = ['ma','di','wo','do','vr','za','zo'];
const DAYF = ['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag','zondag'];
const PARTS = ['ochtend','middag','avond','nacht'];
const TASKS = {
  adl:'Wassen en aankleden', eten:'Koken en eten', huis:'Huishouden', begel:'Gezelschap en begeleiding',
  vervoer:'Vervoer en op pad', medic:'Medicatie', verpl:'Verpleegkundige zorg', kind:'Kinderen en gezin'
};
const SHORT = { adl:'persoonlijke verzorging', eten:'koken', huis:'huishouden', begel:'begeleiding', vervoer:'vervoer', medic:'medicatie', verpl:'verpleging', kind:'gezinshulp' };
// Negen veelgevraagde diploma's, certificaten en registraties. Al het andere gaat via 'Anders'.
const CERTS = { h2:'Helpende (niveau 2)', hp:'Helpende Plus', vig:'Verzorgende IG', vpk:'Verpleegkundige (mbo of hbo)', big:'BIG-registratie', pb:'Persoonlijk begeleider (niveau 4)', gvp:'GVP (dementiezorg)', med:'Medicatie toedienen', vbh:'Voorbehouden handelingen' };
const LANGS = ['Engels','Turks','Arabisch','Berbers','Pools','Spaans','Papiaments','Gebarentaal'];
const CITY = { Almere:[52.37,5.22], Amersfoort:[52.16,5.39], Amsterdam:[52.37,4.9], Arnhem:[51.98,5.91], Breda:[51.59,4.78], 'Den Bosch':[51.69,5.3], 'Den Haag':[52.08,4.3], Eindhoven:[51.44,5.48], Groningen:[53.22,6.57], Haarlem:[52.38,4.64], Hilversum:[52.22,5.18], Houten:[52.03,5.17], Leiden:[52.16,4.49], Nieuwegein:[52.03,5.08], Nijmegen:[51.84,5.86], Rotterdam:[51.92,4.48], Tilburg:[51.56,5.09], Utrecht:[52.09,5.12], Zeist:[52.09,5.23], Zwolle:[52.52,6.09] };

// 'ma-vr:ochtend' in het kort: '0-4:0 2:12' = ma t/m vr ochtend, woensdag ook middag en avond
const avail = s => { const D = new Set, P = new Set; for (const b of s.split(' ')) { const [d, p] = b.split(':'), [a, z] = d.split('-').map(Number); for (let i = a; i <= (z ?? a); i++) D.add(i); for (const q of p) P.add(+q); } return { days:[...D].sort(), parts:[...P].sort(), week:s.split(' ').flatMap(b => { const [d, p] = b.split(':'), [a, z] = d.split('-').map(Number); return Array.from({ length:(z ?? a) - a + 1 }, (_, i) => [...p].map(q => a + i + '-' + q)).flat(); }).sort() }; };
const wrk = (id, name, city, off, role, tasks, wk, rate, langs, car, yrs, look, bio, checks, fresh) =>
  ({ id, name, city, off, role, tasks: tasks.split(' '), ...avail(wk), rate, langs, car, yrs, look, bio, checks, fresh });
// checks: dagen geleden gecontroleerd [identiteit, VOG, BIG/diploma, referentie]; 0 = nog niet
const WORKERS = [
  wrk('samira','Samira','Utrecht',[.01,.012],'Verzorgende IG','adl eten medic vervoer begel','0-4:01 5:0',42,['Arabisch','Engels'],1,9,{s:2,h:0,st:'doek',c:1},'Ik begin graag vroeg en neem de tijd voor een rustig ontbijt. Ervaring met dementie en Parkinson.',[21,40,33,18],2),
  wrk('daan','Daan','Utrecht',[-.015,.02],'Huishoudelijke hulp','huis eten begel','0-2:12 4:01',40,['Engels'],0,4,{s:0,h:2,st:'kort',c:3,b:1},'Schoon huis, verse soep op het vuur. Ik houd van vaste routines en een praatje.',[30,62,0,44],4),
  wrk('ilse','Ilse','Zeist',[0,0],'Wijkverpleegkundige','verpl medic adl','0-4:0 0-3:2',58,['Engels'],1,16,{s:0,h:4,st:'bob',c:2,g:1},'Wondzorg, injecties en afstemming met de huisarts. Duidelijk over wat kan en wat niet.',[12,25,25,60],1),
  wrk('me','Noor','Utrecht',[.02,-.02],'Begeleider en verzorgende','adl begel vervoer eten','0:0 1:01 2:0 3:01 4:0',41,['Turks','Engels'],1,6,{s:1,h:1,st:'knot',c:4},'Ik ga graag mee op pad, naar de dokter of gewoon naar het park.',[14,35,50,20],0),
  wrk('kofi','Kofi','Nieuwegein',[0,0],'Verzorgende','adl medic huis eten','2-6:02',40,['Engels'],1,7,{s:4,h:0,st:'kort',c:0},'Rustig en geduldig, ook als de ochtend stroef gaat. Werkt vaak in het weekend.',[44,51,70,30],3),
  wrk('lotte','Lotte','Houten',[0,0],'Oppas en gezinshulp','kind eten huis','0-4:12 5:12',40,['Gebarentaal'],1,5,{s:0,h:3,st:'lang',c:5},'Pedagogisch medewerker, vaak bij gezinnen met een kind dat extra zorg vraagt.',[9,28,28,15],2),
  wrk('ravi','Ravi','Amersfoort',[0,0],'Persoonlijk begeleider','begel vervoer kind','0-3:12 5:1',45,['Engels'],1,11,{s:3,h:0,st:'kort',c:1,g:1},'Begeleidt jongeren en volwassenen met autisme. Structuur, humor en duidelijke afspraken.',[19,33,41,22],5),
  wrk('marit','Marit','Utrecht',[.03,.03],'Nachtzorg','adl medic begel','0-3:3 6:3',44,['Engels'],0,13,{s:0,h:4,st:'krul',c:0},'Waakt in de nacht zodat de familie kan slapen.',[27,48,48,0],3),
  wrk('youssef','Youssef','Amsterdam',[0,0],'Verzorgende IG','adl medic eten begel','0-4:0 0-4:2',43,['Arabisch','Berbers'],0,8,{s:2,h:0,st:'kort',c:4,b:1},'Vaste gezichten zijn belangrijk. Ik kom liever vaak kort dan zelden lang.',[16,37,52,29],2),
  wrk('femke','Femke','Haarlem',[0,0],'Wijkverpleegkundige','verpl medic adl','0-4:01',60,['Engels'],1,19,{s:0,h:2,st:'bob',c:1},'Complexe zorg thuis, van infuus tot palliatieve zorg.',[8,20,20,33],1),
  wrk('anja','Anja','Amsterdam',[.02,.03],'Huishoudelijke hulp','huis eten vervoer','0-3:01',40,['Pools'],1,12,{s:0,h:3,st:'knot',c:3},'Huishouden, boodschappen en een lift naar de markt.',[31,59,0,40],6),
  wrk('curtis','Curtis','Rotterdam',[0,0],'Persoonlijk begeleider','begel vervoer adl','0-4:01 5:0',44,['Papiaments','Engels'],1,10,{s:4,h:0,st:'kaal',c:2,b:1},'Oud-sportleraar. Bewegen lukt bijna altijd, op ieders eigen tempo.',[23,45,45,17],2),
  wrk('elif','Elif','Rotterdam',[.02,.02],'Verzorgende IG','adl medic eten','0-4:0 5-6:02',42,['Turks'],0,6,{s:1,h:1,st:'lang',c:5},'Werkt graag met ouderen die liever Turks spreken.',[11,30,38,26],1),
  wrk('bram','Bram','Den Haag',[0,0],'Verpleegkundige','verpl medic','1-5:12',59,['Engels'],1,14,{s:0,h:2,st:'kort',c:0,g:1},'Specialist in diabetes- en wondzorg.',[20,42,42,55],4),
  wrk('joost','Joost','Eindhoven',[0,0],'Begeleider ouderen','begel vervoer eten huis','0-4:1 5:01',40,[],1,3,{s:0,h:4,st:'kort',c:3},'Voormalig buschauffeur. Rijdt, kookt en luistert.',[17,39,0,21],2),
  wrk('sanne','Sanne','Groningen',[0,0],'Verzorgende','adl eten huis begel','0-4:01',40,['Engels'],1,8,{s:0,h:3,st:'krul',c:4},'Nuchter en zorgzaam, ook in de dorpen rond de stad.',[13,36,44,31],3)
];
const CHECKS = ['Identiteit','Verklaring Omtrent het Gedrag','Diploma\u2019s en certificaten','Referentie gebeld'];
// certificaten, 'anders' en toestemming om door organisaties gevonden te worden
const EXTRA = { samira:['vig med gvp','',1], daan:['h2','',1], ilse:['vpk big vbh med','',1], me:['pb hp','',0], kofi:['vig med','',1], lotte:['','Pedagogisch medewerker',1], ravi:['pb','SKJ-registratie',1], marit:['vig gvp','',0], youssef:['vig med vbh','',1], femke:['vpk big vbh','Palliatieve zorg',1], anja:['','',0], curtis:['pb','BHV',1], elif:['vig med','',1], bram:['vpk big vbh med','Diabetesverpleegkundige',1], joost:['hp','',1], sanne:['hp med','',0] };
for (const w of WORKERS) { const [c, o, f] = EXTRA[w.id]; w.certs = c.split(' ').filter(Boolean); w.other = o; w.open = f; w.prem = +'samira ilse ravi marit youssef femke curtis elif bram'.split(' ').includes(w.id); }

// aanbevelingen: sterren, tekst, van wie (leeg is anoniem), dagen geleden
const RECS = {
  samira:[[5,'Mijn moeder kijkt elke ochtend naar haar uit. Altijd op tijd en heel geduldig.','Karin',70],[5,'Rustig, vriendelijk en ze ziet wat er nodig is.','',130],[4,'Fijne hulp bij het ontbijt en de medicijnen.','Joke',210]],
  ilse:[[5,'Heel deskundig met de wondzorg. Ze legt alles goed uit.','Bert',45],[5,'','',95],[5,'Belde zelf met de huisarts toen dat nodig was. Dat gaf rust.','Familie Smit',160],[4,'Duidelijke afspraken, prettig contact.','',240]],
  youssef:[[5,'Mijn vader voelt zich op zijn gemak bij hem.','Samir',60]],
  ravi:[[4,'Geeft onze zoon structuur en humor.','Marloes',110],[5,'','',190]],
  daan:[[5,'Het huis is schoon en de soep is heerlijk.','Greet',50],[4,'Doet wat hij zegt.','',150]],
  kofi:[[5,'Ook op zondag even vrolijk.','Familie Bakker',80]],
  curtis:[[5,'Krijgt mijn broer weer in beweging.','Nadia',120]], femke:[[5,'Met veel aandacht voor ons allemaal.','',100],[5,'','Paul',170]],
  me:[[5,'Noor nam mijn vader mee naar het park. Hij straalde.','Hendrik',90]]
};
// de rest van het profiel, zoals zorgverleners het bij de aanmelding invullen: gender, voor wie, precies, ervaring met, uren, werkvorm, reisafstand, handig om te weten, vervoer, verzekering en klachtenregeling
const MORE = {
  samira:['v','Ouderen,Volwassenen','Douchen,Aankleden,Koken,Hulp bij het eten,Medicijnen aanreiken,Naar afspraken,Gezelschap','Dementie,Parkinson','16 tot 24 uur','zzp',20,'Ik rook niet,Katten zijn prima','auto,pas',1,1],
  daan:['m','Volwassenen,Ouderen','Schoonmaken,Wassen en strijken,Koken,Boodschappen,Gezelschap','','16 tot 24 uur','zzp',10,'Honden zijn prima,Katten zijn prima','fiets',1,0],
  ilse:['v','Volwassenen,Ouderen','Wondzorg,Injecties,Katheterzorg,Medicijnen toedienen,Insuline,Douchen,Aankleden','Dementie,Laatste levensfase','Meer dan 24 uur','beide',30,'Ik rook niet','auto',1,1],
  kofi:['m','Ouderen,Volwassenen','Douchen,Aankleden,Tillift,Medicijnen aanreiken,Schoonmaken,Koken','Dementie,Lichamelijke beperking','16 tot 24 uur','beide',25,'Ik rook niet,Honden zijn prima','auto,pas',1,1],
  lotte:['v','Baby\u2019s en kinderen,Jongeren','Oppassen,Opvang na school,Extra zorg of begeleiding,Koken','Autisme,ADHD','16 tot 24 uur','zzp',20,'Ik rook niet,Honden zijn prima,Katten zijn prima','auto,pas',1,0],
  ravi:['m','Jongeren,Volwassenen','Structuur en planning,Dagbesteding,Administratie,Naar afspraken,Extra zorg of begeleiding','Autisme,ADHD,Verstandelijke beperking,Psychische klachten','Meer dan 24 uur','beide',35,'Ik rook niet','auto,pas',1,1],
  marit:['v','Volwassenen,Ouderen','Naar het toilet,Tillift,Medicijnen aanreiken,Gezelschap','Dementie,Laatste levensfase','Meer dan 24 uur','zzp',15,'Katten zijn prima','fiets,ov',1,1],
  youssef:['m','Ouderen,Volwassenen','Douchen,Aankleden,Naar het toilet,Medicijnen aanreiken,Hulp bij het eten,Gezelschap','Dementie,Niet-aangeboren hersenletsel','Meer dan 24 uur','dienst',15,'Ik rook niet','ov,fiets',0,0],
  femke:['v','Volwassenen,Ouderen','Wondzorg,Injecties,Palliatieve zorg,Katheterzorg,Medicijnen toedienen,Insuline','Laatste levensfase,Lichamelijke beperking','16 tot 24 uur','zzp',40,'Ik rook niet,Honden zijn prima','auto',1,1],
  anja:['v','Volwassenen,Ouderen','Schoonmaken,Wassen en strijken,Boodschappen,Uitstapjes','','8 tot 16 uur','zzp',10,'Honden zijn prima','auto,pas',0,0],
  curtis:['m','Jongeren,Volwassenen,Ouderen','Structuur en planning,Dagbesteding,Wandelen,Uitstapjes,Aankleden','Lichamelijke beperking,Niet-aangeboren hersenletsel,Psychische klachten','Meer dan 24 uur','beide',25,'Honden zijn prima','auto,pas',1,1],
  elif:['v','Ouderen,Volwassenen','Douchen,Aankleden,Hulp bij het eten,Koken,Medicijnen aanreiken','Dementie','16 tot 24 uur','dienst',15,'Ik rook niet,Katten zijn prima','ov',0,0],
  bram:['m','Volwassenen,Ouderen','Wondzorg,Injecties,Insuline,Medicijnen toedienen','Lichamelijke beperking','Meer dan 24 uur','zzp',30,'Ik rook niet','auto',1,1],
  joost:['m','Ouderen','Gezelschap,Naar afspraken,Uitstapjes,Koken,Boodschappen,Tuin','Parkinson','16 tot 24 uur','zzp',30,'Honden zijn prima','auto,pas',1,0],
  sanne:['v','Volwassenen,Ouderen','Douchen,Aankleden,Koken,Schoonmaken,Gezelschap','Dementie,Verstandelijke beperking','16 tot 24 uur','beide',35,'Ik rook niet,Honden zijn prima,Katten zijn prima','auto',1,1]
};
for (const w of WORKERS) { const m = MORE[w.id]; if (!m) continue; const l = s => s.split(',').filter(Boolean); Object.assign(w, { sex:m[0], ages:l(m[1]), sub:l(m[2]), knows:l(m[3]), hrs:m[4], form:m[5], km:m[6], hab:l(m[7]), ride:l(m[8]).filter(x => x !== 'pas'), pass:+l(m[8]).includes('pas'), ins:m[9], wk:m[10] }); }

// van en tot zijn dagen vanaf vandaag; uur is hoeveel uur geleden de opdracht online kwam
const job = (id, kind, by, who, city, tasks, title, text, van, tot, days, parts, hours, certs, other, rate, form, uur, look) => ({ id, kind, by, who, city, tasks:tasks.split(' '), title, text, van, tot, days, parts, hours, certs:certs.split(' ').filter(Boolean), other, rate, form, uur, look });
const JOBS = [
  job('n1','p','Peter','Voor mijzelf','Utrecht','begel vervoer','Samen wandelen en boodschappen doen','Ik wil weer vaker naar buiten en zoek iemand die twee middagen meegaat. Mijn hond gaat ook mee.',12,103,[1,3],[1],6,'','',41,'',3,{s:0,h:3,st:'kort',c:1,b:1}),
  job('n2','o','Wijkzorg Zonnebrink','Organisatie','Utrecht','adl medic','Verzorgende voor vaste ochtenden','We zoeken een vast gezicht voor onze cliënten in Utrecht-Oost. Je werkt in een klein team.',40,null,[0,1,2,3,4],[0],24,'vig med','',0,'Loondienst',9,{s:3,h:0,st:'lang',c:2}),
  job('j1','p','Karin','Voor mijn moeder (82)','Utrecht','adl eten vervoer','Hulp in de ochtend voor mijn moeder','Mijn moeder woont zelfstandig. Doordeweeks kan ze hulp gebruiken bij het douchen, aankleden en ontbijt.',12,194,[0,1,2,3,4],[0],10,'vig','',42,'',75,{s:0,h:4,st:'bob',c:3,g:1}),
  job('j3','p','Familie Aydın','Voor mijn vader (77)','Zeist','adl eten','Drie ochtenden hulp bij wassen en ontbijt','Vader spreekt het liefst Turks. Een vaste zorgverlener vinden we belangrijk.',5,null,[0,2,4],[0],6,'h2','',42,'',78,{s:1,h:1,st:'lang',c:0}),
  job('j4','p','Marloes','Voor mijn zoon (9)','Nieuwegein','kind begel','Opvang na school, twee middagen','Onze zoon heeft autisme en vindt de overgang van school naar huis lastig. Wie vangt hem op?',12,201,[1,3],[1],6,'pb','',40,'',82,{s:0,h:2,st:'krul',c:5}),
  job('j6','p','Greet','Voor mijzelf (71)','Houten','huis eten','Schoonmaken en samen koken','Hulp in huis en een keer per week samen koken. Koffie staat klaar.',19,null,[1,4],[0],5,'','',40,'',86,{s:0,h:4,st:'knot',c:4}),
  job('j9','o','Thuiszorg Merelveld','Organisatie','Amersfoort','verpl medic','Wijkverpleegkundige, tijdelijk','Vervanging tijdens verlof. Je werkt zelfstandig in de wijk en stemt af met huisartsen.',26,117,[0,1,3,4],[0,1],28,'vpk big vbh','',0,'Loondienst',90,{s:4,h:0,st:'kort',c:0,g:1}),
  job('j7','p','Familie Bakker','Voor mijn man (68)','Amersfoort','adl medic','Waken in de nacht','Twee nachten per week iemand die waakt, zodat ik kan bijslapen.',3,66,[4,5],[3],16,'vig gvp','',46,'',96,{s:0,h:3,st:'bob',c:1}),
  job('j8','p','Hendrik','Voor mijzelf (80)','Hilversum','vervoer begel','Woensdag naar het verpleeghuis en terug','Ik bezoek mijn vrouw elke woensdag en zoek iemand die rijdt en gezellig blijft eten.',7,null,[2],[0,1],5,'','',41,'',120,{s:0,h:4,st:'kaal',c:2,g:1}),
  job('j10','o','Woongroep De Lindehof','Organisatie','Rotterdam','begel','Begeleider voor woongroep','Je begeleidt vijf jongvolwassenen bij wonen, koken en plannen.',26,null,[0,2,4,6],[1,2],20,'pb','BHV',0,'Loondienst',130,{s:2,h:0,st:'krul',c:3})
];
JOBS.push({ ...job('n3','p','Ingrid','Voor mijn partner (74)','Utrecht','adl eten','Vaste hulp valt uit, wie kan inspringen?','Onze zorgverlener is ziek. We zoeken voor twee weken iemand voor de ochtend.',1,15,[0,1,2,3,4],[0],8,'h2','',43,'',2,{s:0,h:4,st:'krul',c:0}), spoed:1 });
// oude opdrachten: een met een voorbije einddatum, een ingetrokken en een van een organisatie
JOBS.push(
  job('oud1','p','Karin','Voor mijn moeder (82)','Utrecht','eten begel','Twee weken hulp tijdens onze vakantie','Wij zijn twee weken weg. Wie eet er \u2019s middags mee en houdt een oogje in het zeil?',-52,-38,[0,1,2,3,4],[1],10,'','',41,'',1700,{s:0,h:4,st:'bob',c:3,g:1}),
  { ...job('oud2','p','Karin','Voor mijn moeder (82)','Utrecht','huis','Hulp in huis op vrijdag','Stofzuigen, dweilen en het bed verschonen.',-10,null,[4],[0],3,'','',40,'',700,{s:0,h:4,st:'bob',c:3,g:1}), stop:'weg', stopUur:400 },
  job('oud3','o','Wijkzorg Zonnebrink','Organisatie','Utrecht','adl','Avonddiensten in de herfst','Tijdelijke versterking voor ons team in Utrecht-Oost.',-90,-20,[0,1,2,3],[2],16,'vig','',0,'Loondienst',2500,{s:3,h:0,st:'lang',c:2})
);
