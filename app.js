// Seasonal theme controller: invisible header hotspot cycles Normal -> Christmas -> Easter.
(function initSeasonThemes(){
 const modes=['normal','christmas','easter','halloween'];
 const now=new Date(),m=now.getMonth()+1,d=now.getDate();
 function easterSunday(year){
  // Gregorian computus (Meeus/Jones/Butcher), returned in local time.
  const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4;
  const f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3);
  const h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4;
  const l=(32+2*e+2*i-h-k)%7,m2=Math.floor((a+11*h+22*l)/451);
  const month=Math.floor((h+l-7*m2+114)/31),day=((h+l-7*m2+114)%31)+1;
  return new Date(year,month-1,day);
 }
 function isEnglandWalesEasterWeekend(date){
  const easter=easterSunday(date.getFullYear());
  const goodFriday=new Date(easter);goodFriday.setDate(easter.getDate()-2);
  const easterMonday=new Date(easter);easterMonday.setDate(easter.getDate()+1);
  const today=new Date(date.getFullYear(),date.getMonth(),date.getDate());
  return today>=goodFriday&&today<=easterMonday;
 }
 const automatic=((m===12&&d>=20)||(m===1&&d<=1))?'christmas':(isEnglandWalesEasterWeekend(now)?'easter':(((m===10&&d===31)||(m===11&&d<=5))?'halloween':'normal'));
 let current=automatic;
 const PREVIEW_KEY='ppcc-season-preview-v2';
 /* Only a deliberate preview (tapping the hotspot) is remembered, and only for this browser session. The automatic date-based season is never stored. The old localStorage key is cleared because earlier versions saved the automatic season there and left visitors stuck in it. */
 try{localStorage.removeItem('ppcc-season-preview')}catch(e){}
 try{const saved=sessionStorage.getItem(PREVIEW_KEY);if(modes.includes(saved))current=saved}catch(e){}
 function apply(mode,{persist=false}={}){
  current=modes.includes(mode)?mode:'normal';
  document.documentElement.classList.toggle('christmas-mode',current==='christmas');
  document.documentElement.classList.toggle('easter-mode',current==='easter');
  document.documentElement.classList.toggle('halloween-mode',current==='halloween');
  if(persist){try{sessionStorage.setItem(PREVIEW_KEY,current)}catch(e){}}
  window.dispatchEvent(new CustomEvent('ppcc:season',{detail:{mode:current}}));
  window.dispatchEvent(new CustomEvent('ppcc:christmas',{detail:{active:current==='christmas'}}));
 }
 window.PPCCSeason={get mode(){return current},next(){apply(modes[(modes.indexOf(current)+1)%modes.length],{persist:true})},apply,reset(){try{sessionStorage.removeItem(PREVIEW_KEY)}catch(e){}apply(automatic)}};
 apply(current);
})();

// ===== CONFIG: replace these with real values =====
const CFG={w3w:'https://what3words.com/crisp.dates.daily',
 form:'https://forms.cloud.microsoft/r/4ELsii0BbM',
 taster:'https://forms.cloud.microsoft/r/KKpWD1TPC1',camp:'https://forms.cloud.microsoft/r/3DTM6zih0w',
 /* Team photos: set currentSeason once each year. Home shows that season, or the latest available season as a fallback. */
 currentSeason:2026,
 teamPhotos:[
    {image:'media/teams/2021-saturday-2nd-xi.webp',caption:'2021 Saturday 2nd XI finish 2nd and are promoted to Division 5',season:2021},  
    {image:'media/teams/2026-saturday-1st-xi.webp',caption:'Saturday 1st XI 2026',season:2026},  
  {image:'media/teams/2026-ladies-softball-team.webp',caption:'Ladies softball team 2026',season:2026},
  {image:'media/teams/2026-ladies-1st-xi.webp',caption:'Ladies 1st XI 2026',season:2026},
  {image:'media/teams/2026-sunday-1st-xi.webp',caption:'Sunday 1st XI 2026',season:2026},
  {image:'media/teams/2026-sunday-2nd-xi.webp',caption:'Sunday 2nd XI 2026',season:2026},
  {image:'media/teams/2024-u13-girls-kent-champions.webp',caption:'2024 U13 Girls Kent Champions',season:2024},
  {image:'media/teams/2024-ladies-softball-team-lords.webp',caption:"2024 Ladies Softball team go to Lord's",season:2024},
  {image:'media/teams/2023-touring-side-boys-go-dutch.webp',caption:'2023 Touring side - Boys go Dutch',season:2023},
  {image:'media/teams/2023-ladies-softball-three-time-winners.webp',caption:'Ladies Softball three-time winners - 2021, 2022 and 2023',season:2023},
  {image:'media/teams/2022-ladies-softball-two-time-winners.webp',caption:'Ladies Softball two-time winners - 2021 and 2022',season:2022},
  {image:'media/teams/2022-ladies-softball-team.webp',caption:'2022 Ladies Softball team',season:2022},
  {image:'media/teams/2021-ladies-softball-kent-winners.webp',caption:'Ladies Softball Kent Winners 2021',season:2021},
  {image:'media/teams/2021-u9-softball-kent-finals-beckenham.webp',caption:'U9 Softball - Kent Finals Day at Beckenham - 4th place',season:2021}
 ],
 /* sponsors = [['Sponsor name','https://sponsor-website','sponsors/logo.png'], ...] (logo optional; the Sponsors footer stays hidden until at least one is added). */
 sponsors:[['Sevenoaks Window Cleaning Ltd','https://sevenoaks-cleaning.co.uk','media/sponsors/sevenoaks-window-cleaning.webp'],['Making Scents Dog Training','https://makingscentsdogtraining.co.uk/','media/sponsors/making-scents-dog-training.webp'],['Amherst Consultancy','https://www.amherstaccountancy.co.uk','media/sponsors/amherst-consultancy.webp'],['Holme Run Fitness','https://www.holmerunfitness.com','media/sponsors/holme-run-fitness.webp'],['NSJ Joinery','https://www.nsjjoinery.co.uk','media/sponsors/nsj-joinery.webp'],['Estate and Field','https://www.estateandfield.co.uk','media/sponsors/estate-and-field.webp'],['Kent Heritage Works','https://www.kentheritageworks.uk','media/sponsors/kent-heritage-works.webp'],['Penshurst Fuels','https://penshurstfuels.com','media/sponsors/penshurst-fuels.webp'],['Kewell Converters','https://www.kewell-converters.co.uk','media/sponsors/kewell-converters.webp'],['The Leicester Arms','https://www.theleicesterarmspenshurst.co.uk/','media/sponsors/the-leicester-arms.webp'],['JMO Garden Services','mailto:jake_cheesman@yahoo.com','media/sponsors/jmo-garden-services.webp'],['Penshurst Fine Foods','https://www.penshurstfinefoods.co.uk/','media/sponsors/penshurst-fine-foods.webp']],
 /* booking = address of the separate booking app (blank = shows 'coming soon'). */
 booking:'',
 phone:'0791 7730761',social:[['Facebook','https://www.facebook.com/PenshurstPark'],['Instagram','https://www.instagram.com/penshurstparkcc/'],['YouTube','https://www.youtube.com/@PPCC-Cam']],email:'jake_cheesman@yahoo.com',mapQ:'Penshurst+Park+Cricket+Club+TN11+8DH'};
const iso=d=>{const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`};
// ===== CLUB DATA: edit these entries in this file, then republish =====
const CLUB_DATA={
 ev:[
  {id:'event-batting-demonstration-episode-1-2026',type:'event',date:'2026-12-03',time:'',title:'Batting demonstration Episode 1. Missing the straight ball.',detail:'',photo:'media/events/2026-12-03-batting-demonstration-episode-1-missing-the-straight-ball.webp'},
  {id:'event-winter-training-2026',type:'event',date:'2026-11-14',time:'',title:'Winter training',detail:'',photo:'media/events/winter-training-2026.webp'},
  {id:'event-1',type:'event',date:'2026-10-03',time:'18:00',title:'2026 Club dinner and awards',detail:'Venue: Penshurst Place',photo:'media/events/club-dinner-awards-2026.webp'},
  {id:'event-2',type:'event',date:'2026-12-13',time:'17:00',title:'2026 Christmas Raffle',detail:'Prizes in abundance from bats to fine dining',url:'https://www.zeffy.com/en-GB/ticketing/penshurst-park-cricket-clubs-christmas-raffle--2026',photo:'media/events/christmas-raffle-2026.webp'},
  {id:'event-3',type:'event',date:'2027-01-07',time:'19:30',title:'2027 Club AGM',detail:'Venue: The Leicester Arms'},
  {id:'event-4',type:'event',date:'2027-02-06',time:'18:30',title:'2027 Club quiz',detail:'Venue: Penshurst Village Hall',url:'https://wa.me/447917730761?text=I%20would%20like%20to%20book%20a%20table%20for%20a%20quiz%20team%20on%20the%206th%20Feb.%20Our%20team%20has%206%20members%20and%20our%20Team%20name%20is%3A',action:'Book a quiz table on WhatsApp',photo:'media/events/quiz-night.webp'}
 ],
history:[
  ['1719','An illustration records Penshurst cricketers practising their bowling in 1719.','media/history/1719.webp'],
  ['1723','Penshurst Park Cricket Club traces its foundation to 1723, the date carried on the club crest.','media/history/1723-club-crest.webp'],
  ['1724','On Monday, 10 August 1724, a match described in a contemporary diary as "a great cricket match" featured the combined parishes of Penshurst, Tonbridge and Wadhurst against Dartford. This is recorded as the first known match associated with Penshurst Park.'],
  ['1728',"In 1728, Edwin Stead's XI played two matches at Penshurst Park against Sussex-backed sides. A return match against the XI of Charles Lennox, 2nd Duke of Richmond, was followed by a match against Sir William Gage's XI, which Stead's XI won by seven runs for a stake of 50 guineas.",'media/history/1728-charles-lennox.webp'],
  ['1729',"On 28 August 1729, Edwin Stead's XI met Sir William Gage's XI at Penshurst Park for a stake of 100 guineas. Gage's XI achieved what is believed to be the earliest known innings victory in cricket.",'media/history/1729-sir-william-gage.webp'],
  ['1760',"The Kent Cricket Heritage Trust credits Timothy Duke of Penshurst, a farmer, with establishing the first commercial enterprise specialising in cricket-ball manufacture and with making the first ‘modern’ cricket ball in 1760. Cricket-ball manufacture became another important part of Penshurst’s early cricket history. Generations of the Duke family played for the club and made cricket balls, as a cottage industry, in a wooden house on the north side of the park.",'media/history/1760-dukes-of-penshurst.webp'],
  ['1823',"A later Timothy Duke, born at Penshurst in 1799, played for Kent between 1823 and 1828. His recorded career comprised five matches and eleven wickets. Contemporary cricket records also associate him with club cricket both for Penshurst and for a local team, Leigh."],
  ['1850–1855 | Cricket at Penshurst Park','This 1850 scorecard records a drawn match between Penshurst Park and Town Malling, despite J. Duke taking eight wickets for Penshurst Park. It forms part of a series of surviving records from the 1850s showing Penshurst playing regularly at Penshurst Park, including matches against Town Malling, Wateringbury and Beverley.',['media/history/1850-town-malling-v-penshurst-park-1.webp','media/history/1850-town-malling-v-penshurst-park-2.webp'],'https://cricketarchive.com/Archive/Scorecards/342/342917.html','View scorecard on CricketArchive'],
  ['1876','Penshurst Park team photograph, 1876.','media/history/1876-penshurst-park-team.webp'],
  ['1901','Penshurst Park CC 1st XI team photo','media/history/1901-penshurst-park-1st-xi-team-photo-1.webp'],
  ['Early 1900s | Date unverified','Penshurst Park Cricket Club team photograph, early 20th century','media/history/early-1900s-penshurst-park-cricket-club.webp'],
  ['1911',"1911 Penshurst Park CC Senior Men's 1st XI",'media/history/1911-penshurst-park-senior-mens-1st-xi.webp'],
  ['1933','1933 Penshurst Park v Tonbridge Trade scorecard - Penshurst won by 3 wickets','media/history/1933-penshurst-park-v-tonbridge-trade-scorecard.webp'],
  ['1934','On 1 August 1934, cricket at Penshurst was photographed during preparations for play at Penshurst Park in Kent.','media/history/1934-cricket-at-penshurst.webp'],
  ['1949','An aerial photograph records Penshurst Place and the surrounding estate in 1949.','media/history/1949.webp'],
  ['1952','1952 Cricket match clipping from the Tunbridge Wells Advertiser','media/history/1952-tunbridge-wells-advertiser.webp'],
  ['1954',"1954 Penshurst Park v Hartfield 'Advertiser' and 'Courier' Final",'media/history/1954-penshurst-park-v-hartfield-final.webp'],
  ['1959',"1959 Penshurst Park CC winners 'Advertiser' Shield",'media/history/1959-penshurst-park-advertiser-shield.webp'],
  ['1960','A home match at Penshurst Park, photographed around 1960.','media/history/1960.webp'],
  ['1961','The 1961 Australian Ashes touring party pictured alongside Penshurst Park Cricket Club players. The framed display includes two miniature signed cricket bats and an original photograph.','media/history/1961-australia-at-penshurst-park.webp'],
  ['1969 & 1972','Toronto CC toured Penshurst Park in 1969 and 1972. Photograph from the 1969 tour.','media/history/1969-toronto-cc-penshurst-park.webp'],
  ['1974','1974 Kent County v Whitbread Wanderers at Penshurst Park',['media/history/1974-kent-county-whitbread-wanderers-1.webp','media/history/1974-kent-county-whitbread-wanderers-2.webp']],
  ['1984','Penshurst CC and Linton Park CC, September 1984.','media/history/1984-penshurst-linton-park.webp'],
  ['1992',"Celebrity cricket match in aid of the Royal Marsdens Children's Cancer Fund. Batsman Roger Daltry. Bowler Bill Wyman. 16th August 1992",'media/history/1992-celebrity-cricket-royal-marsden.webp'],
  ['1996','Club begins unbroken spell in the top division of the Kent County Village League.','media/history/1996-kent-county-village-league.webp'],
  ['2012–2014','The Senior 1st XI won three consecutive league titles between 2012 and 2014.'],
  ['2019','Singapore CC touring side v Penshurst Park. Ladies and junior cricket (re)introduced; junior section grows from 32 to c. 90.','media/history/2019.webp'],
  ['2022','Jake Cheesman received the Kent Cricket Innovators Award.','media/history/2022-kent-cricket-innovators-award.webp'],
  ['2023',"The women’s softball team won its third consecutive Kent Women’s Softball League title, with Penshurst Park hosting Finals Day.",'media/teams/2023-ladies-softball-three-time-winners.webp'],
  ['2024 | 300th anniversary',"The club celebrated the 300th anniversary of the first known match associated with Penshurst Park with a week of events and a 25-over match between a President's XI and a Penshurst Park XI.",'media/history/2024-presidents-day.webp'],
    ['2024 | Net 1','The club’s first permanent practice net, Net 1, was officially opened by Russell Hammond, whose father, George Hammond, was a long-standing club chairman.','media/history/2024-net-1-opening.webp'],
  ['2025',"Great Estates from Above: a film crew visits the estate on President's Match Day.",'media/history/2025-great-estates-from-above.webp','https://www.channel4.com/programmes/great-estates-from-above/on-demand/77687-003','Watch on Channel 4'],
  ['2026',"The Women’s 1st XI won the Kent Women’s Championship title.",'media/history/2026-ladies-1st-xi.webp']
 ],
links:[
  {title:'Cricket resources',items:[
   ['Play-Cricket','https://penshurstpark.play-cricket.com/','Our fixtures, results and teams'],
   ['England and Wales Cricket Board','https://www.ecb.co.uk/','The national governing body'],
   ['Kent Cricket','https://www.kentcricket.co.uk/','County news, pathways and clubs'],
   ['The Laws of Cricket (MCC)','https://www.lords.org/mcc/the-laws-of-cricket','The official Laws of the game'],
   ['Force Cricket Centre, Westerham','https://forcecricketcentre.com/','Indoor cricket net centre, Westerham TN16 2DN']]},
  {title:'Training videos on YouTube',items:[
   ['Batting','https://www.youtube.com/results?search_query=cricket+batting+technique+coaching','Grip, stance, shots and drills'],
   ['Spin bowling','https://www.youtube.com/results?search_query=cricket+spin+bowling+coaching+tutorial','Grips, action and variations'],
   ['Seam bowling','https://www.youtube.com/results?search_query=cricket+seam+bowling+coaching+tutorial','Action, seam position and line and length'],
   ['Wicket keeping','https://www.youtube.com/results?search_query=cricket+wicket+keeping+drills+coaching','Stance, catching and stumping drills'],
   ['Fielding','https://www.youtube.com/results?search_query=cricket+fielding+drills+coaching','Catching, ground fielding and throwing']]}
 ]
};
// Bowling honours: one line per year, "wickets-runs Name" separated by ";". Runs of 0 mean the figure is not recorded and show as "?".
const BOWLING_RAW=`1850: 7-0 J. Duke
1855: 5-0 A. Arnold
1873: 6-32 Hon H Hardinge; 6-0 Hon P Sidney; 8-10 H Draper; 6-0 W Chandler
1874: 7-0 Hon H Hardinge; 5-0 Wickham; 5-0 C.M. Kemp
1875: 5-0 H Draper; 7-20 W Draper; 5-31 G Crouch; 5-0 Hon H Hardinge; 9-24 C Cuicliffe; 5-0 H Taylor; 6-0 Hon A Sidney
1876: 5-14 H Draper; 5-15 G Crouch; 5-0 Hon H Hardinge; 8-0 E H Hills
1881: 9-28 A. Towner; 5-0 H Day; 5-0 C Draper; 5-0 W Ingram
1882: 5-0 R Towner; 5-0 A Towner; 6-0 C Draper; 6-9 C Priestman
1883: 7-45 H Day; 5-9 R Moore; 5-8 S Martin; 5-0 R Towner
1884: 5-17 H Foster; 5-24 W Duke; 5-30 T Duke; 6-19 A Towner; 5-42 W Draper
1885: 6-8 C Pocock; 6-31 T Pawley; 5-26 A Towner
1886: 6-29 H Pocock; 8-14 C Pocock; 6-16 A Ingram
1887: 8-7 W Towner; 7-21 J S Hall
1891: 7-19 B Foreman; 6-0 W Draper; 6-0 C S Williams
1892: 7-18 W Towner; 6-19 E Baker; 6-18 W Kendall; 5-27 J Atkinson
1893: 9-14 E Baker; 7-16 A Foreman; 6-12 W Towner; 5-34 S Dawn
1894: 8-30 E Baker; 6-35 E Warner; 6-15 G Moon; 5-11 J-M Farrington
1895: 9-40 E Baker; 6-51 A Foreman; 5-43 E Warner; 5-13 J-D Broad
1896: 8-32 E Baker; 7-17 A Foreman; 7-51 H Parkinson; 6-22 H Constable; 5-65 J Kersley
1897: 9-27 E Baker; 6-7 A Page; 6-54 C Pocock; 5-39 G Moon; 5-57 F Butcher
1898: 7-7 O Page; 7-47 R Baggellay; 6-22 E Baker; 5-12 W Towner; 5-22 L Yeoman; 5-19 J Draper
1899: 8-23 E Baker; 7-15 F Butcher; 5-19 A Crouch; 6-34 A Page
1900: 6-42 H Pinchney; 6-17 J Pocock; 5-41 E Baker; 6-46 G Moon; 7-32 J Kersley; 5-25 O Page
1901: 7-35 G Moon; 6-45 H Pinchney; 5-5 E Baker; 5-4 J Pocock; 5-0 W Moon; 5-41 G Mason
1902: 6-28 E Baker; 5-47 J Pocock; 5-22 G Moon
1904: 7-35 G Moon; 7-47 S Burchett; 5-15 E Baker; 7-19 H Baker; 5-16 H Maddocks; 5-81 G Ringham
1905: 7-25 G Moon; 5-5 G Ringham; 5-16 E Baker; 6-33 J Pocock; 5-26 S Burchett; 6-36 R Mausen
1906: 9-24 H Baker; 5-14 E Baker; 9-26 G Moon; 6-16 F Eade; 7-42 A Drummond
1907: 8-27 E Baker
1912: 5-25 R Yeoman; 6-18 G Drummond; 7-34 A Crouch; 7-0 A Warner; 5-65 G Faircloth; 7-0 G Ringham
1922: 6-9 W Taylor; 7-14 T Turner; 5-25 T Hartridge; 5-7 G Smith; 7-21 J Stubbings; 5-44 F Wiles; 5-27 H Herbert; 5-5 F Smith; 5-3 W Turner
1924: 7-14 J Turner; 7-16 W Towner; 6-14 S Stacey; 5-13 L Waddington; 5-20 C Scott
1925: 8-36 S Stacey; 5-13 J Pocock; 5-27 W Towner; 6-9 A Gregsby; 6-29 F Coulstock
1926: 6-29 S Stacey; 6-20 L Goater; 5-23 J Pocock; 5-10 W Fenner; 5-30 R Chandler
1928: 6-26 S Stacey; 8-17 J Pocock; 6-32 F Coulstock; 5-36 W Towner
1929: 8-24 S Stacey; 6-21 C Dawes; 6-30 L Goater; 5-18 T Simmons; 5-14 W Towner; 6-17 C Chapman; 5-12 A Edwards
1933: 5-38 S Stacey; 10-21 W Towner; 7-52 K Little; 6-40 L Goater; 6-38 F Coulstock; 7-28 E Meade; 5-15 H Wright
1934: 6-16 D Goodwin; 7-16 K Little; 6-36 S Stacey; 6-15 F Coulstock; 7-39 E Meade; 6-42 W Towner; 7-36 W Ashley; 6-35 E Orpin; 5-29 E Wood; 6-28 Orpea
1935: 6-59 D Goodwin; 8-19 E Wood; 6-28 L Goater; 6-18 F Coulstock; 6-29 C Theobald; 8-32 K Harman; 5-66 C Hake; 5-22 W Towner
1936: 6-11 E Meade; 6-16 F Coulstock; 6-15 S Stacey; 5-3 L Goater; 5-26 C Hake; 5-22 H Pawson; 5-53 P Goates
1937: 7-26 F Coulstock; 8-22 E Meade; 8-10 D Goodwin; 6-25 Bush
1938: 8-60 F Coulstock; 8-25 E Meade; 5-32 D Goodwin; 6-43 L Goater; 7-48 S Stacey; 6-9 R Hawkins; 6-48 R Phillips
1939: 5-138 P Kann
1940: 5-47 L Goaten
1941: 6-22 F Coulstock
1947: 8-31 F Coulstock; 5-18 E Meade; 7-27 W Fuller; 7-10 R Fredericks; 7-16 P Du Buisson; 5-86 J Latter
1948: 6-28 F Coulstock; 5-37 E Meade; 5-11 A Hazeldine; 5-3 J Coulstock; 5-32 V Dubison
1950: 8-50 E Meade; 6-28 F Coulstock; 6-65 W Fuller; 5-29 R Stapley; 6-19 H Hunter; 5-53 R Fredericks; 6-24 D Tolhurst
1952: 7-26 E Meade; 5-18 F Coulstock; 5-9 H Hunter; 7-29 J Fitzjohn; 5-26 R Dixon; 5-27 W Fuller
1953: 5-16 E Meade
1954: 5-21 E Meade
1956: 7-22 E Meade; 6-20 V Du Buisson
1957: 7-14 Eddie Meade
1959: 6-27 H Hunter
1960: 5-31 E Meade
1962: 5-27 E Meade; 5-22 V Freeman; 5-34 Valentine Du Buisson
1964: 7-35 Ken Watters; 6-69 H Hunter; 5-44 J Lambert; 5-50 S Humphrey; 5-31 L Grayland; 5-36 V Du Buisson
1965: 5-16 J Lambert; 5-28 V Freeman; 6-15 H Hunter; 8-43 A Hill; 5-13 J Carswell; 5-24 Ken Watters
1966: 7-45 H Hunter
1967: 6-80 J Lambert; 5-23 Ken Watters; 7-22 A Hill; 7-12 R Marlow; 6-38 L Grayland
1969: 6-18 Herbert Hunter
1973: 5-24 Les Grayland
1977: 5-49 Leonard Parker
1981: 7-34 Geoff Ray; 7-35 N Bennett; 8-26 Matt Brown; 6-26 Peter Endean; 5-35 Michael Meade
1983: 6-34 N Fowler; 5-17 J Butcher; 5-40 P Endean; 8-69 J Lambert; 5-27 C Salkeld; 5-39 John Darby; 6-33 R Scott; 9-44 Nick Heesom; 7-33 J Wattenbach
1984: 5-47 Michael Meade
1985: 7-25 Alan Robertson; 5-22 N Fowler; 5-15 Derek Miller
1990: 6-34 Harley; 5-97 Manville
1993: 6-53 Derek Miller
1994: 5-44 Derek Miller
1996: 5-35 J Fuller-Rowell; 5-41 David Meade
1997: 6-27 Ken Watters
2000: 5-27 Michael Meade
2004: 6-42 Rex Dinnage
2006: 5-38 Tim Elliott
2007: 6-47 David Smith; 5-39 Will Holme
2008: 6-34 John Boyden
2009: 5-48 John Boyden; 6-3 Craig Dargie
2010: 5-22 Michael Coster; 6-34 Tom Membrey
2011: 5-8 John Boyden; 6-16 Sean Axtell; 5-39 William Holme
2012: 5-29 David Smith; 5-14 Dominic Lanaway; 5-23 William Holme; 5-29 Colin Croucher
2013: 5-36 Dominic Lanaway
2014: 6-16 Dominic Lanaway; 5-37 William Holme
2015: 5-32 Jake Cheesman; 5-22 Martin Semmens; 5-36 Matthew Berry; 5-41 Tom Fordyce; 5-18 Raj Mani
2016: 5-47 Jake Cheesman; 6-17 Martin Semmens; 5-19 Muhammed Farooqui; 5-27 Colin Croucher
2017: 5-23 Jake Cheesman; 5-19 David Smith; 5-7 Steven Alexander; 5-27 Muhammed Farooqui; 5-33 Liam Porritt
2018: 5-48 Jake Cheesman; 5-5 Martin Semmens; 7-11 Colin Croucher; 5-28 Nicholas Scott; 5-25 Cosmo Warner
2019: 6-23 Jake Cheesman; 5-49 James Beeny; 6-26 John Boyden; 5-25 Muhammed Farooqui; 6-9 Adnan Qureshi; 5-33 Luke McAvoy
2020: 6-26 Jake Cheesman; 6-21 Nicholas Scott
2021: 5-5 Jake Cheesman; 5-53 Martin Semmens; 5-18 Andrew Tanner; 5-26 Harry Scott; 5-31 John Elliott
2022: 5-11 Jake Cheesman; 5-1 Charlie Bayley
2024: 6-19 Jake Cheesman; 5-42 Christopher Rawlins; 6-17 Nicholas Scott; 5-21 Neil Hudson; 5-6 Isaac Pottle; 5-17 Suraj de Silva; 5-10 Ashutosh Gupta
2025: 7-18 Jake Cheesman; 5-61 Christopher Rawlins; 5-29 Sam Martin; 5-21 Michael Houghton
2026: 8-17 Jake Cheesman; 5-29 Martin Semmens; 5-33 Ashutosh Gupta; 5-36 Colin Croucher; 5-21 Zach Gillespie; 5-22 Tom Fordyce; 5-18 Freddie Mulder`;
const BOWLING_ENTRIES=BOWLING_RAW.split('\n').flatMap(line=>{const i=line.indexOf(':'),year=line.slice(0,i).trim();return line.slice(i+1).split(';').map(part=>/^\s*(\d+)-(\d+)\s+(.+?)\s*$/.exec(part)).filter(Boolean).map(m=>({year,achievement:`${m[1]} for ${+m[2]?m[2]:'?'}`,name:m[3]}))});
// Batting honours: one line per year, "score Name" separated by ";" (* after the score means not out).
const BATTING_RAW=`1873: 43 Hon C Hardinge
1874: 60 Hon A Sidney
1875: 73* A.F. Hills
1876: 30 H Taylor
1881: 31 F Crouch
1883: 66 J Sturgess
1884: 78* T Duke
1885: 62 W Duke
1887: 51 R Moore
1892: 77 H Farrington
1893: 97 E Baker
1894: 78 A Foreman
1895: 58 E Baker
1896: 87 E Baker
1897: 144* E Baker
1898: 129* E Baker
1899: 88 E Baker
1900: 69 J Pocock
1901: 99 G Drummond
1902: 15 A Izzard
1904: 83* J M Farrington
1905: 145* E Baker; 102 G Moon
1906: 115 A Izzard
1907: 67 E Baker
1912: 93 A Crouch
1922: 33 F Wiles
1924: 95 W-G Goodwin
1925: 101 W-G Goodwin
1926: 147 A Hartridge
1928: 106* W-G Goodwin
1929: 121* C Theobald; 112 W-G Goodwin
1933: 167 C Harris; 117 E Wood
1934: 114* W-G Goodwin
1935: 92 D-R Hoblyn
1936: 111* D-R Hoblyn
1937: 92 F Coulstock
1938: 110 D-R Hoblyn
1947: 73 P Du Boisson
1948: 43 F Coulstock
1950: 89 H Hunter
1952: 95* D Goodwin
1964: 86 D Goodwin
1965: 99 D Goodwin
1967: 114* Ken Watters
1981: 152* Alan Robertson; 116* Ken Watters
1983: 122* A Robertson; 112* Richard Watters
1985: 134 A Robertson
2006: 160 Chris Hammond
2007: 108 David Smith; 107 Richie Rudden
2008: 135 Bas Simpson; 127 Michael Koster
2009: 183 Michael Koster; 138* Jonty Van Der Meulen; 107 Richie Rudden; 104* Craig Dargie; 104* John Mowat; 101* David Smith
2010: 171 Michael Koster; 129* David Smith; 123* Richie Rudden; 117 John Mowat; 113 Martin Semmens; 110 John Taylor; 104 Chris Young-Wootton; 101 Graham Nicholls
2011: 157* John Taylor; 132 Ross McDonald; 124 Michael Koster; 116 Alexander McDonald; 115 Tim Elliott; 109* Charlie Hill; 101* Roy Axtell
2012: 157 Kashka Crampton; 110* Ben Browning; 108* Graham Nicholls; 106* Roy Axtell
2013: 205* Michael Koster; 119* Graham Nicholls; 116 Ben Browning
2014: 157* Chris Young-Wootton; 121 Ben Browning; 109* Graham Nicholls
2015: 145* Ben Browning; 124* Iqbal Sidhu; 105* Cameron Sturrock
2016: 180 Alexander Harbourne; 153* Alexander McDonald; 109* Ben Browning; 109* Nicholas Scott; 106* Graham Nicholls; 103 Martin Semmens; 100 David Smith
2017: 152* Richard Beyleveld; 117* Alexander Harbourne; 110 Mark Alexander; 104 Tim Elliott; 102* Graham Nicholls
2018: 165* James Beeny; 155 Graham Nicholls; 126* Alex Hanwell
2019: 125* Jake Cheesman; 124 James Beeny; 120 Adnan Qureshi; 111 Nicholas Scott; 107 Sean Alexander; 105* Graham Nicholls
2020: 145 James Beeny; 125* Hugh Freese; 119 Alexander McDonald; 117 Graham Nicholls; 102* Ashutosh Gupta; 101* Mark Alexander
2021: 154* Adam Ranson; 140* Hugh Freese; 139* James Beeny; 123 Adnan Qureshi; 113 Theo Rimmer; 113 David Smith; 107* Mark Alexander; 103 Alex Hanwell; 101* Ashutosh Gupta; 100* Barney Scott
2022: 187* Adam Ranson; 177 James Beeny; 139* Theo Rimmer; 113 Martin Semmens; 107* Ashraf Chaudhry; 100* Jake Cheesman
2023: 184* Adam Ranson; 148 James Beeny; 101* Neil Hudson; 101* Theo Rimmer
2024: 182* Adam Ranson; 164 James Beeny; 126* Ashraf Chaudhry; 101* Neil Hudson; 100* Ashutosh Gupta
2025: 184* Adam Ranson; 132* Theo Rimmer; 131 Joe Bradley; 102* Kyle Heins; 100* Christopher Rawlins; 100* Martin Semmens; 100 Neil Hudson
2026: 196* Duncan Irens; 175* Adam Ranson; 170 Neil Hudson; 153* Jake Cheesman; 125* Graham Nicholls; 110 Ashutosh Gupta; 101 Jules Bass-Gaulbert; 101 Tom Fordyce; 100* Ashraf Chaudhry; 100 Theo Rimmer`;
const BATTING_ENTRIES=BATTING_RAW.split('\n').flatMap(line=>{const i=line.indexOf(':'),year=line.slice(0,i).trim();return line.slice(i+1).split(';').map(part=>/^\s*(\d+\*?)\s+(.+?)\s*$/.exec(part)).filter(Boolean).map(m=>({year,achievement:m[1],name:m[2]}))});
const HONOURS_BOARD=[
 {title:'President',entries:[
  {from:'1723',to:'1737',name:'John Sidney',title:'6th Earl of Leicester'},
  {from:'1737',to:'1743',name:'Jocelyn Sidney',title:'7th Earl of Leicester'},
  {from:'c1744',to:'1781',name:'Elizabeth Sidney',title:''},
  {from:'1781',to:'1849',name:'Sir John Shelley-Sidney',title:'1st Baronet'},
  {from:'1849',to:'1851',name:'Philip Charles Sidney',title:"1st Baron De L'Isle and Dudley"},
  {from:'1851',to:'1898',name:'Philip Sidney',title:"2nd Baron De L'Isle and Dudley"},
  {from:'1898',to:'1922',name:'Philip Sidney',title:"3rd Baron De L'Isle and Dudley"},
  {from:'1922',to:'1945',name:'Algernon Sidney',title:"4th Baron De L'Isle and Dudley"},
  {from:'1945',to:'1991',name:'William Philip Sidney',title:"1st Viscount De L'Isle"},
  {from:'1991',to:'',name:'Philip John Algernon Sidney',title:"2nd Viscount De L'Isle"}
 ]},
 {title:'Chair',entries:[{from:'2002',to:'2022',name:'George Hammond'},{from:'2022',to:'',name:'Graham Nicholls'}]},
 {title:'Club Captain',entries:[{from:'2019',to:'2022',name:'John Boyden'},{from:'2022',to:'',name:'Nicholas Scott'}]},
 {title:'Batting Honours',kind:'performance',grouped:true,metric:'score',entries:BATTING_ENTRIES},
 {title:'Bowling Honours',kind:'performance',grouped:true,metric:'wickets',entries:BOWLING_ENTRIES}
];
const COACHING_TEAM=[
 {name:'Jake Cheesman',quals:'ECB Foundation coach',roles:['Head Coach']},
 {name:'Adam Ranson',quals:'CA Level 1',roles:['Senior men','Junior hardball']},
 {name:'Trev Bayley',quals:'ECB Core coach',roles:['Senior women','Transition']},
 {name:'Neil Hudson',quals:'ECB Foundation coach',roles:['Junior hardball']},
 {name:'Charlotte Imison',quals:'ECB Foundation coach',roles:['Junior softball']},
 {name:'Michael Noding',quals:'ECB Foundation coach',roles:['Junior softball']},
 {name:'Charlie Bayley',quals:'ECB Support coach',roles:['Junior softball','Junior hardball']},
 {name:'Will Patrick',quals:'ECB Foundation coach',roles:['Junior softball']},
 {name:'Our fabulous coaching support team',quals:'DBS Volunteers',roles:['Junior softball']}
];
const TEAM_DIRECTORY=[
 {group:'Senior men hardball',teams:[
  {name:'Saturday 1st XI',league:'Kent County Village League Division 1',photo:'media/teams/2026-saturday-1st-xi.webp'},
  {name:'Saturday 2nd XI',league:'Kent County Village League Division 7'},
  {name:'Sunday 1st XI',league:'To be confirmed',photo:'media/teams/2026-sunday-1st-xi.webp'},
  {name:'Sunday 2nd XI',league:'To be confirmed',photo:'media/teams/2026-sunday-2nd-xi.webp'},
  {name:'Midweek Friendly XI',league:'Not applicable'}
 ]},
 {group:'Senior women hardball',teams:[
  {name:'Women’s 1st XI',league:'Kent Women’s Premiership',photo:'media/teams/2026-ladies-1st-xi.webp'},
  {name:'Women’s 2nd XI',league:'Kent Women’s Championship'}
 ]},
 {group:'Junior hardball',teams:[
  {name:'U15 Girls A',league:'To be confirmed'},
  {name:'U15 Boys A',league:'To be confirmed'},
  {name:'U13 Boys A',league:'To be confirmed'},
  {name:'U13 Boys B',league:'To be confirmed'},
  {name:'U13 Boys C',league:'To be confirmed'},
  {name:'U13 Girls A',league:'To be confirmed',photo:'media/teams/2024-u13-girls-kent-champions.webp'},
  {name:'U11 Boys A',league:'To be confirmed'},
  {name:'U11 Girls A',league:'To be confirmed'},
  {name:'U9 Boys A',league:'To be confirmed'},
  {name:'U9 Girls A',league:'To be confirmed'}
 ]},
 {group:'Senior women softball',teams:[
  {name:'Women’s Softball 1st Team',league:'To be confirmed',photo:'media/teams/2026-ladies-softball-team.webp'}
 ]},
 {group:'Junior softball',teams:[
  {name:'Mixed U10',league:'To be confirmed'},
  {name:'Mixed U9',league:'To be confirmed'},
  {name:'Mixed U8',league:'To be confirmed'},
  {name:'Mixed U7',league:'To be confirmed'},
  {name:'Mixed U6',league:'To be confirmed'}
 ]}
];
const S=CLUB_DATA;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const safeHref=(value,allowed=['https:'])=>{
 try{
  const raw=String(value??'').trim();
  const url=new URL(raw,location.href);
  if(!allowed.includes(url.protocol))return '#';
  return esc(url.href);
 }catch{return '#'}
};
const externalLink=(url,label,{allowed=['https:'],className='',title='',ariaLabel='',rawLabel=false}={})=>`<a${className?` class="${esc(className)}"`:''} href="${safeHref(url,allowed)}" target="_blank" rel="noopener noreferrer"${title?` title="${esc(title)}"`:''}${ariaLabel?` aria-label="${esc(ariaLabel)}"`:''}>${rawLabel?label:esc(label)}</a>`;
const safeAsset=value=>{
 const raw=String(value??'').trim();
 if(!raw||raw.startsWith('//')||raw.includes('\\'))return '';
 // Local static assets are deliberately relative to index.html. This also works when previewed via file://.
 if(/^(?:\.\/)?media\/[A-Za-z0-9_./-]+$/i.test(raw)&&!raw.split('/').includes('..'))return esc(raw);
 try{
  const url=new URL(raw,location.href);
  if(!['http:','https:'].includes(url.protocol)||url.origin!==location.origin)return '';
  return esc(url.href);
 }catch{return ''}
};
const fmt=d=>new Date(d+'T00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const today=iso(new Date());
const recentEventCutoff=()=>iso(new Date(Date.now()-30*24*60*60*1000));
const teamSeasons=()=>[...new Set((CFG.teamPhotos||[]).map(x=>Number(x.season)).filter(Number.isFinite))].sort((a,b)=>b-a);
function homeTeamSelection(){const seasons=teamSeasons();const selected=seasons.includes(Number(CFG.currentSeason))?Number(CFG.currentSeason):(seasons[0]||Number(CFG.currentSeason));return {season:selected,photos:(CFG.teamPhotos||[]).filter(x=>Number(x.season)===selected)}}
const isPH=u=>!u||/^https?:\/\/(?:www\.)?example\.com(?:\/|$)/i.test(u);
const pages={home,aboutUs,history:historyPage,members,teams,join,fundraising,admin};
const routeCleanups=[];
const registerRouteCleanup=fn=>routeCleanups.push(fn);
function cleanupRoute(){while(routeCleanups.length){try{routeCleanups.pop()()}catch(error){console.error('Route cleanup failed',error)}}}
let cur=location.hash.slice(1)||'home';
function nav(){const p=cur;
 const labels={home:'Home',aboutUs:'About us',history:'History',members:'Members area',teams:'Our teams',join:'Join us',fundraising:'Fundraising',admin:'Site updates'};
 const a=k=>`<a href="#${k}" class="${k==p?'on':''}" ${k==p?'aria-current="page"':''}>${labels[k]}</a>`;const links=['home','aboutUs','history','members','teams','join'].map(a);
 links.push(isPH(CFG.booking)?'<span class="navsoon" aria-disabled="true" title="Book a Net - coming soon">Book a Net - coming soon</span>':`<a href="${safeHref(CFG.booking)}" target="_blank" rel="noopener noreferrer">Bookings ↗</a>`,a('fundraising'));
 $('#nav').innerHTML=links.join('')}
let initialRoute=true;

function enhancePageMedia(){
 document.querySelectorAll('#app img:not(.hero-logo):not(.hero-ball-grass),#sponsorList img').forEach(img=>{img.loading='lazy';img.decoding='async'});
 document.querySelectorAll('#app iframe').forEach(frame=>{frame.loading='lazy';if(!frame.referrerPolicy)frame.referrerPolicy='no-referrer-when-downgrade'});
}
function route(){
 cleanupRoute();
 const k=pages[cur]?cur:'home';
 nav();
 pages[k]();
 enhancePageMedia();
 document.title=`${({home:'Home',aboutUs:'About us',members:'Members area',teams:'Our teams',join:'Join us',admin:'Site updates'})[k]||k[0].toUpperCase()+k.slice(1)} | Penshurst Park Cricket Club`;
 window.scrollTo(0,0);
 if(!initialRoute&&k!=='home'){
  const heading=document.querySelector('#app h1');
  if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true})}
  else $('#app').focus({preventScroll:true});
 }
 initialRoute=false;
}
const menuToggle=$('#menuToggle'),mainNav=$('#nav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'Close menu':'Menu';if(open){const firstLink=mainNav.querySelector('a');if(firstLink)firstLink.focus()}});
function closeMenu(){mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='Menu'}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mainNav.classList.contains('open')){closeMenu();menuToggle.focus()}});
const mobileMenuQuery=window.matchMedia('(max-width:760px)');
function resetMenuForViewport(){if(!mobileMenuQuery.matches)closeMenu()}
if(mobileMenuQuery.addEventListener)mobileMenuQuery.addEventListener('change',resetMenuForViewport);else mobileMenuQuery.addListener(resetMenuForViewport);

addEventListener('hashchange',()=>{const next=location.hash.slice(1)||'home';if(!pages[next])return;cur=next;closeMenu();route()});
/* Navigation is driven by the hashchange listener above, so the address bar and Back/Forward work natively. This handler only closes the mobile menu and re-renders when the visitor clicks the link for the page they are already on. */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const target=a.getAttribute('href').slice(1)||'home';if(!pages[target])return;closeMenu();if(target===cur){e.preventDefault();route()}});
function evLine(e){const photo=e.photo?`<div class="event-media"><img src="${safeAsset(e.photo)}" loading="lazy" decoding="async" alt="${esc(e.title)} event poster"></div>`:'';const linkedPhoto=e.url&&photo?`<a class="event-media-link" href="${safeHref(e.url,['https:','mailto:'])}" target="_blank" rel="noopener noreferrer" title="Open ${esc(e.title)} link">${photo}</a>`:photo;return `<div class="card">${linkedPhoto}<b>${esc(e.title)}</b><br><span class="mut">${fmt(e.date)} ${e.time||''}</span>${e.detail?`<br>${esc(e.detail)}`:''}${e.url?`<br><a class="btn" href="${safeHref(e.url,['https:','mailto:'])}" target="_blank" rel="noopener noreferrer" title="${esc(e.action||'Open event link')}">${esc(e.action||'Buy raffle tickets')} ↗</a>`:''}</div>`}
function home(){const homeTeams=homeTeamSelection();const recentCutoff=recentEventCutoff();const recent=S.ev.filter(e=>e.date<today&&e.date>=recentCutoff).sort((a,b)=>b.date.localeCompare(a.date));
 const upcoming=S.ev.filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,7);
 $('#app').innerHTML=`<section class="hero"><div class="txt"><div class="hero-heading"><h1 class="hero-title" style="user-select:none;-webkit-user-select:none">Welcome to Penshurst Park Cricket Club</h1></div><div class="hero-marks"><img src="media/club/club-crest.webp" alt="" width="70" class="hero-logo"></div><img class="hero-ball-grass" src="media/club/red-cricket-ball-grass.webp" alt="Red cricket ball resting on short-cut grass"><img class="hero-ball-grass hero-ball-grass-pink" src="media/club/pink-cricket-ball-grass.webp" alt="Pink cricket ball resting on short-cut grass"></div></section>
 <div class="grid home-grid"><aside class="home-panel home-recent"><h2>Recent events</h2><div id="recentEventCycle"></div></aside>
 <section class="home-panel home-about"><p>One of England’s oldest cricket venues, Penshurst Park has hosted cricket since the early 18th century, with its first recorded match played here in 1724. More than 300 years later, cricket continues in the historic surroundings of Penshurst Place.</p><p>Today, Penshurst Park is a thriving village club with men’s, women’s and junior cricket for a wide range of ages and abilities. Our women’s section has grown from softball cricket to become 2026 Kent Women’s Cricket League Championship winners, while our expanding junior section is helping introduce a new generation to the game.</p>
 <details class="teams-group home-teams-group"><summary><span>Our teams</span></summary><div class="home-teams-content"><p class="team-season-label">${esc(homeTeams.season)} season</p><div id="teamGallery"></div><p class="home-team-action"><a class="btn y" href="#teams">View all our teams</a></p></div></details>
 
</section>
 <aside class="home-panel home-upcoming"><h2>Upcoming events</h2><div id="upcomingEventCycle"></div></aside></div>`;initEventCycle('#recentEventCycle',recent,true);initEventCycle('#upcomingEventCycle',upcoming,false);setupSeasonalHeroObjects();wireSeasonCycleTargets();const homeTeamsGroup=$('.home-teams-group');let homeTeamsReady=false;homeTeamsGroup?.addEventListener('toggle',()=>{if(homeTeamsGroup.open&&!homeTeamsReady){homeTeamsReady=true;initTeamGallery(homeTeams.photos)}})}
function createAutoCycle({length,render,fadeTarget}){
 let current=0,timer=null,fadeTimer=null;
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function show(index){
  const next=(index+length)%length;
  clearTimeout(fadeTimer);
  if(reduceMotion){current=next;render(current);return}
  fadeTarget.classList.add('is-fading');
  fadeTimer=setTimeout(()=>{current=next;render(current);requestAnimationFrame(()=>fadeTarget.classList.remove('is-fading'))},500);
 }
 function start(){if(length>1&&!reduceMotion)timer=setInterval(()=>show(current+1),12000)}
 registerRouteCleanup(()=>{clearInterval(timer);clearTimeout(fadeTimer)});
 render(current);
 start();
}

function initEventCycle(selector,events,isRecent){
 const host=$(selector);if(!host)return;
 if(!events.length){host.innerHTML=isRecent?'<div class="photo" aria-hidden="true"></div><p class="mut">No recent events yet.</p>':'<p class="mut">No upcoming events at the moment.</p>';return}
 host.innerHTML='<div class="event-cycle-content"></div>';
 const content=host.querySelector('.event-cycle-content');
 createAutoCycle({length:events.length,fadeTarget:content,render:index=>{content.innerHTML=evLine(events[index])}});
}

function initTeamGallery(teamPhotos){
 const host=$('#teamGallery');if(!host)return;const photos=(teamPhotos||[]).filter(x=>x&&x.image);
 if(!photos.length){host.innerHTML='<div class="team-gallery-empty">Team photos will be added here.</div>';return}
 host.innerHTML=`<div class="team-gallery-frame"><img id="teamGalleryImage" src="" alt=""></div><div id="teamGalleryName" class="team-gallery-name" aria-live="polite"></div>`;
 const image=$('#teamGalleryImage'),name=$('#teamGalleryName');
 createAutoCycle({length:photos.length,fadeTarget:image,render:index=>{image.src=photos[index].image;const team=photos[index].caption||`Penshurst Park Cricket Club team photo ${index+1}`;image.alt=team;name.textContent=team}});
}

function aboutUs(){$('#app').innerHTML=`<h1 class="page-title">About us</h1><div class="grid location-grid"><section class="card about-contact" aria-labelledby="club-location-title"><h2 id="club-location-title">Address</h2><address>Penshurst Park Cricket Club<br>Penshurst Place, Penshurst<br>Tonbridge, Kent TN11 8DH</address><div class="about-location-actions"><a class="w3w-link" href="${safeHref(CFG.w3w)}" target="_blank" rel="noopener noreferrer" title="Open ///crisp.dates.daily in what3words"><span class="w3w-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5"/><path d="M9.1 6.6 6.2 17.4M13.6 6.6l-2.9 10.8M18.1 6.6l-2.9 10.8"/></svg></span><span>///crisp.dates.daily</span></a><a class="btn about-directions" href="${safeHref('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(CFG.mapQ))}" target="_blank" rel="noopener noreferrer">Get directions ↗</a></div><h2>Contact</h2><div class="about-contact-actions"><a class="phone-line phone-link" href="${safeHref('tel:'+CFG.phone.replace(/\s+/g,''),['tel:'])}" title="Call ${esc(CFG.phone)}"><span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.6 3.1 3.5 5 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 3.7c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 2.2Z"/></svg></span><span>${esc(CFG.phone)}</span></a><a class="email-link" href="${safeHref('mailto:'+CFG.email,['mailto:'])}" title="Email ${esc(CFG.email)}"><span class="email-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.4l9 5.6 9-5.6V7H3Zm18 10V9.8l-8.47 5.27a1 1 0 0 1-1.06 0L3 9.8V17h18Z"/></svg></span><span>${esc(CFG.email)}</span></a></div><p><a class="btn" href="${safeHref('https://penshurstpark.play-cricket.com/Aboutus#collapseTwo')}" target="_blank" rel="noopener noreferrer" title="Open Penshurst Park CC club officials on Play-Cricket">Club officials ↗</a></p></section><iframe class="location-map" title="Map showing Penshurst Park Cricket Club at Penshurst Place" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(CFG.mapQ)}&output=embed"></iframe></div>`}
function wireHistoryZoom(dialog,onInteract){
 const img=dialog.querySelector('.history-dialog-viewport img');if(!img)return;
 const level=dialog.querySelector('.history-zoom-level'),minus=dialog.querySelector('.history-zoom-out'),plus=dialog.querySelector('.history-zoom-in'),reset=dialog.querySelector('.history-zoom-reset');
 let zoom=1;const apply=()=>{img.style.width=`${zoom*100}%`;img.style.maxWidth='none';level.value=`${Math.round(zoom*100)}%`;level.textContent=level.value;minus.disabled=zoom<=1;plus.disabled=zoom>=4};
 const setZoom=value=>{zoom=Math.max(1,Math.min(4,Math.round(value*4)/4));apply()};
 minus?.addEventListener('click',()=>{onInteract?.();setZoom(zoom-.25)});plus?.addEventListener('click',()=>{onInteract?.();setZoom(zoom+.25)});reset?.addEventListener('click',()=>{onInteract?.();setZoom(1)});
 const viewport=dialog.querySelector('.history-dialog-viewport');let pinchStart=0,pinchZoom=1;
 const distance=touches=>Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY);
 viewport?.addEventListener('touchstart',e=>{if(e.touches.length===2){onInteract?.();pinchStart=distance(e.touches);pinchZoom=zoom}},{passive:true});
 viewport?.addEventListener('touchmove',e=>{if(e.touches.length===2&&pinchStart>0){e.preventDefault();setZoom(pinchZoom*(distance(e.touches)/pinchStart))}},{passive:false});
 viewport?.addEventListener('touchend',e=>{if(e.touches.length<2)pinchStart=0},{passive:true});
 dialog.addEventListener('close',()=>{pinchStart=0;setZoom(1)});apply();
}
function historyZoomDialog({src='',alt='',closeLabel='Close enlarged image',dialogClass='history-scorebook-dialog history-image-dialog'}){
 return `<dialog class="${dialogClass}"><div class="history-dialog-tools" aria-label="Image zoom controls"><button type="button" class="history-zoom-out" aria-label="Zoom out">−</button><output class="history-zoom-level" aria-live="polite">100%</output><button type="button" class="history-zoom-in" aria-label="Zoom in">+</button><button type="button" class="history-zoom-reset">Reset</button></div><button type="button" class="history-scorebook-close" aria-label="${esc(closeLabel)}">Close</button><div class="history-dialog-viewport"><img${src?` src="${src}"`:''} alt="${esc(alt)}"></div></dialog>`;
}
function renderHistoryImageViewer(imageFrame,{src,alt,openLabel,onOpen}){
 imageFrame.innerHTML=`<button type="button" class="history-zoom-image" aria-label="${esc(openLabel)}"><img src="${src}" alt="${esc(alt)}"></button>${historyZoomDialog({src,alt})}`;
 const open=imageFrame.querySelector('.history-zoom-image'),dialog=imageFrame.querySelector('.history-image-dialog'),close=dialog.querySelector('.history-scorebook-close');
 wireHistoryZoom(dialog,onOpen);
 open.addEventListener('click',()=>{onOpen?.();dialog.showModal()});
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
}
function historyPage(){
 $('#app').innerHTML=`<h1 class="page-title">History</h1><div class="history-toolbar"><div class="history-tabs" role="tablist" aria-label="History sections"><button type="button" role="tab" id="clubHistoryTab" aria-controls="clubHistoryPanel" aria-selected="true">Club history</button><button type="button" role="tab" id="teamHistoryTab" aria-controls="teamHistoryPanel" aria-selected="false" tabindex="-1">Team history</button><button type="button" role="tab" id="eventsHistoryTab" aria-controls="eventsHistoryPanel" aria-selected="false" tabindex="-1">Events history</button><button type="button" role="tab" id="honoursHistoryTab" aria-controls="honoursHistoryPanel" aria-selected="false" tabindex="-1">Honours Board</button></div><div class="history-toolbar-controls" aria-label="History entry controls"><span class="history-autoplay-slot"></span><button class="history-step history-toolbar-prev" type="button">&#8593;<span>Previous</span></button><output class="history-position history-toolbar-position" aria-live="polite">1 of 1</output><button class="history-step history-toolbar-next" type="button"><span>Next</span>&#8595;</button></div></div><section id="clubHistoryPanel" role="tabpanel" aria-labelledby="clubHistoryTab"></section><section id="teamHistoryPanel" role="tabpanel" aria-labelledby="teamHistoryTab" hidden></section><section id="eventsHistoryPanel" role="tabpanel" aria-labelledby="eventsHistoryTab" hidden></section><section id="honoursHistoryPanel" role="tabpanel" aria-labelledby="honoursHistoryTab" hidden></section>`;
 const tabs=[...document.querySelectorAll('.history-tabs [role="tab"]')],clubPanel=$('#clubHistoryPanel'),teamPanel=$('#teamHistoryPanel'),eventsPanel=$('#eventsHistoryPanel'),honoursPanel=$('#honoursHistoryPanel');
  const autoplaySlot=$('.history-autoplay-slot'),toolbarPrevious=$('.history-toolbar-prev'),toolbarNext=$('.history-toolbar-next'),toolbarPosition=$('.history-toolbar-position');
  const desktopHistory=window.matchMedia('(min-width:761px)').matches;
  let toolbarAuto=null;
  if(desktopHistory&&autoplaySlot){autoplaySlot.outerHTML='<button class="history-step history-toolbar-autoplay" type="button" aria-pressed="true">Pause</button>';toolbarAuto=$('.history-toolbar-autoplay')}else autoplaySlot?.remove();
  let activeHistoryControls=null;
  const historyControls=new Map();
  function setHistoryToolbar(state){activeHistoryControls=state;toolbarPrevious.disabled=state.current===0;toolbarNext.disabled=state.current===state.length-1;toolbarPosition.value=state.length?`${state.current+1} of ${state.length}`:'0 of 0';toolbarPosition.textContent=toolbarPosition.value;const playing=state.isAutoPlaying?.()??false;if(toolbarAuto){toolbarAuto.textContent=playing?'Pause':'Play';toolbarAuto.setAttribute('aria-pressed',String(playing));toolbarAuto.disabled=state.length<2||state.autoAvailable===false}}
  toolbarAuto?.addEventListener('click',()=>{if(!activeHistoryControls)return;if(activeHistoryControls.isAutoPlaying?.())activeHistoryControls.stopAuto?.();else activeHistoryControls.startAuto?.();setHistoryToolbar(activeHistoryControls)});
  toolbarPrevious.addEventListener('click',()=>{if(activeHistoryControls){activeHistoryControls.stopAuto?.();activeHistoryControls.select(activeHistoryControls.current-1,{focus:true})}});
  toolbarNext.addEventListener('click',()=>{if(activeHistoryControls){activeHistoryControls.stopAuto?.();activeHistoryControls.select(activeHistoryControls.current+1,{focus:true})}});
 function selectTab(tab,focus=true){
  tabs.forEach(button=>{const active=button===tab;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1});
  const panel=tab.id==='clubHistoryTab'?clubPanel:tab.id==='teamHistoryTab'?teamPanel:tab.id==='eventsHistoryTab'?eventsPanel:honoursPanel;
  [clubPanel,teamPanel,eventsPanel,honoursPanel].forEach(item=>item.hidden=item!==panel);
  if(focus)tab.focus();
  if(panel===clubPanel)renderClubHistory();else if(panel===teamPanel)renderTeamHistory();else if(panel===eventsPanel)renderEventsHistory();else renderHonoursBoard();
  document.querySelector('.history-toolbar-controls').style.display=panel===honoursPanel?'none':'';
  const controls=historyControls.get(panel);
  if(controls){setHistoryToolbar(controls);requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!panel.hidden)controls.revealCurrent?.()}))}
 }
 tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectTab(tab,false));tab.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;selectTab(tabs[next])})});
 function bindHistoryListNavigation({items,buttons,list,panel,onSelect,ignoreClickSelector}){
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const mobileHistory=window.matchMedia('(max-width:760px)').matches;let current=0,timer=null,autoStopped=reduceMotion||mobileHistory;
  const syncToolbar=()=>{const controls=historyControls.get(panel);if(!panel.hidden&&controls)setHistoryToolbar(controls)};
  const stopAuto=()=>{autoStopped=true;clearTimeout(timer);syncToolbar()};
  const restart=()=>{clearTimeout(timer);if(!autoStopped&&items.length>1&&!reduceMotion)timer=setTimeout(()=>{select(current<items.length-1?current+1:0);restart()},7000)};
  const startAuto=()=>{if(reduceMotion||items.length<2)return;autoStopped=false;select(current<items.length-1?current+1:0);restart();syncToolbar()};
  const isAutoPlaying=()=>!autoStopped&&!reduceMotion&&items.length>1;
  const scrollCurrentToTop=()=>{const active=buttons[current];if(!active)return;list.scrollTo({top:active.offsetTop,behavior:reduceMotion?'auto':'smooth'})};
  const revealCurrent=scrollCurrentToTop;
    const historyViewport=window.matchMedia('(max-width:760px)');
    const syncHistoryViewport=()=>requestAnimationFrame(()=>{if(!panel.hidden)scrollCurrentToTop()});
    if(historyViewport.addEventListener)historyViewport.addEventListener('change',syncHistoryViewport);else historyViewport.addListener(syncHistoryViewport);
    registerRouteCleanup(()=>{if(historyViewport.removeEventListener)historyViewport.removeEventListener('change',syncHistoryViewport);else historyViewport.removeListener(syncHistoryViewport)});
  function select(index,{focus=false,scroll=true,user=false}={}){if(user)stopAuto();current=Math.max(0,Math.min(items.length-1,index));buttons.forEach((button,i)=>{const active=i===current;button.classList.toggle('is-active',active);button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1});if(!panel.hidden){const controls=historyControls.get(panel);if(controls)setHistoryToolbar(controls)}onSelect(items[current],current,stopAuto);const active=buttons[current];if(scroll)scrollCurrentToTop();if(focus)active.focus({preventScroll:true})}
  buttons.forEach((button,i)=>button.addEventListener('click',e=>{if(ignoreClickSelector&&e.target.closest(ignoreClickSelector))return;select(i,{user:true})}));
  list.addEventListener('keydown',e=>{const keys=['ArrowDown','ArrowUp','Home','End'];if(!keys.includes(e.key))return;e.preventDefault();const target=e.key==='Home'?0:e.key==='End'?items.length-1:current+(e.key==='ArrowDown'?1:-1);select(target,{focus:true,user:true})});
  registerRouteCleanup(()=>clearTimeout(timer));select(0,{scroll:false});restart();const controls={select,stopAuto,startAuto,isAutoPlaying,revealCurrent,autoAvailable:!reduceMotion,get current(){return current},length:items.length};historyControls.set(panel,controls);return controls;
 }

 function renderHonoursBoard(){
  if(honoursPanel.dataset.ready)return;honoursPanel.dataset.ready='true';
  const boardState=new Map(),stateOf=title=>{if(!boardState.has(title))boardState.set(title,{open:new Set(),newest:false});return boardState.get(title)};
  const figures=a=>{const m=/^(\d+) for (\d+|\?)$/.exec(a||'');return{w:m?+m[1]:0,r:m&&m[2]!=='?'?+m[2]:Infinity}};
  const bestFirst=metric=>(a,b)=>{if(metric==='score')return parseInt(b.achievement,10)-parseInt(a.achievement,10);const x=figures(a.achievement),y=figures(b.achievement);return y.w-x.w||(x.r===y.r?0:x.r<y.r?-1:1)};
  const moreLabel=(year,open)=>`${open?'Hide':'Show'} the other performances in ${year}`;
  const groupedMarkup=board=>{
   const st=stateOf(board.title),bd=esc(board.title),batting=board.metric==='score';
   const map=new Map();board.entries.forEach(e=>{if(!map.has(e.year))map.set(e.year,[]);map.get(e.year).push(e)});
   let years=[...map].map(([year,list])=>({year,list:list.slice().sort(bestFirst(board.metric))})).sort((a,b)=>parseInt(a.year,10)-parseInt(b.year,10));if(st.newest)years.reverse();
   const rows=years.map(g=>{const best=g.list[0],rest=g.list.slice(1),open=st.open.has(g.year);
    const more=rest.length?`<button type="button" class="honours-more" data-board="${bd}" data-year="${esc(g.year)}" aria-expanded="${open}" aria-label="${moreLabel(g.year,open)}"><span aria-hidden="true">${open?'\u2212':'+'}</span></button>`:'<span></span>';
    return `<li class="honours-year-best"><span>${esc(g.year)}</span><span>${esc(best.achievement)}</span><strong>${esc(best.name)}</strong>${more}</li>`+rest.map(e=>`<li class="honours-extra" data-year="${esc(g.year)}"${open?'':' hidden'}><span><span class="sr-only">${esc(g.year)}</span></span><span>${esc(e.achievement)}</span><strong>${esc(e.name)}</strong><span></span></li>`).join('')}).join('');
   return `<article class="honours-board honours-performance honours-grouped"><h2>${esc(board.title)}</h2><div class="honours-board-rule" aria-hidden="true"></div><div class="honours-tools"><button type="button" data-board="${bd}" data-act="all">Expand all</button><button type="button" data-board="${bd}" data-act="none">Collapse all</button><button type="button" data-board="${bd}" data-act="sort" aria-pressed="${st.newest}">Newest first</button></div><p class="honours-count">Best of each year shown. Press + for the rest.</p><div class="honours-board-head" aria-hidden="true"><span>Year</span><span>${batting?'Score':'Performance'}</span><span>Name</span><span></span></div><div class="honours-scroll" tabindex="0" role="region" aria-label="${esc(board.title)} by year"><ol>${rows}</ol></div></article>`};
  const boardMarkup=board=>{if(board.grouped)return groupedMarkup(board);const performance=board.kind==='performance';return `<article class="honours-board${performance?' honours-performance':''}"><h2>${esc(board.title)}</h2><div class="honours-board-rule" aria-hidden="true"></div><div class="honours-board-head" aria-hidden="true">${performance?'<span>Year</span><span>Performance</span><span>Name</span>':'<span>From</span><span>To</span><span>Name</span>'}</div>${board.entries.length?`<ol>${board.entries.map(entry=>performance?`<li><span>${esc(entry.year)}</span><span>${esc(entry.achievement)}</span><strong>${esc(entry.name)}</strong></li>`:`<li><span>${esc(entry.from)}</span><span>${esc(entry.to)}</span><strong><span class="honours-name">${esc(entry.name)}</span>${entry.title?`<small class="honours-title">${esc(entry.title)}</small>`:''}</strong></li>`).join('')}</ol>`:`<p class="honours-empty">Entries to be added</p>`}</article>`};
  honoursPanel.innerHTML=`<section class="honours-carousel" aria-label="Club honours boards"><div class="honours-carousel-bar"><button type="button" class="honours-nav honours-prev" aria-label="Show previous honours boards">&#8592; Previous</button><output class="honours-position" aria-live="polite"></output><button type="button" class="honours-nav honours-next" aria-label="Show next honours boards">Next &#8594;</button></div><div class="honours-board-window"><div class="honours-board-pair"></div></div></section>`;
  const pair=honoursPanel.querySelector('.honours-board-pair'),prev=honoursPanel.querySelector('.honours-prev'),next=honoursPanel.querySelector('.honours-next'),position=honoursPanel.querySelector('.honours-position');
  let first=0;
  const visibleCount=()=>window.matchMedia('(max-width:760px)').matches?1:Math.min(2,HONOURS_BOARD.length);
  function show(index){const count=visibleCount(),max=Math.max(0,HONOURS_BOARD.length-count);first=Math.max(0,Math.min(max,index));pair.innerHTML=HONOURS_BOARD.slice(first,first+count).map(boardMarkup).join('');prev.disabled=first===0;next.disabled=first===max;position.value=HONOURS_BOARD.length?(count===1?`${first+1} of ${HONOURS_BOARD.length}`:`${first+1}-${Math.min(first+count,HONOURS_BOARD.length)} of ${HONOURS_BOARD.length}`):'0 of 0';position.textContent=position.value}
  prev.addEventListener('click',()=>show(first-visibleCount()));next.addEventListener('click',()=>show(first+visibleCount()));
  pair.addEventListener('click',e=>{const b=e.target.closest('button[data-year],button[data-act]');if(!b)return;
   const board=HONOURS_BOARD.find(item=>item.title===b.dataset.board);if(!board)return;const st=stateOf(board.title);
   if(b.dataset.year){const y=b.dataset.year,open=!st.open.has(y);if(open)st.open.add(y);else st.open.delete(y);b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',moreLabel(y,open));b.firstElementChild.textContent=open?'\u2212':'+';b.closest('.honours-board').querySelectorAll('li.honours-extra').forEach(li=>{if(li.dataset.year===y)li.hidden=!open});return}
   const act=b.dataset.act,tops=[...pair.querySelectorAll('.honours-scroll')].map(box=>box.scrollTop);
   if(act==='all')board.entries.forEach(en=>st.open.add(en.year));else if(act==='none')st.open.clear();else st.newest=!st.newest;
   show(first);if(act!=='sort')pair.querySelectorAll('.honours-scroll').forEach((box,i)=>{box.scrollTop=tops[i]||0});
   const again=[...pair.querySelectorAll('button[data-act]')].find(x=>x.dataset.act===act&&x.dataset.board===board.title);if(again)again.focus()});
  const mq=window.matchMedia('(max-width:760px)'),onChange=()=>show(first);if(mq.addEventListener)mq.addEventListener('change',onChange);else mq.addListener(onChange);registerRouteCleanup(()=>{if(mq.removeEventListener)mq.removeEventListener('change',onChange);else mq.removeListener(onChange)});show(0);
  historyControls.set(honoursPanel,{length:0,autoAvailable:false,get current(){return 0},select(){},stopAuto(){},startAuto(){},isAutoPlaying(){return false}});
 }
 function renderTeamHistory(){
  if(teamPanel.dataset.ready)return;
  teamPanel.dataset.ready='true';
  const displayedSeason=homeTeamSelection().season;
  const items=(CFG.teamPhotos||[]).filter(x=>Number(x.season)<displayedSeason).sort((a,b)=>Number(b.season)-Number(a.season));
  if(!items.length){teamPanel.innerHTML='<p class="mut">Previous-season team photographs will appear here.</p>';return}
  teamPanel.innerHTML=`<section class="history-experience history-rebuilt team-history-rebuilt">
   <div class="history-visual" aria-live="polite">
    <div class="history-image-frame"><img id="teamHistoryImage" alt=""></div>
   </div>
   <div class="history-timeline-shell">
    <div class="history-timeline team-history-list" role="listbox" tabindex="0" aria-label="Team History photographs">
     ${items.map((x,i)=>`<button class="history-year team-history-entry" type="button" role="option" aria-selected="${i===0?'true':'false'}" data-team-history-index="${i}"><strong>${esc(x.season)} season</strong><span>${esc(x.caption)}</span></button>`).join('')}
    </div>
   </div>
  </section>`;
  const list=teamPanel.querySelector('.team-history-list');
  const buttons=[...teamPanel.querySelectorAll('.team-history-entry')];
  const image=teamPanel.querySelector('#teamHistoryImage');
  const imageFrame=image.closest('.history-image-frame'),caption=teamPanel.querySelector('.history-selected-caption');
  function renderImage(item,currentIndex,stopAuto){
   const src=safeAsset(item.image);
   imageFrame.classList.toggle('is-empty',!src);
   if(!src){imageFrame.innerHTML='<img id="teamHistoryImage" alt="" hidden>';return}
   renderHistoryImageViewer(imageFrame,{src,alt:item.caption,openLabel:`Open larger view of ${item.caption}`,onOpen:stopAuto});
  }
  bindHistoryListNavigation({items,buttons,list,panel:teamPanel,onSelect:renderImage});
 }
 function renderEventsHistory(){
  if(eventsPanel.dataset.ready)return;
  eventsPanel.dataset.ready='true';
  const cutoff=recentEventCutoff();
  const items=S.ev.filter(event=>event.date<cutoff).sort((a,b)=>b.date.localeCompare(a.date));
  if(!items.length){eventsPanel.innerHTML='<p class="mut">Older events will appear here once they move beyond the Recent Events window.</p>';const controls={length:0,autoAvailable:false,get current(){return 0},select(){},stopAuto(){},startAuto(){},isAutoPlaying(){return false}};historyControls.set(eventsPanel,controls);setHistoryToolbar(controls);return}
  eventsPanel.innerHTML=`<section class="history-experience history-rebuilt event-history-rebuilt"><div class="history-visual" aria-live="polite"><div class="history-image-frame"></div><div class="history-selected-caption"></div></div><div class="history-timeline-shell"><div class="history-timeline event-history-list" role="listbox" tabindex="0" aria-label="Events history">${items.map((event,i)=>`<button class="history-year event-history-entry" type="button" role="option" aria-selected="${i===0?'true':'false'}" data-event-history-index="${i}"><strong>${esc(fmt(event.date))}</strong><span>${esc(event.title)}</span></button>`).join('')}</div></div></section>`;
  const list=eventsPanel.querySelector('.event-history-list'),buttons=[...eventsPanel.querySelectorAll('.event-history-entry')],imageFrame=eventsPanel.querySelector('.history-image-frame'),caption=eventsPanel.querySelector('.history-selected-caption');
  function renderEvent(event,currentIndex,stopAuto){
   const src=safeAsset(event.photo);imageFrame.classList.toggle('is-empty',!src);
   if(src){const alt=`${event.title}, ${fmt(event.date)}`;renderHistoryImageViewer(imageFrame,{src,alt,openLabel:`Open larger view of ${event.title}`,onOpen:stopAuto})}else imageFrame.innerHTML=`<div class="card"><h2>${esc(event.title)}</h2><p class="mut">${esc(fmt(event.date))}${event.time?` ${esc(event.time)}`:''}</p>${event.detail?`<p>${esc(event.detail)}</p>`:''}${event.url?`<p><a class="btn" href="${safeHref(event.url,['https:','mailto:'])}" target="_blank" rel="noopener noreferrer">${esc(event.action||'Open event link')} ↗</a></p>`:''}</div>`;

  }
  bindHistoryListNavigation({items,buttons,list,panel:eventsPanel,onSelect:renderEvent});
 }
 function renderClubHistory(){
  if(clubPanel.dataset.ready)return;
  clubPanel.dataset.ready='true';
  const items=S.history.map((x,i)=>({year:x[0],description:x[1],images:Array.isArray(x[2])?x[2]:(x[2]?[x[2]]:[]),url:x[3]||'',linkLabel:x[4]||'',index:i}));
  clubPanel.innerHTML=`<section class="history-experience history-rebuilt">
   <div class="history-visual" aria-live="polite"><div class="history-image-frame" id="historyImageFrame"></div><div class="history-selected-caption"></div></div>
   <div class="history-timeline-shell"><div class="history-timeline" role="listbox" tabindex="0" aria-label="Club history entries">
    ${items.map((x,i)=>`<button class="history-year" type="button" role="option" aria-selected="${i===0?'true':'false'}" data-history-index="${i}"><strong>${esc(x.year)}</strong><span>${esc(x.description)}</span></button>`).join('')}
   </div></div>
  </section>`;
  const timeline=clubPanel.querySelector('.history-timeline');
  const buttons=[...clubPanel.querySelectorAll('.history-year')];
  const imageFrame=clubPanel.querySelector('#historyImageFrame'),caption=clubPanel.querySelector('.history-selected-caption');
  function renderClubItem(item,currentIndex,stopAuto){
   const sources=item.images.map(safeAsset).filter(Boolean);
   imageFrame.classList.toggle('is-empty',!sources.length);
   imageFrame.classList.toggle('is-scorebook',sources.length>1);
   if(!sources.length){imageFrame.innerHTML='';imageFrame.hidden=true;return}
     imageFrame.hidden=false;
   if(sources.length===1){
    const alt=`${item.year}: ${item.description}`;
    renderHistoryImageViewer(imageFrame,{src:sources[0],alt,openLabel:`Open larger view of ${item.year} image`,onOpen:stopAuto});
    return;
   }
   let page=0;
   imageFrame.innerHTML=`<button type="button" class="history-scorebook-image" aria-label="Open larger view of scorebook page 1"><img alt=""></button><div class="history-scorebook-controls"><button type="button" class="history-scorebook-prev" aria-label="Previous scorebook page">‹ <span>Previous</span></button><span class="history-scorebook-position" aria-live="polite"></span><button type="button" class="history-scorebook-next"><span>Next</span> ›</button></div>${historyZoomDialog({closeLabel:'Close enlarged scorebook',dialogClass:'history-scorebook-dialog'})}`;
   const img=imageFrame.querySelector('.history-scorebook-image img'),position=imageFrame.querySelector('.history-scorebook-position'),prev=imageFrame.querySelector('.history-scorebook-prev'),next=imageFrame.querySelector('.history-scorebook-next'),open=imageFrame.querySelector('.history-scorebook-image'),dialog=imageFrame.querySelector('.history-scorebook-dialog'),large=dialog.querySelector('img'),close=dialog.querySelector('.history-scorebook-close');
   wireHistoryZoom(dialog,stopAuto);
   const showPage=n=>{page=Math.max(0,Math.min(sources.length-1,n));const alt=`${item.year}: ${item.description} (page ${page+1} of ${sources.length})`;img.src=sources[page];img.alt=alt;position.textContent=`Page ${page+1} of ${sources.length}`;prev.disabled=page===0;next.disabled=page===sources.length-1;open.setAttribute('aria-label',`Open larger view of scorebook page ${page+1}`)};
   prev.addEventListener('click',()=>{stopAuto();showPage(page-1)});
   next.addEventListener('click',()=>{stopAuto();showPage(page+1)});
   open.addEventListener('click',()=>{stopAuto();large.src=sources[page];large.alt=img.alt;dialog.showModal()});
   close.addEventListener('click',()=>dialog.close());
   dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
   showPage(0);
  }
  bindHistoryListNavigation({items,buttons,list:timeline,panel:clubPanel,onSelect:renderClubItem});
 }
 renderClubHistory()
 const initialControls=historyControls.get(clubPanel);
 if(initialControls)setHistoryToolbar(initialControls);
}
function members(){
 const today=new Date();
 const month=today.getMonth()+1,day=today.getDate();
 const winterOpen=month>=10||month<4||(month===4&&day<15);$('#app').innerHTML=`<h1 class="page-title">Members area</h1><div class="members-layout"><div class="members-main"><details class="card training-season" ${winterOpen?'open':''}><summary>Winter training schedules</summary><div class="training-season-content"><section aria-labelledby="junior-training-title"><h3 id="junior-training-title">Junior training</h3><div class="scroll"><table class="training-table"><caption class="sr-only">Junior winter training schedule</caption><thead><tr><th scope="col">Age group</th><th scope="col">Venue</th><th scope="col">Time</th><th scope="col">Dates</th></tr></thead><tbody><tr><th scope="row">U6/7</th><td rowspan="2">Holmewood House</td><td>13:00–14:00</td><td rowspan="2">24th, 31st Jan; 7th, 14th, 21st, 28th Feb; 14th, 21st Mar</td></tr><tr><th scope="row">U8/9/10</th><td>14:00–15:00</td></tr><tr><th scope="row">Transition</th><td rowspan="3">The Judd School</td><td>14:00–15:00</td><td rowspan="3">1st, 15th, 29th Nov; 13th Dec; 10th, 17th, 24th, 31st Jan; 7th, 14th, 21st, 28th Feb; 7th, 14th, 21st Mar</td></tr><tr><th scope="row">U11</th><td>14:00–15:00</td></tr><tr><th scope="row">U13s and U15 girls</th><td>15:00–16:00</td></tr></tbody></table></div></section><section class="senior-training" aria-labelledby="senior-training-title"><h3 id="senior-training-title">Senior training</h3><div class="scroll"><table class="training-table"><caption class="sr-only">Senior winter training schedule</caption><thead><tr><th scope="col">Group</th><th scope="col">Venue</th><th scope="col">Time</th><th scope="col">Dates</th></tr></thead><tbody><tr><th scope="row">Ladies hardball</th><td>The Judd School</td><td>17:30–18:30</td><td>9th, 23rd Jan; 6th, 20th Feb; 6th, 20th Mar</td></tr><tr><th scope="row">Ladies softball</th><td>The Judd School</td><td>20:00–21:00</td><td>8th, 15th, 22nd Mar</td></tr><tr><th scope="row">U15 boys, invited players and men</th><td>Holmewood House</td><td>19:00–20:30</td><td>15th, 22nd, 29th Jan; 5th, 12th, 19th, 26th Feb; 5th, 12th, 19th, 26th Mar; 2nd, 9th, 16th Apr</td></tr></tbody></table></div></section></div></details>
<details class="card training-season" ${winterOpen?'':'open'}><summary>Summer training schedules</summary><div class="training-season-content"><section><h3>Junior training</h3><div class="scroll"><table class="training-table"><caption class="sr-only">Junior summer training schedule</caption><thead><tr><th scope="col">Age group</th><th scope="col">Venue</th><th scope="col">Time</th><th scope="col">Dates</th></tr></thead><tbody><tr><th scope="row">U6/7</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">U8/9/10</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">Transition</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">U11</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">U13s and U15 girls</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr></tbody></table></div></section><section class="senior-training"><h3>Senior training</h3><div class="scroll"><table class="training-table"><caption class="sr-only">Senior summer training schedule</caption><thead><tr><th scope="col">Group</th><th scope="col">Venue</th><th scope="col">Time</th><th scope="col">Dates</th></tr></thead><tbody><tr><th scope="row">Ladies hardball</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">Ladies softball</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr><tr><th scope="row">U15 boys, invited players and men</th><td>Penshurst Park Cricket Club</td><td></td><td></td></tr></tbody></table></div></section></div></details><section class="card" aria-labelledby="club-kit-title"><h2 id="club-kit-title">Club kit</h2><p>Order Penshurst Park Cricket Club match kit from the club shop.</p><p><a class="btn y" href="https://www.mrcrickethockey.com/product-category/club-shop/penshurst-cricket-club/penshurst-cricket-club-match-kit/" target="_blank" rel="noopener noreferrer" title="Open Penshurst Cricket Club match kit shop">Club kit shop ↗</a></p><div class="note">See members WhatsApp channel for Club shop access code.</div><p><b>U15 boy and senior men team players:</b> please have a <a href="https://www.mrcrickethockey.com/product/penshurst-cricket-club-ergo-match-shirt-long-sleeve-navy/" target="_blank" rel="noopener noreferrer">white senior shirt</a>.</p><p><b>U15 girls and senior ladies team players:</b> please have a <a href="https://www.mrcrickethockey.com/product/penshurst-cricket-club-dual-ladies-bespoke-hardball-match-shirt/" target="_blank" rel="noopener noreferrer">blue senior shirt</a>.</p></section>
<section class="card" aria-labelledby="player-development-title"><h2 id="player-development-title">Player development resources</h2><p>Resources for players who want to develop their cricket skills through additional practice and learning. icoachcricket includes games and practices covering batting, bowling, fielding and wicketkeeping, together with technical, tactical, physical and mental areas.</p><p><a class="btn" href="https://icoachcricket.ecb.co.uk/index.php?r=site/index" target="_blank" rel="noopener noreferrer">icoachcricket resources ↗</a> <a class="btn" href="https://www.ecb.co.uk/play/coaching/workshops" target="_blank" rel="noopener noreferrer">ECB player development workshops ↗</a></p></section>
<section class="card" aria-labelledby="coach-training-title"><h2 id="coach-training-title">Coach training</h2><p>Coaches and anyone interested in developing their coaching can use the ECB coaching resources and icoachcricket for ongoing learning, ideas and session support.</p><p><a class="btn" href="https://www.ecb.co.uk/play/coaching/coaches-association" target="_blank" rel="noopener noreferrer">ECB Coaches Association ↗</a> <a class="btn" href="https://icoachcricket.ecb.co.uk/index.php?r=site/login" target="_blank" rel="noopener noreferrer">icoachcricket ↗</a></p></section>
<section class="card" aria-labelledby="umpire-training-title"><h2 id="umpire-training-title">Umpire training</h2><p>The ECB Association of Cricket Officials provides information and development opportunities for cricket officials, including umpires. The ECB also provides umpiring courses for people starting their umpiring journey.</p><p><a class="btn" href="https://www.ecb.co.uk/play/officials/ecb-aco" target="_blank" rel="noopener noreferrer">ECB Association of Cricket Officials ↗</a> <a class="btn" href="https://www.ecb.co.uk/play/officials/courses" target="_blank" rel="noopener noreferrer">ECB umpiring courses ↗</a></p></section>
</div><div class="members-side-stack"><section class="card" aria-labelledby="useful-title"><h2 id="useful-title">Useful links</h2><div class="link-cols">${S.links.filter(g=>g.title!=='Training videos on YouTube').map(g=>`<div><h4>${esc(g.title)}</h4><ul class="link-list">${g.items.map(x=>`<li>${externalLink(x[1],`${esc(x[0])}<span class="external-mark" aria-hidden="true">&nbsp;↗</span>`,{allowed:['https:','mailto:'],rawLabel:true})}${x[2]?`<br><span class="mut">${esc(x[2])}</span>`:''}</li>`).join('')}</ul></div>`).join('')}</div><div class="useful-youtube"><h4>Training videos on YouTube</h4><ul class="link-list">${(S.links.find(g=>g.title==='Training videos on YouTube')?.items||[]).map(x=>`<li>${externalLink(x[1],`${esc(x[0])}<span class="external-mark" aria-hidden="true">&nbsp;↗</span>`,{allowed:['https:','mailto:'],rawLabel:true})}${x[2]?`<br><span class="mut">${esc(x[2])}</span>`:''}</li>`).join('')}</ul></div></section></div></div>`
}
function teams(){
 const contactFallback='To be confirmed after the club elections';
 const coaching=`<details class="teams-group coaching-group"><summary><span>Coaching team</span><span class="teams-count">${COACHING_TEAM.length} coaches</span></summary><div class="coaching-grid">${COACHING_TEAM.map(coach=>{const photo=coach.photo?`<img class="coach-photo" src="${safeAsset(coach.photo)}" loading="lazy" decoding="async" alt="${esc(coach.name)}">`:`<div class="coach-photo-placeholder"><img src="media/club/club-crest.webp" loading="lazy" decoding="async" alt=""><small>Photo to be added</small></div>`;return `<article class="coach-card">${photo}<div class="coach-copy"><h3>${esc(coach.name)}</h3><dl><div><dt>Quals.</dt><dd>${esc(coach.quals)}</dd></div><div><dt>Role(s)</dt><dd>${coach.roles.map(esc).join('<br>')}</dd></div></dl></div></article>`}).join('')}</div></details>`;
 const groups=TEAM_DIRECTORY.map(group=>`<details class="teams-group"><summary><span>${esc(group.group)}</span><span class="teams-count">${group.teams.length} ${group.teams.length===1?'team':'teams'}</span></summary><div class="teams-grid">${group.teams.map(team=>{const photo=team.photo?`<img src="${safeAsset(team.photo)}" loading="lazy" decoding="async" alt="${esc(team.name)} team photograph">`:`<div class="team-photo-placeholder"><img src="media/club/club-crest.webp" loading="lazy" decoding="async" alt="Penshurst Park Cricket Club crest"><small>Team photo will be added</small></div>`;const contact=team.contact||contactFallback;const whatsapp=team.whatsapp?`<a class="btn team-whatsapp" href="${safeHref(team.whatsapp)}" target="_blank" rel="noopener noreferrer">Contact on WhatsApp ↗</a>`:`<span class="team-contact-pending">WhatsApp link will be added</span>`;return `<article class="team-directory-card">${photo}<div class="team-directory-copy"><h3>${esc(team.name)}</h3><dl><div><dt>Current league</dt><dd>${esc(team.league||'To be confirmed')}</dd></div><div><dt>Contact</dt><dd>${esc(contact)}</dd></div></dl>${whatsapp}</div></article>`}).join('')}</div></details>`).join('');
 $('#app').innerHTML=`<h1 class="page-title">Our teams</h1><p class="teams-intro">Choose a section to view our coaching or playing teams.</p><section class="teams-directory" aria-label="Penshurst Park Cricket Club teams">${coaching}${groups}</section><section class="card teams-play-cricket" aria-labelledby="play-cricket-teams-title"><h2 id="play-cricket-teams-title">Fixtures, results and statistics</h2><p>Visit Play-Cricket for published team fixtures, results, tables and player statistics.</p><a class="btn y" href="https://penshurstpark.play-cricket.com/Teams" target="_blank" rel="noopener noreferrer">View PPCC teams on Play-Cricket ↗</a></section>`;
 document.querySelectorAll('.teams-group').forEach(section=>{section.open=false;section.removeAttribute('open')});
}

function join(){$('#app').innerHTML=`<h1 class="page-title">Join us</h1><div class="card"><a class="btn y" href="${safeHref(CFG.form)}" target="_blank" rel="noopener noreferrer">Register as a new member</a> <a class="btn" href="${safeHref(CFG.taster)}" target="_blank" rel="noopener noreferrer">Trial session registration</a> <a class="btn" href="${safeHref(CFG.camp)}" target="_blank" rel="noopener noreferrer">Summer camp registration</a></div><section class="card cricketer-exchange" aria-labelledby="cricketer-exchange-title"><img class="cricketer-exchange-logo" src="media/club/cricketer-exchange.webp" alt="Cricketer Exchange"><div><h2 id="cricketer-exchange-title">Cricketer Exchange</h2><a class="btn y" href="https://cricketerexchange.com/club/penshurst-park-cricket-club" target="_blank" rel="noopener noreferrer">View Penshurst Park CC on Cricketer Exchange ↗</a></div></section><div class="join-posters"><section class="poster-card"><h2>Recruitment poster</h2><img id="poster2026" loading="lazy" decoding="async" src="media/posters/recruitment-poster.webp" alt="Penshurst Park recruitment poster 2026"><div class="poster-actions"><button type="button" class="y" data-save-poster="poster2026" data-filename="Penshurst-Park-Recruitment-2026.webp">Save poster</button><button type="button" data-print-poster="poster2026">Send to printer</button></div></section><section class="poster-card"><h2>Youth recruitment poster</h2><img id="poster2027" loading="lazy" decoding="async" src="media/posters/youth-recruitment-poster.webp" alt="Penshurst Park youth recruitment poster 2027"><div class="poster-actions"><button type="button" class="y" data-save-poster="poster2027" data-filename="Penshurst-Park-Youth-Recruitment-2027.webp">Save poster</button><button type="button" data-print-poster="poster2027">Send to printer</button></div></section></div>`;initPosterActions()}
function initPosterActions(){
 document.querySelectorAll('[data-save-poster]').forEach(b=>b.addEventListener('click',()=>{const img=document.getElementById(b.dataset.savePoster);if(!img)return;const a=document.createElement('a');a.href=img.src;a.download=b.dataset.filename||'poster.webp';document.body.appendChild(a);a.click();a.remove()}));
 document.querySelectorAll('[data-print-poster]').forEach(b=>b.addEventListener('click',()=>{
  const img=document.getElementById(b.dataset.printPoster);
  if(!img)return;
  const frame=document.createElement('iframe');
  frame.title='Poster print view';
  frame.setAttribute('aria-hidden','true');
  frame.style.position='fixed';
  frame.style.width='1px';
  frame.style.height='1px';
  frame.style.right='0';
  frame.style.bottom='0';
  frame.style.border='0';
  frame.style.opacity='0';
  document.body.appendChild(frame);
  const doc=frame.contentDocument;
  doc.open();
  doc.write('<!doctype html><html><head><title>Print poster</title><style>@page{margin:10mm}html,body{margin:0;width:100%;height:100%}body{display:flex;align-items:center;justify-content:center}img{display:block;max-width:100%;max-height:100vh;object-fit:contain}</style></head><body><img id="print-image" src="'+img.src+'" alt="Poster"></body></html>');
  doc.close();
  const printImage=doc.getElementById('print-image');
  const printAndRemove=()=>{try{frame.contentWindow.focus();frame.contentWindow.print()}finally{setTimeout(()=>frame.remove(),1000)}};
  if(printImage.complete)printAndRemove();else printImage.addEventListener('load',printAndRemove,{once:true});
 }))
}
function fundraising(){$('#app').innerHTML=`<h1 class="page-title">Fundraising</h1><section class="card"><p>The fundraising committee welcomes members, suggestions and contributions. We will shortly be raising funds towards some major projects, including the extension of our fabulous clubhouse.</p></section><section class="card fundraising-sponsor" aria-labelledby="sponsor-title"><h2 id="sponsor-title">Join as a Sponsor</h2><p>Interested in supporting Penshurst Park Cricket Club? Get in touch to discuss sponsorship opportunities.</p><p><a class="btn y" href="mailto:jake_cheesman@yahoo.com?subject=Becoming%20a%20sponsor%20of%20PPCC">Join as a Sponsor</a></p></section><section class="card"><section aria-labelledby="easyfundraising-title"><h2 id="easyfundraising-title">Easyfundraising</h2><p>Our easyfundraising page is available all year round and can help make some funds for the club. It can be used to turn everyday online shopping into FREE donations when you use it to shop, with over 8,000 retailers such as eBay, John Lewis &amp; Partners, Argos, ASOS and Tesco.</p><p>Register here and we'll get an extra £5 when you reach your first £5 in donations:</p><a class="btn y" href="https://www.easyfundraising.org.uk/support-a-good-cause/step-1/?invite=ZI7EXX&amp;referral-campaign=c2s&amp;utm_campaign=web-referral&amp;utm_medium=referral&amp;utm_source=whatsapp&amp;char=186585" target="_blank" rel="noopener noreferrer">Register with Easyfundraising ↗</a></section></section>`}
function admin(){
 $('#app').innerHTML=`<h1 class="page-title">Admin maintenance</h1><div class="note"><b>No personal data is collected or stored.</b> Permanent club content is stored directly in <code>app.js</code>. The only thing the browser remembers is a temporary seasonal-theme preview, which is cleared when the tab or browser is closed.</div><div class="card"><h3>How to update the site</h3><ol><li>Open <code>app.js</code> in a text editor.</li><li>Find <code>CLUB_DATA</code> to update recent/upcoming events, the history timeline or the Useful links.</li><li>Find <code>CFG</code> to update club links, contact details, registration forms and sponsors.</li><li>Save the file and republish the site to replace the previous version.</li></ol><p class="mut">Fixtures, results and selections are handled in the external apps. The Booking and Availability/Selection links remain placeholders until those services are ready. Play-Cricket remains an external link only and is not used as a data source.</p></div>`;
}
const SOCIAL_ICONS={
 Facebook:'<svg class="social-svg social-facebook" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#1877F2"/><path fill="#fff" d="M27.2 42V27.1h5l.8-5.8h-5.8v-3.7c0-1.7.5-2.8 2.9-2.8h3.1V9.6c-.5-.1-2.4-.2-4.6-.2-4.6 0-7.7 2.8-7.7 7.9v4.4h-5.2v5.8h5.2V42h6.3Z"/></svg>',
 Instagram:'<svg class="social-svg social-instagram" viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="igDesktopGradient" cx="30%" cy="108%" r="115%"><stop offset="0" stop-color="#FFD600"/><stop offset=".28" stop-color="#FF7A00"/><stop offset=".52" stop-color="#FF0169"/><stop offset=".76" stop-color="#D300C5"/><stop offset="1" stop-color="#7638FA"/></radialGradient></defs><circle cx="24" cy="24" r="23" fill="url(#igDesktopGradient)"/><rect x="13" y="13" width="22" height="22" rx="7" fill="none" stroke="#fff" stroke-width="3.2"/><circle cx="24" cy="24" r="5.5" fill="none" stroke="#fff" stroke-width="3.2"/><circle cx="31.4" cy="16.8" r="1.9" fill="#fff"/></svg>',
 YouTube:'<svg class="social-svg social-youtube" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#FF0000"/><rect x="11" y="16" width="26" height="17" rx="5" fill="#fff"/><path fill="#FF0000" d="M21 20.3 29.2 24 21 27.7Z"/></svg>'
};
$('#soc').innerHTML=CFG.social.map(s=>{const name=s[0],url=s[1],icon=SOCIAL_ICONS[name]||esc(name);return externalLink(url,`${icon}<span class="sr-only">${esc(name)}</span>`,{className:'btn social-btn',title:`Open ${name}`,ariaLabel:`Open ${name} (opens in a new tab)`,rawLabel:true})}).join('');
if(CFG.sponsors.length){$('#sponsorList').innerHTML=CFG.sponsors.map(x=>`<li><a href="${safeHref(x[1],['https:','mailto:'])}" target="_blank" rel="noopener noreferrer">${x[2]?`<img src="${safeAsset(x[2])}" loading="lazy" decoding="async" alt="${esc(x[0])}">`:esc(x[0])}</a></li>`).join('');$('#sponsors').hidden=false}
route();

// Discourage casual saving of club photographs while leaving logos/posters unaffected.
document.addEventListener('contextmenu',e=>{
 const img=e.target.closest('img');
 if(!img)return;
 const src=img.getAttribute('src')||'';
 if(src.startsWith('media/history/')||src.startsWith('media/teams/')||img.closest('.event-media'))e.preventDefault();
});
document.addEventListener('dragstart',e=>{
 const img=e.target.closest('img');
 if(!img)return;
 const src=img.getAttribute('src')||'';
 if(src.startsWith('media/history/')||src.startsWith('media/teams/')||img.closest('.event-media'))e.preventDefault();
});

function setupChristmasSnow(){
  const hero=document.querySelector('.hero');
  if(!hero||hero.querySelector('.christmas-snow'))return;
  const layer=document.createElement('div');layer.className='christmas-snow';layer.setAttribute('aria-hidden','true');
  const glyphs=['❄','❅','❆'];
  for(let i=0;i<42;i++){
    const f=document.createElement('span');f.className='christmas-flake';f.textContent=glyphs[i%3];
    f.style.setProperty('--x',`${(i*37)%101}%`);
    f.style.setProperty('--size',`${9+(i*7)%11}px`);
    f.style.setProperty('--dur',`${5.4+(i%8)*.72}s`);
    f.style.setProperty('--delay',`${-(i%13)*.63}s`);
    f.style.setProperty('--drift',`${-22+(i*19)%45}px`);
    f.style.setProperty('--op',`${.48+(i%5)*.11}`);
    layer.appendChild(f);
  }
  hero.appendChild(layer);
}
function setSeasonalPanelRoles(){document.querySelectorAll('.follow').forEach(x=>x.classList.add('seasonal-art-panel'));}
function refreshChristmasVisuals(){
  const active=document.documentElement.classList.contains('christmas-mode');
  const existing=document.querySelector('.christmas-snow');
  if(active){setupChristmasSnow();}
  else if(existing){existing.remove();}
}

window.addEventListener('ppcc:christmas',()=>{setSeasonalPanelRoles();refreshChristmasVisuals()});


function setupEasterChicks(){
 const hero=document.querySelector('.hero');
 if(!hero)return;
 const old=hero.querySelector('.easter-chicks');
 if(!document.documentElement.classList.contains('easter-mode')){if(old)old.remove();return}
 if(old)return;
 const layer=document.createElement('div');layer.className='easter-chicks';layer.setAttribute('aria-hidden','true');
 for(let i=0;i<16;i++){
  const chick=document.createElement('span');chick.className='easter-chick';
  chick.style.setProperty('--x',`${3+(i*29)%94}%`);
  chick.style.setProperty('--size',`${22+(i*7)%13}px`);
  chick.style.setProperty('--dur',`${10+(i%7)*1.35}s`);
  chick.style.setProperty('--delay',`${-(i%11)*1.1}s`);
  chick.style.setProperty('--drift',`${-55+(i*23)%111}px`);
  chick.style.setProperty('--sway',`${-16+(i*17)%33}px`);
  chick.style.setProperty('--frame',`${i%4}`);
  layer.appendChild(chick);
 }
 hero.appendChild(layer);
}
function refreshEasterVisuals(){setupEasterChicks()}



function setupHalloweenSpiders(){
 const hero=document.querySelector('.hero'); if(!hero)return;
 const old=hero.querySelector('.halloween-spiders');
 if(!document.documentElement.classList.contains('halloween-mode')){if(old)old.remove();return}
 if(old)return;
 const layer=document.createElement('div');layer.className='halloween-spiders';layer.setAttribute('aria-hidden','true');
 for(let i=0;i<10;i++){
  const wrap=document.createElement('span');wrap.className='halloween-spider-drop';
  wrap.style.setProperty('--x',`${5+(i*31)%90}%`);wrap.style.setProperty('--size',`${18+(i*5)%10}px`);
  wrap.style.setProperty('--dur',`${9+(i%6)*1.4}s`);wrap.style.setProperty('--delay',`${-(i%8)*1.35}s`);
  wrap.style.setProperty('--run',`${i%2?45:-45}px`);
  const thread=document.createElement('i');thread.className='spider-thread';
  const spider=document.createElement('b');spider.className='spider-body';wrap.append(thread,spider);layer.appendChild(wrap);
 }
 hero.appendChild(layer);
}
function refreshHalloweenVisuals(){setupHalloweenSpiders()}



function wireSeasonCycleTarget(target){
 if(!target||target.dataset.seasonCycleReady==='true')return;
 target.dataset.seasonCycleReady='true';
 if(target.tagName!=='BUTTON'){target.setAttribute('role','button');target.setAttribute('tabindex','0')}
 target.setAttribute('aria-label','Next seasonal preview');
 const activate=e=>{if(e.type==='keydown'&&!['Enter',' '].includes(e.key))return;if(e.type==='keydown')e.preventDefault();window.PPCCSeason?.next()};
 target.addEventListener('click',activate);target.addEventListener('keydown',activate);
}
function wireSeasonCycleTargets(){
 wireSeasonCycleTarget(document.querySelector('.hero-ball-grass-pink'));
 wireSeasonCycleTarget(document.querySelector('.seasonal-hero-objects .seasonal-left'));
}
function setupSeasonalHeroObjects(){
 const hero=document.querySelector('.hero'); if(!hero)return;
 let layer=hero.querySelector('.seasonal-hero-objects');
 const mode=document.documentElement.classList.contains('christmas-mode')?'christmas':document.documentElement.classList.contains('easter-mode')?'easter':document.documentElement.classList.contains('halloween-mode')?'halloween':'normal';
 if(mode==='normal'){if(layer)layer.remove();return}
 if(!layer){layer=document.createElement('div');layer.className='seasonal-hero-objects';layer.innerHTML='<button type="button" class="seasonal-object seasonal-left" aria-label="Next seasonal preview"></button><span class="seasonal-object seasonal-right" aria-hidden="true"></span>';hero.appendChild(layer)}
 layer.dataset.season=mode;wireSeasonCycleTargets();
}
document.addEventListener('DOMContentLoaded',()=>{setSeasonalPanelRoles();refreshChristmasVisuals();refreshEasterVisuals();refreshHalloweenVisuals();setupSeasonalHeroObjects()});
window.addEventListener('ppcc:season',()=>{
 refreshEasterVisuals();
 refreshHalloweenVisuals();
 setupSeasonalHeroObjects();
});

