/*
 * PENSHURST PARK CC - SITE DATA
 * Edit club content here (events, links, sponsors, honours, teams, coaches).
 * Page logic and seasonal effects live in app.js, so routine updates never touch them.
 * This file is loaded before app.js (see index.html); its values are shared as globals.
 * After editing, republish the site. Cache-busting is stamped automatically on deploy.
 */
// ===== CONFIG: replace these with real values =====
const CFG={w3w:'https://what3words.com/crisp.dates.daily',
 form:'https://forms.cloud.microsoft/r/4ELsii0BbM',
 taster:'https://forms.cloud.microsoft/r/KKpWD1TPC1',camp:'https://forms.cloud.microsoft/r/3DTM6zih0w',
 /* Team photos by season, for History > Team history. The newest season is held back until a later season is added; current photos for the Our teams page are set in TEAM_DIRECTORY below. */
 teamPhotos:[
    {image:'media/teams/2021-saturday-2nd-xi.webp',caption:'2021 Saturday 2nd XI win Division 6 and are promoted to Division 5',season:2021},  
    {image:'media/teams/2026-saturday-1st-xi.webp',caption:'Saturday 1st XI 2026',season:2026},  
  {image:'media/teams/2026-ladies-softball-team.webp',caption:'Ladies softball team 2026',season:2026},
  {image:'media/teams/2026-ladies-1st-xi.webp',caption:'Ladies 1st XI 2026',season:2026},
  {image:'media/teams/2026-sunday-1st-xi.webp',caption:'Sunday 1st XI 2026',season:2026},
  {image:'media/teams/2026-sunday-2nd-xi.webp',caption:'Sunday 2nd XI 2026',season:2026},
  {image:'media/teams/2026-midweek-friendly-xi.webp',caption:'Midweek Friendly XI 2026',season:2026},
  {image:'media/teams/2026-u13-girls-team.webp',caption:'2026 U13 Girls Team',season:2026},
  {image:'media/teams/2026-u11-girls-team.webp',caption:'2026 U11 Girls Team',season:2026},
  {image:'media/teams/2026-u11-boys-team.webp',caption:'2026 U11A Boys Team',season:2026},
  {image:'media/teams/2026-u11b-boys-team.webp',caption:'2026 U11B Boys Team',season:2026},
  {image:'media/teams/2024-u13-girls-kent-champions.webp',caption:'2024 U13 Girls Kent Champions',season:2024},
  {image:'media/teams/2024-ladies-softball-team-lords.webp',caption:"2024 Ladies Softball team go to Lord's",season:2024},
  {image:'media/teams/2023-touring-side-boys-go-dutch.webp',caption:'2023 Touring side - Boys go Dutch',season:2023},
  {image:'media/teams/2023-ladies-softball-three-time-winners.webp',caption:'Ladies Softball three-time winners - 2021, 2022 and 2023',season:2023},
  {image:'media/teams/2022-ladies-softball-two-time-winners.webp',caption:'Ladies Softball two-time winners - 2021 and 2022',season:2022},
  {image:'media/teams/2022-ladies-softball-team.webp',caption:'2022 Ladies Softball team',season:2022},
  {image:'media/teams/2021-ladies-softball-kent-winners.webp',caption:'Ladies Softball Kent Winners 2021',season:2021},
  {image:'media/teams/2021-u9-softball-kent-finals-beckenham.webp',caption:'U9 Softball - Kent Finals Day at Beckenham - 4th place',season:2021},
  {image:'media/teams/1996-presidents-xi-v-penshurst-park-xi.webp',caption:"1996 President's XI v Penshurst Park XI",season:1996}
 ],
 /* sponsors = [['Sponsor name','https://sponsor-website','sponsors/logo.png'], ...] (logo optional; the Sponsors footer stays hidden until at least one is added). */
 sponsors:[['Sevenoaks Window Cleaning Ltd','https://sevenoaks-cleaning.co.uk','media/sponsors/sevenoaks-window-cleaning.webp'],['Making Scents Dog Training','https://makingscentsdogtraining.co.uk/','media/sponsors/making-scents-dog-training.webp'],['Amherst Consultancy','https://www.amherstaccountancy.co.uk','media/sponsors/amherst-consultancy.webp'],['Holme Run Fitness','https://www.holmerunfitness.com','media/sponsors/holme-run-fitness.webp'],['NSJ Joinery','https://www.nsjjoinery.co.uk','media/sponsors/nsj-joinery.webp'],['Estate and Field','https://www.estateandfield.co.uk','media/sponsors/estate-and-field.webp'],['Kent Heritage Works','https://www.kentheritageworks.uk','media/sponsors/kent-heritage-works.webp'],['Penshurst Fuels','https://penshurstfuels.com','media/sponsors/penshurst-fuels.webp'],['Kewell Converters','https://www.kewell-converters.co.uk','media/sponsors/kewell-converters.webp'],['The Leicester Arms','https://www.theleicesterarmspenshurst.co.uk/','media/sponsors/the-leicester-arms.webp'],['JMO Garden Services','mailto:jake_cheesman@yahoo.com','media/sponsors/jmo-garden-services.webp'],['Penshurst Fine Foods','https://www.penshurstfinefoods.co.uk/','media/sponsors/penshurst-fine-foods.webp']],
 /* booking = address of the separate booking app (blank = shows 'coming soon'). */
 booking:'',
 phone:'0791 7730761',social:[['Facebook','https://www.facebook.com/PenshurstPark'],['Instagram','https://www.instagram.com/penshurstparkcc/'],['YouTube','https://www.youtube.com/@PPCC-Cam']],email:'jake_cheesman@yahoo.com',mapQ:'Penshurst+Park+Cricket+Club+TN11+8DH'};
// ===== CLUB DATA: edit these entries in this file, then republish =====
const CLUB_DATA={
 ev:[
  {date:'2026-12-13',time:'18:00',title:'2026 Christmas Raffle Results',detail:'',photo:'media/events/christmas-raffle-results-2026.webp'},
  {date:'2026-12-03',time:'',title:'Batting demonstration Episode 1. Missing the straight ball.',detail:'',photo:'media/events/2026-12-03-batting-demonstration-episode-1-missing-the-straight-ball.webp'},
  {date:'2026-11-14',time:'',title:'Winter training',detail:'',photo:'media/events/winter-training-2026.webp'},
  {date:'2026-10-03',time:'18:00',title:'2026 Club dinner and awards',detail:'Venue: Penshurst Place',photo:'media/events/club-dinner-awards-2026.webp'},
  {date:'2027-01-07',time:'19:30',title:'2027 Club AGM',detail:'Venue: The Leicester Arms'},
  {date:'2027-02-06',time:'18:30',title:'2027 Club quiz',detail:'Venue: Penshurst Village Hall',url:'https://wa.me/447917730761?text=I%20would%20like%20to%20book%20a%20table%20for%20a%20quiz%20team%20on%20the%206th%20Feb.%20Our%20team%20has%206%20members%20and%20our%20Team%20name%20is%3A',action:'Book a quiz table on WhatsApp',photo:'media/events/quiz-night.webp'}
 ],
history:[
  ['1719','An illustration records Penshurst cricketers practising their bowling in 1719.','media/history/1719.webp'],
  ['1723','Penshurst Park Cricket Club traces its foundation to 1723, the date carried on the club crest.','media/history/1723-club-crest.webp'],
  ['1724','On Monday, 10 August 1724, a match described in a contemporary diary as "a great cricket match" featured the combined parishes of Penshurst, Tonbridge and Wadhurst against Dartford. This is recorded as the first known match associated with Penshurst Park.'],
  ['1728',"In 1728, Edwin Stead's XI played two matches at Penshurst Park against Sussex-backed sides. A return match against the XI of Charles Lennox, 2nd Duke of Richmond (Pictured), was followed by a match against Sir William Gage's XI, which Stead's XI won by seven runs for a stake of 50 guineas.",'media/history/1728-charles-lennox.webp'],
  ['1729',"On 28 August 1729, Edwin Stead's XI played the team of Sir William Gage (Pictured) at Penshurst Park for a stake of 100 guineas. Gage's XI achieved what is believed to be the earliest known innings victory in cricket.",'media/history/1729-sir-william-gage.webp'],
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
  ['1974','1974 Kent County v Whitbread Wanderers at Penshurst Park',['media/history/1974-kent-county-whitbread-wanderers-team-photo.webp','media/history/1974-kent-county-whitbread-wanderers-1.webp','media/history/1974-kent-county-whitbread-wanderers-2.webp']],
  ['1984','Penshurst CC and Linton Park CC, September 1984.','media/history/1984-penshurst-linton-park.webp'],
  ['1992',"Celebrity cricket match in aid of the Royal Marsdens Children's Cancer Fund. Batsman Roger Daltry. Bowler Bill Wyman. 16th August 1992",'media/history/1992-celebrity-cricket-royal-marsden.webp'],
  ['1993','Penshurst Park XI v The Presidents XI, 19th June 1993.','media/history/1993-penshurst-park-xi-v-presidents-xi.webp'],
  ['1996','Club begins unbroken spell in the top division of the Kent Village Cricket League.','media/history/1996-kent-county-village-league.webp'],
  ['1996 | Division One winners','Penshurst Park CC won Division One of the Kent Village Cricket League in 1996.','media/history/1996-kent-county-village-league-div1-winners.webp'],
  ['2012–2014','The Senior 1st XI won three consecutive league titles between 2012 and 2014.','media/history/2012-2014-kent-county-village-league-winners.webp'],
  ['2019','Singapore CC touring side v Penshurst Park. Ladies and junior cricket (re)introduced; junior section grows from 32 to c. 90.','media/history/2019.webp'],
  ['2021','Penshurst Park CC 2nd XI won Division 6 of the Kent Village Cricket League in 2021.','media/history/2021-kent-county-village-league-div6-winners.webp'],
  ['2022','Jake Cheesman received the Kent Cricket Innovators Award.','media/history/2022-kent-cricket-innovators-award.webp'],
  ['2023',"The women’s softball team won its third consecutive Kent Women’s Softball League title, with Penshurst Park hosting Finals Day.",'media/teams/2023-ladies-softball-three-time-winners.webp'],
  ['2023 | Division 2 runners-up','Penshurst Park CC finished as runners-up in Division 2 of the Kent Village Cricket League in 2023.','media/history/2023-kent-county-village-league-div2-runners-up.webp'],
  ['2023 | Women’s Club Indoor Softball Festival winners','Penshurst Park CC won the Kent Cricket Women’s Club Indoor Softball Festival in 2023.','media/history/2023-kent-cricket-womens-club-indoor-festival-winners.webp'],
  ['2024 | 300th anniversary',"The club celebrated the 300th anniversary of the first known match associated with Penshurst Park with a week of events and a 25-over match between a President's XI and a Penshurst Park XI.",'media/history/2024-presidents-day.webp'],
    ['2024 | Net 1','The club’s first permanent practice net, Net 1, was officially opened by Russell Hammond, whose father, George Hammond, was a long-standing club chairman.','media/history/2024-net-1-opening.webp'],
  ['2024 | Division 4 West winners','Penshurst Park CC Sunday 1st XI won Division 4 West of the Kent Village Cricket League in 2024.','media/history/2024-kent-village-league-div4-west-winners.webp'],
  ['2024 | Under 13 Girls Club: The Eighty winners','Penshurst Park CC Under 13 Girls won The Eighty (Under 13 Girls Club) in 2024.',['media/teams/2024-u13-girls-kent-champions.webp','media/history/2024-u13-girls-club-the-eighty-winners.webp']],
  ['2025',"Great Estates from Above: a film crew visits the estate on President's Match Day.",'media/history/2025-great-estates-from-above.webp','https://www.channel4.com/programmes/great-estates-from-above/on-demand/77687-003','Watch on Channel 4'],
  ['2026',"The Women’s 1st XI won the Kent Women’s Championship title.",'media/teams/2026-ladies-1st-xi.webp'],
  ['2026 | Division Three West winners','Penshurst Park CC Sunday 1st XI won Division Three West of the Kent Village Cricket League in 2026.','media/history/2026-kent-village-league-div3-west-winners.webp']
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
1873: 8-10 H. Draper; 6-32 Hon. H. Hardinge; 6-0 Hon. P. Sidney; 6-0 W. Chandler
1874: 7-0 Hon. H. Hardinge; 5-0 Wickham; 5-0 C.M. Kemp
1875: 9-24 C. Cutcliffe; 7-20 W. Draper; 6-0 Hon. A. Sidney; 5-31 G. Crouch; 5-0 H. Draper; 5-0 Hon. H. Hardinge; 5-0 H. Taylor
1876: 8-0 E.H. Hills; 5-14 H. Draper; 5-15 G. Crouch; 5-0 Hon. H. Hardinge
1881: 9-28 A. Towner; 5-0 H. Day; 5-0 C. Draper; 5-0 W. Ingram
1882: 6-9 C. Priestman; 6-0 C. Draper; 5-0 R. Towner; 5-0 A. Towner
1883: 7-45 H. Day; 5-8 S. Martin; 5-9 R. Moore; 5-0 R. Towner
1884: 6-19 A. Towner; 5-17 H. Foster; 5-24 W. Duke; 5-30 T. Duke; 5-42 W. Draper
1885: 6-8 C. Pocock; 6-31 T. Pawley; 5-26 A. Towner
1886: 8-14 C. Pocock; 6-16 A. Ingram; 6-29 H. Pocock
1887: 8-7 W. Towner; 7-21 J.S. Hall
1891: 7-19 B. Foreman; 6-0 W. Draper; 6-0 C.S. Williams
1892: 7-18 W. Towner; 6-18 W. Kendall; 6-19 E. Baker; 5-27 J. Atkinson
1893: 9-14 E. Baker; 7-16 A. Foreman; 6-12 W. Towner; 5-34 S. Dawn
1894: 8-30 E. Baker; 6-15 G. Moon; 6-35 E. Warner; 5-11 J.M. Farrington
1895: 9-40 E. Baker; 6-51 A. Foreman; 5-13 J.D. Broad; 5-43 E. Warner
1896: 8-32 E. Baker; 7-17 A. Foreman; 7-51 H. Parkinson; 6-22 H. Constable; 5-65 J. Kersley
1897: 9-27 E. Baker; 6-7 A. Page; 6-54 C. Pocock; 5-39 G. Moon; 5-57 F. Butcher
1898: 7-7 O. Page; 7-47 R. Baggellay; 6-22 E. Baker; 5-12 W. Towner; 5-19 J. Draper; 5-22 L. Yeoman
1899: 8-23 E. Baker; 7-15 F. Butcher; 6-34 A. Page; 5-19 A. Crouch
1900: 7-32 J. Kersley; 6-17 J. Pocock; 6-42 H. Pinchney; 6-46 G. Moon; 5-25 O. Page; 5-41 E. Baker
1901: 7-35 G. Moon; 6-45 H. Pinchney; 5-4 J. Pocock; 5-5 E. Baker; 5-41 G. Mason; 5-0 W. Moon
1902: 6-28 E. Baker; 5-22 G. Moon; 5-47 J. Pocock
1904: 7-19 H. Baker; 7-35 G. Moon; 7-47 S. Burchett; 5-15 E. Baker; 5-16 H. Maddocks; 5-81 G. Ringham
1905: 7-25 G. Moon; 6-33 J. Pocock; 6-36 R. Mausen; 5-5 G. Ringham; 5-16 E. Baker; 5-26 S. Burchett
1906: 9-24 H. Baker; 9-26 G. Moon; 7-42 A. Drummond; 6-16 F. Eade; 5-14 E. Baker
1907: 8-27 E. Baker
1912: 7-34 A. Crouch; 7-0 A. Warner; 7-0 G. Ringham; 6-18 G. Drummond; 5-25 R. Yeoman; 5-65 G. Faircloth
1922: 7-14 T. Turner; 7-21 J. Stubbings; 6-9 W. Taylor; 5-3 W. Turner; 5-5 F. Smith; 5-7 G. Smith; 5-25 T. Hartridge; 5-27 H. Herbert; 5-44 F. Wiles
1924: 7-14 J. Turner; 7-16 W. Towner; 6-14 S. Stacey; 5-13 L. Waddington; 5-20 C. Scott
1925: 8-36 S. Stacey; 6-9 A. Gregsby; 6-29 F. Coulstock; 5-13 J. Pocock; 5-27 W. Towner
1926: 6-20 L. Goater; 6-29 S. Stacey; 5-10 W. Fenner; 5-23 J. Pocock; 5-30 R. Chandler
1928: 8-17 J. Pocock; 6-26 S. Stacey; 6-32 F. Coulstock; 5-36 W. Towner
1929: 8-24 S. Stacey; 6-17 C. Chapman; 6-21 C. Dawes; 6-30 L. Goater; 5-12 A. Edwards; 5-14 W. Towner; 5-18 T. Simmons
1933: 10-21 W. Towner; 7-28 Eddie Meade; 7-52 K. Little; 6-38 F. Coulstock; 6-40 L. Goater; 5-15 H. Wright; 5-38 S. Stacey
1934: 7-16 K. Little; 7-36 W. Ashley; 7-39 Eddie Meade; 6-15 F. Coulstock; 6-16 D. Goodwin; 6-28 Orpea; 6-35 E. Orpin; 6-36 S. Stacey; 6-42 W. Towner; 5-29 E. Wood
1935: 8-19 E. Wood; 8-32 K. Harman; 6-18 F. Coulstock; 6-28 L. Goater; 6-29 C. Theobald; 6-59 D. Goodwin; 5-22 W. Towner; 5-66 C. Hake
1936: 6-11 Eddie Meade; 6-15 S. Stacey; 6-16 F. Coulstock; 5-3 L. Goater; 5-22 H. Pawson; 5-26 C. Hake; 5-53 P. Goates
1937: 8-10 D. Goodwin; 8-22 Eddie Meade; 7-26 F. Coulstock; 6-25 Bush
1938: 8-25 Eddie Meade; 8-60 F. Coulstock; 7-48 S. Stacey; 6-9 R. Hawkins; 6-43 L. Goater; 6-48 R. Phillips; 5-32 D. Goodwin
1939: 5-138 P. Kann
1940: 5-47 L. Goater
1941: 6-22 F. Coulstock
1947: 8-31 F. Coulstock; 7-10 R. Fredericks; 7-16 P. Du Buisson; 7-27 W. Fuller; 5-18 Eddie Meade; 5-86 J. Latter
1948: 6-28 F. Coulstock; 5-3 J. Coulstock; 5-11 A. Hazeldine; 5-32 Valentine Du Buisson; 5-37 Eddie Meade
1950: 8-50 Eddie Meade; 6-19 H. Hunter; 6-24 D. Tolhurst; 6-28 F. Coulstock; 6-65 W. Fuller; 5-29 R. Stapley; 5-53 R. Fredericks
1952: 7-26 Eddie Meade; 7-29 J. Fitzjohn; 5-9 Herbert Hunter; 5-18 F. Coulstock; 5-26 R. Dixon; 5-27 W. Fuller
1953: 5-16 Eddie Meade
1954: 5-21 Eddie Meade
1956: 7-22 Eddie Meade; 6-20 Valentine Du Buisson
1957: 7-14 Eddie Meade
1959: 6-27 Herbert Hunter
1960: 5-31 Eddie Meade
1962: 5-22 V. Freeman; 5-27 Eddie Meade; 5-34 Valentine Du Buisson
1964: 7-35 Ken Watters; 6-69 Herbert Hunter; 5-31 L. Grayland; 5-36 Valentine Du Buisson; 5-44 J. Lambert; 5-50 S. Humphrey
1965: 8-43 A. Hill; 6-15 Herbert Hunter; 5-13 J. Carswell; 5-16 J. Lambert; 5-24 Ken Watters; 5-28 V. Freeman
1966: 7-45 Herbert Hunter
1967: 7-12 R. Marlow; 7-22 A. Hill; 6-38 L. Grayland; 6-80 J. Lambert; 5-23 Ken Watters
1969: 6-18 Herbert Hunter
1973: 5-24 Les Grayland
1977: 5-49 Leonard Parker
1981: 8-26 Matt Brown; 7-34 Geoff Ray; 7-35 N. Bennett; 6-26 Peter Endean; 5-35 Michael Meade
1983: 9-44 Nick Heesom; 8-69 J. Lambert; 7-33 J. Wattenbach; 6-33 R. Scott; 6-34 N. Fowler; 5-17 J. Butcher; 5-27 C. Salkeld; 5-39 John Darby; 5-40 P. Endean
1984: 5-47 Michael Meade
1985: 7-25 Alan Robertson; 5-15 Derek Miller; 5-22 N. Fowler
1990: 6-34 Harley; 5-97 Manville
1993: 6-53 Derek Miller
1994: 5-44 Derek Miller
1996: 5-35 J. Fuller-Rowell; 5-41 David Meade
1997: 6-27 Ken Watters
2000: 5-27 Michael Meade
2004: 6-42 Rex Dinnage
2006: 5-38 Tim Elliott
2007: 6-47 David Smith; 5-39 William Holme
2008: 6-34 John Boyden
2009: 6-3 Craig Dargie; 5-48 John Boyden
2010: 6-34 Tom Membrey; 5-22 Michael Coster
2011: 6-16 Sean Axtell; 5-8 John Boyden; 5-39 William Holme
2012: 5-14 Dominic Lanaway; 5-23 William Holme; 5-29 David Smith; 5-29 Colin Croucher
2013: 5-36 Dominic Lanaway
2014: 6-16 Dominic Lanaway; 5-37 William Holme
2015: 5-18 Raj Mani; 5-22 Martin Semmens; 5-32 Jake Cheesman; 5-36 Matthew Berry; 5-41 Tom Fordyce
2016: 6-17 Martin Semmens; 5-19 Muhammed Farooqui; 5-27 Colin Croucher; 5-47 Jake Cheesman
2017: 5-7 Steven Alexander; 5-19 David Smith; 5-23 Jake Cheesman; 5-27 Muhammed Farooqui; 5-33 Liam Porritt
2018: 7-11 Colin Croucher; 5-5 Martin Semmens; 5-25 Cosmo Warner; 5-28 Nicholas Scott; 5-48 Jake Cheesman
2019: 6-9 Adnan Qureshi; 6-23 Jake Cheesman; 6-26 John Boyden; 5-25 Muhammed Farooqui; 5-33 Luke McAvoy; 5-49 James Beeny
2020: 6-21 Nicholas Scott; 6-26 Jake Cheesman
2021: 5-3 Kit Rawlins; 5-5 Jake Cheesman; 5-18 Andrew Tanner; 5-26 Harry Scott; 5-31 John Elliott; 5-53 Martin Semmens
2022: 5-11 Jake Cheesman; 5-1 Charlie Bayley (Junior)
2024: 6-17 Nicholas Scott; 6-19 Jake Cheesman; 5-6 Isaac Pottle (Junior); 5-10 Ashutosh Gupta; 5-17 Suraj de Silva; 5-21 Neil Hudson; 5-42 Kit Rawlins
2025: 7-18 Jake Cheesman; 5-21 Michael Houghton; 5-29 Sam Martin (Junior); 5-61 Kit Rawlins
2026: 8-17 Jake Cheesman; 5-18 Freddie Mulder; 5-21 Zach Gillespie; 5-22 Tom Fordyce; 5-29 Martin Semmens; 5-33 Ashutosh Gupta; 5-36 Colin Croucher`;
// Batting honours: one line per year, "score Name" separated by ";" (* after the score means not out).
const BATTING_RAW=`1873: 43 Hon. C. Hardinge
1874: 60 Hon. A. Sidney
1875: 73* A.F. Hills
1876: 30 H. Taylor
1881: 31 F. Crouch
1883: 66 J. Sturgess
1884: 78* T. Duke
1885: 62 W. Duke
1887: 51 R. Moore
1892: 77 H. Farrington
1893: 97 E. Baker
1894: 78 A. Foreman
1895: 58 E. Baker
1896: 87 E. Baker
1897: 144* E. Baker
1898: 129* E. Baker
1899: 88 E. Baker
1900: 69 J. Pocock
1901: 99 G. Drummond
1902: 15 A. Izzard
1904: 83* J.M. Farrington
1905: 145* E. Baker; 102 G. Moon
1906: 115 A. Izzard
1907: 67 E. Baker
1912: 93 A. Crouch
1922: 33 F. Wiles
1924: 95 W.G. Goodwin
1925: 101 W.G. Goodwin
1926: 147 A. Hartridge
1928: 106* W.G. Goodwin
1929: 121* C. Theobald; 112 W.G. Goodwin
1933: 167 C. Harris; 117 E. Wood
1934: 114* W.G. Goodwin
1935: 92 D.R. Hoblyn
1936: 111* D.R. Hoblyn
1937: 92 F. Coulstock
1938: 110 D.R. Hoblyn
1947: 73 P. Du Buisson
1948: 43 F. Coulstock
1950: 89 H. Hunter
1952: 95* D. Goodwin
1964: 86 D. Goodwin
1965: 99 D. Goodwin
1967: 114* Ken Watters
1981: 152* Alan Robertson; 116* Ken Watters
1983: 122* Alan Robertson; 112* Richard Watters
1985: 134 Alan Robertson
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
2025: 184* Adam Ranson; 132* Theo Rimmer; 131 Joe Bradley; 102* Kyle Heins; 100* Kit Rawlins; 100* Martin Semmens; 100 Neil Hudson
2026: 196* Duncan Irens; 175* Adam Ranson; 170 Neil Hudson; 153* Jake Cheesman; 125* Graham Nicholls; 110 Ashutosh Gupta; 101 Jules Bass-Gaulbert; 101 Tom Fordyce; 100* Ashraf Chaudhry; 100 Theo Rimmer`;

// Batting average honours: one line per year, "Year: Name".
const AVERAGE_RAW=`1935: D.R.A. Hoblyn
1936: D.R.A. Hoblyn
1937: A.G. Pawson
1938: D.R.A. Hoblyn
1939: F. Coulstock
1949: D.G. Goodwin
1950: H. Hunter
1951: D.G. Goodwin
1952: R. Martin
1953: H. Hunter
1954: H. Hunter
1955: G. Butcher
1956: V. Du Buisson
1957: H. Hunter
1958: P. Gillespie
1959: H. Hunter
1960: V. Du Buisson
1961: L. Grayland
1962: V. Du Buisson
1963: K. Watters
1964: K. Watters
1965: K. Watters
1966: R.I.E. Carswell
1967: D.F. Brown
1968: K. Watters
1969: R.I.E. Carswell
1970: R. Watters
1971: R. Watters
1972: R. Watters
1973: R. Watters
1974: R. Watters
1975: G.D. Lisle
1976: R. Watters
1977: K. Watters
1978: J. Darby
1979: P. Bailey
1980: J.R.J. Hicks
1981: A.D. Robertson
1982: J. Darby
1983: A.D. Robertson
1984: A.D. Robertson
1985: B.P. Milns
1986: A.D. Robertson
1987: J.R.J. Hicks
1988: S.H. Leegood
1989: S.H. Leegood
1990: R. Watters
1991: S.H. Leegood
1992: R. Watters
1993: S.H. Leegood
1994: R. Hunter
1995: S.H. Leegood
1996: M.J. Webb
1997: C. Mayo
1998: A. Zaltzman
1999: S.H. Leegood
2000: R. Hunter
2001: S.H. Leegood
2002: I. Mitchell
2003: S.H. Leegood
2004: S.H. Leegood
2005: C. Hammond
2006: S.H. Leegood
2007: S.H. Leegood
2008: S.H. Leegood
2009: M. Koster
2010: M. Koster
2011: R. McDonald
2012: K. Crampton
2013: M. Koster
2014: T. Elliott
2015: M.G. Semmens
2016: M.G. Semmens
2017: T. Elliott
2018: J. Beeny
2019: J. Beeny
2020: J. Beeny
2021: A.W. Ranson
2022: A.W. Ranson
2023: A.W. Ranson
2024: A.W. Ranson
2025: A.W. Ranson; E.S. Matthews (Junior)
2026: A.W. Ranson`;

// Fielding honours: one line per year, "Name catches run-outs" separated by ";". Total is worked out on the site.
// Fielders only: wicket-keeping catches go on the keepers' board. Add (Junior) after a junior's name.
const FIELDING_RAW=`2026: Adam Ranson 20 1; Imogen Mace 12 1
2025: Adam Ranson 27 3; Theo Rimmer 11 0
2024: Adam Ranson 29 0; Charlie Scott 15 0; Theo Rimmer 11 0
2023: Adam Ranson 16 2; Jake Cheesman 12 2; James Beeny 12 0; Kit Rawlins 10 1
2022: Adam Ranson 23 2; Andre Tanner 11 2
2021: Adam Ranson 19 2; Jake Cheesman 17 1; James Beeny 11 1
2020: James Beeny 15 1; Jake Cheesman 15 0; Steven Alexander 9 1; Tom Fordyce 8 2
2019: Jake Cheesman 14 5; Steven Alexander 16 0; Graham Nicholls 12 0; Nicholas Scott 12 0; James Beeny 7 4
2018: Simon Williams 15 0; Jake Cheesman 11 0; Muhammed Farooqui 10 0
2017: Jake Cheesman 7 5; Nicholas Scott 12 0; Steven Alexander 9 2; Ben Browning 10 1; Graham Nicholls 10 0
2016: Jake Cheesman 18 1; Ben Browning 11 1; David Smith 10 0
2015: Cameron Sturrock 17 1; Iqbal Sidhu 10 0
2014: Ben Browning 14 2
2013: Michael Koster 12 1
2012: Kashka Crampton 12 0
2011: Richie Rudden 9 1; Nicholas Scott 8 2
2010: Michael Koster 14 1; John Boyden 10 1; Graham Nicholls 10 0; Matthew Te Water Naude 9 1
2009: Michael Koster 22 1; Craig Dargie 17 1; John Boyden 10 0
2008: Bas Simpson 10 0
2007: Mike Smith 8 0
2003: Richard Watters 3 0
1999: Cliff Mitchell 3 0
1993: John Hicks 2 1
1985: John Littlechild 17 0
1983: J. Jenner 10 0
1981: Alan Robertson 9 0
1977: David Beater 3 0
1967: K. Mills 9 0
1965: J. Lambert 11 0; K. Mills 11 0
1964: H. Hunter 10 0; Ken Watters 10 0
1956: Eddie Meade 3 0
1953: Eddie Meade 3 0
1952: D. Goodwin 13 0; D. Lambert 11 0; Eddie Meade 11 0
1950: Eddie Meade 10 0
1948: F. Coulstock 3 0; D. Tippitt 3 0
1947: F. Coulstock 14 0; D. Goodwin 10 0
1939: Viscount Hardinge 3 0; D.R. Hoblyn 3 0
1938: A.G. Pawson 12 0; Eddie Meade 11 0
1937: F. Coulstock 12 0; W.G. Goodwin 12 0
1936: Eddie Meade 9 1
1935: W.G. Goodwin 10 0
1934: H.H. Corley 18 0; W.G. Goodwin 18 0; D. Goodwin 14 0
1933: W.G. Goodwin 22 0; Will Faircloth 15 0; D. Goodwin 10 0
1929: W.G. Goodwin 15 0
1928: C. Harris 8 0
1926: W.G. Goodwin 8 0
1925: W.G. Goodwin 15 0
1924: W.G. Goodwin 12 0
1922: Hon. A. Hardinge 4 0; A. Minturn 4 0
1921: W.G. Goodwin 4 0
1912: J.M. Farrington 6 0; R. Yeoman 6 0
1907: R. Yeoman 7 0
1906: A. Izzard 9 0
1905: J.M. Farrington 8 0
1904: S. Burchett 5 0
1902: G. Ashmore 6 0
1901: J.M. Farrington 15 0; E. Baker 12 0
1900: A. Izzard 10 0
1899: E. Baker 7 0
1898: R. Baggellay 7 0
1897: E. Baker 7 0
1896: G. Edwards 6 0; A. Page 6 0; J. Tate 6 0; H. Taylor 6 0
1895: E. Baker 8 0; A.A. Farrington 8 0
1894: E. Baker 8 0; J.M. Farrington 8 0
1893: A. Hayward 7 0
1892: E. Baker 7 0
1887: A. Skyes 7 0
1885: W. Duke 4 0; T. Duke 4 0
1884: H. Foster 3 2; H. Taylor 5 0
1883: A. Constable 4 0; J. Sturgess 4 0
1882: G. Faircloth 3 0
1881: C. Draper 3 0
1876: Hon. A. Hardinge 4 0
1875: E.H. Hills 10 0
1874: Hon. H. Hardinge 4 0; H. Taylor 4 0; Wickham 4 0; H. Foster 4 0
1873: E. Ovenden 3 1
1855: A. Bartholomew 5 0`;

// Wicket-keeping honours: one line per year, "Name catches stumpings" separated by ";". Total is worked out on the site.
const KEEPING_RAW=`2026: Alex Banks 8 5
2025: Alex Banks 14 7; Jules Bass-Gualbert 13 2
2024: Alex Banks 13 7; Graham Nicholls 9 4
2023: Alex Banks 14 11
2022: Alex Banks 19 9; Keith Stone 10 4
2021: Alex Banks 9 12; Keith Stone 12 9
2020: Keith Stone 16 5; Alex Banks 6 6
2019: Keith Stone 7 6
2018: Sean Alexander 14 3; Alex Banks 5 11
2017: Alex Banks 9 9
2016: Eltheo Vandermeulan 8 6
2015: Peter Lyddon 7 3
2014: Richard Banks 13 10; Alex Banks 13 10
2013: Richard Banks 9 4; Joe Drown 12 0
2012: Graham Nicholls 6 10; Richard Banks 7 8
2011: Richard Banks 12 3; Joe Drown 12 2; Graham Nicholls 2 8
2010: Richard Banks 21 8; Joe Drown 11 0
2009: Richard Banks 19 8; Michael Koster 16 6
2008: Richard Banks 6 5
2005: Richard Banks 5 0
1989: Richard Watters 3 0
1988: Jim Littlechild 4 0
1983: Dave Dixon 5 1
1981: Richard Watters 1 2
1967: D. Goodwin 7 0; Richard Watters 5 2
1965: Dave Dixon 3 9
1964: D. Goodwin 5 4
1959: D. Goodwin 1 3
1952: D. Goodwin 9 5
1950: A.G. Pawson 4 15
1947: A.G. Pawson 0 8
1938: A.S. Pawson 0 11
1937: A.G. Pawson 4 1
1936: A.S. Pawson 0 7
1935: A.G. Pawson 1 7
1934: H.H. Corley 0 7
1933: Will Faircloth 0 5
1925: C. Harris 0 3
1898: H. Taylor 11 4
1897: H. Taylor 1 2`;

// Honours board: presidents, chairs and captains. Batting and bowling honours are built in app.js from the lists above.
// Names printed or handwritten on old team photographs, so they can be found with "Find a name".
// The names are listed in the order they appear in the photograph (back row then front row), and are also shown under the photo.
// pins are [x,y] positions of each face as a percentage of the photo's width and height (made in the photo names review tool).
// Photos that already have names printed or written on them have no pins: they keep the names for search only and show no extra footer.
// Juniors are listed by first name only (with parental consent): never add a junior's surname.
// Each image must match an image used by Club history, Team history or an Our teams card.
const PHOTO_NAMES=[
 {image:'media/teams/2026-saturday-1st-xi.webp',
  names:['Alexander Irens','Duncan Irens','Martin Semmens','Harry McGahn','Kit Rawlins','Fred Griffiths','Kyle Heins','Charlie Bayley','Alex Banks','Jake Cheesman','Adam Ranson','Theo Rimmer'],
  pins:[[20.3,31.7],[29,32.9],[38.7,30.9],[45.5,34],[54.6,34.5],[63.3,32.4],[71.6,31.4],[79.9,39.1],[23.4,48.9],[38.7,46.4],[49.2,47.4],[61.1,47.4]]},
 {image:'media/teams/2026-sunday-1st-xi.webp',
  names:['Fred Griffiths','Neil Hudson','Kyle Heins','Charlie Scott','Alex Hanwell','Adam Ranson','James Huddy','Harry Scott','Jake Cheesman','Theo Rimmer','Kit Rawlins'],
  pins:[[23.6,37.6],[30.6,38.4],[38.5,35.8],[48,37.3],[55.3,37.3],[62.7,38.1],[72.4,36.3],[81.3,37.6],[35.2,52.8],[47,51.8],[59.8,51.8]]},
 {image:'media/teams/2026-sunday-2nd-xi.webp',
  names:['Adam Ranson','Charlie Scott','Jake Cheesman','Alex Hanwell','Theo Rimmer','James Huddy','Graham Nicholls','Charlie Bayley','Isaac Pottle','Ashutosh Gupta','Dhruven Patel'],
  pins:[[24.4,17.7],[35.8,21.8],[48.2,23.4],[59.6,23.7],[73.1,23.9],[87.7,24.2],[11,26.2],[25,29.6],[36.2,33.5],[52.4,31.4],[64.8,27]]},
 {image:'media/teams/2021-saturday-2nd-xi.webp',
  names:['Colin Croucher','Adam Pooley','Andy Tanner','Harry Scott','Nicholas Scott','Theo Rimmer','Peter Lyddon','David Smith','Iain Jones','Trev Bayley','Simon Leegood','Adnan Qureshi','John Boyden','Keith Stone'],
  pins:[[16.1,28.3],[25.2,27],[33.9,22.6],[41.2,27.5],[48.8,23.9],[57.9,24.2],[67.1,27],[77.4,24.4],[87.3,25.7],[16.8,43],[29.2,43.8],[43,42],[56.1,40.2],[73,38.9]]},
 {image:'media/teams/2023-touring-side-boys-go-dutch.webp',
  names:['Nicholas Scott (Seated)','Jake Cheesman','Kyle Heins','John Hudson (Manager)','Neil Hudson'],
  pins:[[28.4,47.8],[40.6,37.1],[50.1,33.3],[59.4,36.8],[67.5,37.4]]},
 {image:'media/teams/2021-ladies-softball-kent-winners.webp',
  names:["Liz O'Shea","Jess O'Shea",'Deborah Butcher','Ash Singal','Lisa Silander','Katherine Wells','Cleo Campbell-White','Tilly Wells'],
  pins:[[59,37.4],[55.3,60.1],[38.3,38.8],[26.3,54],[36.1,51.5],[54.8,51.9],[72.5,50.6],[85.3,55.5]]},
 {image:'media/teams/2022-ladies-softball-team.webp',
  names:["Liz O'Shea","Jess O'Shea",'Jake Cheesman','Charlotte Imison','Tania Shirvell-Chalke','Suzie Elliott','Ash Singal','Madeleine Jenner','Sina Marsland','Deborah Butcher','Abbey Ross','Louise Ball','Georgie Sinclair','Caroline Sharp','Caitlin Parrott'],
  pins:[[10.4,43.4],[18.8,44.4],[38.3,23.6],[43,45.3],[12,26.5],[20.5,24.4],[28.4,24.3],[29,44.7],[47.3,27.1],[55.6,24.7],[64.5,24.7],[75.8,27.1],[54.2,43.4],[70.8,44.7],[86.3,46]]},
 {image:'media/teams/2022-ladies-softball-two-time-winners.webp',
  names:['Alice Lawrence',"Liz O'Shea","Jess O'Shea",'Charlotte Imison','Katherine Wells','Tilly Wells','Beth Smart','Lisa Silander'],
  pins:[[30.8,39.4],[38.1,39],[45.5,38.8],[46.5,56.8],[53.4,38.7],[59.4,38.6],[68.2,38.9],[58,55]]},
 {image:'media/history/1993-penshurst-park-xi-v-presidents-xi.webp',
  names:['Lewis-Grey','Simon Leegood','Vic Freeman'],
  pins:[[8.9,32.2],[51.7,33.1],[85.6,38.1]]},
 {image:'media/history/2024-presidents-day.webp',
  names:['Matt Sharp','Alex Daniels','Ash Worcester','Joe Mylod','Zane Khaleeque','Trev Bayley','James Huddy','Kyle Heins','Theo Calvocoressi','Ben Thomas','Theo Rimmer','Jake Cheesman','Hon. Philip Sidney','Martin Semmens','David Smith','Kit Rawlins','Adam Ranson','Peter Lyddon','Joachim Bradley','Alfie Ashcroft','Frank Allcorn','Nick Byrne'],
  pins:[[0.8,37.1],[8.7,52.9],[16.9,40.1],[11.7,36.4],[18.8,36],[23.8,49.4],[23.9,36.4],[29.5,35.9],[31.9,38.7],[33.1,47.8],[36.1,36.7],[40.3,36.1],[41.2,46.6],[45.9,35.7],[50.5,46.1],[53.8,37],[59.4,35.8],[67.1,37.6],[76.2,35.6],[83.9,31.5],[59.5,50.3],[91,34.6]]},
 {image:'media/teams/2023-ladies-softball-three-time-winners.webp',
  names:['Lisa Silander','Alice Lawrence',"Liz O'Shea","Jess O'Shea",'Beth Smart','Katherine Wells','Caroline Sharp','Tilly Wells'],
  pins:[[14.7,28.8],[25.7,31.1],[35.5,32],[76.1,31.8],[45.3,29.4],[55.3,30.2],[65.6,33.4],[87.7,31.9]]},
 {image:'media/teams/2024-ladies-softball-team-lords.webp',
  names:["Liz O'Shea",'Sian Brink','Katherine Wells','Tilly Wells','Lisa Silander',"Jess O'Shea",'Nicola Collyer','Peter Lyddon','Caroline Sharp'],
  pins:[[18.4,24.2],[31.6,22],[42.2,20.8],[53.4,20.9],[63.5,21.9],[78.3,22.3],[25.7,29.9],[45.6,39.5],[69.3,32.4]]},
 {image:'media/teams/2026-midweek-friendly-xi.webp',
  names:['Rory Calvocoressi','Mekah','Peter Lyddon','Harry Scott','Charlie Scott','Neil Hudson','Charlie Bayley','David Smith','Jake Cheesman','Simon Leegood','James Huddy'],
  pins:[[8.9,37.9],[14.3,43.2],[20.3,40.2],[27.8,37.5],[33.3,38.2],[39.7,39.5],[31.5,49.4],[38.6,47.9],[47.3,48.5],[55.5,47.9],[87,36.3]]},
 {image:'media/teams/2026-ladies-softball-team.webp',
  names:['Georgie Stober','Charlotte Imison','Lucy Harper-Field','Teena Field','Helen Peerless','Katherine Wells','Sophie Curra','Tilly Wells','Deborah Butcher','Emily','Boris'],
  pins:[[13.3,35.7],[42.1,36.2],[22.7,35.5],[28.4,35.4],[36.3,35.2],[48.9,35],[56.6,35.7],[65,35.6],[71.8,35.2],[77.7,39.2],[78.2,46]]},
 {image:'media/teams/2024-u13-girls-kent-champions.webp',
  names:['Rayana MacDonald-Gay','Kaitlyn','Imogen','Tilly','Grace','Flo','Alice','Milly','Erin'],
  pins:[[14.1,21.6],[24.6,25.9],[38.4,27],[47.7,26.9],[55,26.5],[65,27],[73.6,28.3],[81.1,28],[88.2,27.5]]},
 {image:'media/teams/2026-u11b-boys-team.webp',
  names:['Fred','Nate','Monty','Rufus','William','Kit','Rocky','Elliot'],
  pins:[[48.7,18.5],[61,20.6],[71.3,14.7],[78.8,12.5],[21.5,50.5],[38.5,35],[37.3,71.9],[62,55.2]]},
 {image:'media/teams/2026-u11-boys-team.webp',
  names:['Edward','Evo','Artie','Oskar','Henry','Archie','RB','Harvey','Daniel'],
  pins:[[42.3,22.6],[66.2,36],[60.1,33.1],[57.1,32.3],[47.7,22.7],[23.6,37.2],[74.5,35.1],[14.8,33.7],[31.3,33.8]]},
 {image:'media/teams/2026-u11-girls-team.webp',
  names:['Flo','Flobo','Jessica','Annabel','Serena','Eliza','Poppy','Amali'],
  pins:[[30.9,28.9],[39.4,39.9],[40.9,31],[46,27.3],[51.1,30.1],[57.3,25.8],[68.3,30.3],[67.3,44.4]]},
 {image:'media/teams/2026-u13-girls-team.webp',
  names:['Emily','Martha','Peggy','Tess','Phoebe','Flobo','Evelyn'],
  pins:[[31.7,47.3],[38.1,46.8],[52.6,47.8],[56.9,49.9],[61.3,49.4],[58.8,72.8],[63.7,72.6]]},
 {image:'media/teams/2026-ladies-1st-xi.webp',
  names:['Saskia','Alice','Bibi','Erin','Charlie','Mekah','Imogen','Flobo','Georgia','Thea','Kaitlyn','Felicity'],
  pins:[[10.9,47.1],[18.7,47.6],[26.5,45.9],[35.3,46.9],[42.9,46.6],[48.4,48.5],[54.3,45.6],[59.1,47.6],[67.2,47.2],[74,46],[82.6,44.4],[90.2,47.2]]},
 {image:'media/history/1876-penshurst-park-team.webp',
  names:['F. Arnold (President)'],
  pins:[[58.2,44.2]]},
 {image:'media/history/1901-penshurst-park-1st-xi-team-photo-1.webp',
  names:['H. C. Pinckney','L. Martin (Umpire)','H. Willoughby','A. Duke','J. M. Farrington','H. V. Fletcher (Hon. Sec.)','J. Pocock','E. Baker (Capt.)','F. Arnold (President)','H. G. Taylor (Sub.-Capt.)','H. Duke','G. Moon','G. H. Drummond'],
  marks:[[32.6,89.9],[42.5,90],[53.1,90],[59.7,89.9],[67.4,89.8],[28.6,91.8],[72.9,91.4],[36.7,93.4],[46.7,93.3],[56.9,93.3],[67.4,93.5],[28.5,95.3],[65.1,95.1]],
  faces:[[27.5,39.2],[32.4,36.5],[41,35.9],[50,35.1],[58.2,37.3],[66.2,35.8],[71,39.4],[36.1,46.8],[44.7,45.6],[53.1,46.1],[63.3,45.8],[28.5,59.4],[62.1,58]]},
 {image:'media/history/early-1900s-penshurst-park-cricket-club.webp',
  names:['W. Fenner','G. Edwards','Rev. W. Horsley','W. L. Taylor','S. Hollingsworth','G. Chandler (Scorer)','G. Ringham','H. J. Turner','W. Taylor','C. Coleman','C. N. Edwards (Umpire)','J. Hollingsworth (Scorer)','C. H. Taylor','A. G. Edwards','W. G. Goodwin (Capt.)','S. S. Stacey (Vice-Capt.)','T. H. Turner (Hon. Sec.)','A. Minturn'],
  marks:[[21.2,92.5],[33.4,93],[47.7,93],[62.8,93.1],[75.6,93.2],[7.9,94.2],[23.1,94.5],[34.4,95],[45.7,94.9],[56.3,94.7],[68.8,94.7],[87.3,95],[15.9,96.2],[29.8,96.2],[43.8,96.2],[62.1,96.8],[80.4,96.8],[50.2,98.4]],
  faces:[[31.2,28.4],[41.2,28.9],[49.6,28.6],[58.5,29.2],[67.1,28.4],[16.9,38.6],[27,36.9],[38.3,37],[50.3,38.2],[59.6,37.7],[73.5,40.7],[81,39.3],[29.5,45.8],[38.6,46.6],[48.3,45.1],[57.9,44.6],[68.4,44.2],[48.4,57.2]]},
 {image:'media/history/1959-penshurst-park-advertiser-shield.webp',
  names:['J. Hemsley','A. Hazeldene','P. Gillespie','A. Hill','J. Lambert','H. W. Maude','F. Coulstock','D. G. Goodwin','V. Du Buisson','H. F. Hunter','E. Meade'],
  marks:[[25.5,92.9],[39,93],[53.4,93],[62.8,93],[75.2,92.8],[87.1,93.2],[25.2,96.2],[38.5,96.1],[54.5,96.3],[67.6,96],[81.3,96.4]],
  faces:[[12.1,17.1],[29.4,18.5],[43.1,18.3],[57.7,19.4],[75.1,16.9],[89,17.7],[24.4,32.8],[37.1,34.7],[50.5,35],[64.7,32.2],[79.1,36.3]]},
 {image:'media/history/1961-australia-at-penshurst-park.webp',
  names:['Bob Simpson','John Baldock','Ron Winstone','Charlie Dadswell','Jack Walters','Charlie Miller','Peter Burge','Richie Benaud','Neil Harvey','Terry Gunn','John Wilmot','John Bennett'],
  marks:[[40,82.1],[48,82],[53.4,82],[58.7,81.8],[42.8,83.5],[55,83.9],[40.7,86],[49.4,87.5],[56.5,87.7],[39.6,90.2],[45.8,90.4],[51,90.2]],
  faces:[[29.4,38.5],[37.6,40],[46.2,40],[50.5,38.4],[53.6,39.4],[55.8,41.5],[69,39],[28.9,51.1],[36.3,48.1],[42.5,45.9],[51.8,45.3],[61.3,46.3]]},
 {image:'media/history/1984-penshurst-linton-park.webp',
  names:['Jim Hall (Linton Park)','J. Dupree (Umpire)','Tim Theobald (Linton Park)','Ian Hammond (Linton Park)','A. Marshall (Linton Park)','A. Nichols (Linton Park)','A Johns (Scorer)','Paul Bowles (Linton Park)','Ian Brattle (Linton Park)','Bob Lines (Linton Park)','Trevor Back (Linton Park)','Jon Harris (Captain, Linton Park)','Mike Elworthy (Linton Park)','John Lambert (Captain, Penshurst Park)','Mark Jenner (Penshurst Park)','Francis Manville (Penshurst Park)','V. Prior (Penshurst Park)','Alan Robertson (Penshurst Park)','M. Mimms (Penshurst Park)','John Boyden (Penshurst Park)','M. Fowler (Penshurst Park)','Jim Littlechild (Penshurst Park)','Nick Irens (Penshurst Park)','Paul Grayland (Penshurst Park)'],
  marks:[[5.2,88.9],[8.9,91.5],[14.6,89.2],[18.8,91.6],[24.2,89.4],[27.2,91.6],[31.3,89.4],[34.7,92.3],[40,89.2],[41.9,91.6],[45.4,89.3],[48.3,92.8],[51.7,88.9],[56.1,93.6],[59.6,89.3],[63.4,93.6],[66.2,89.8],[73.8,90.2],[82.2,90.6],[89.7,91],[69.9,93.2],[77.6,93.8],[86.2,93.6],[93.6,93.8]],
  faces:[[6.3,38.7],[10.5,39.8],[14.7,39.8],[19.3,38.5],[23.5,39.9],[26.7,39.4],[29.9,39.9],[43.6,39],[33.2,39.8],[37.5,39],[40.8,39.1],[49.5,39.9],[47.2,40.4],[55.4,39.5],[59.6,39.2],[62.4,40.1],[68.3,39.2],[74.9,38.2],[82.4,37.9],[90,38.6],[72.2,39.4],[79.1,40],[86.6,38.6],[92.7,40.9]]}
];
const HONOURS_ROLES=[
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
 {title:'Club Captain',entries:[{from:'2019',to:'2022',name:'John Boyden'},{from:'2022',to:'',name:'Nicholas Scott'}]}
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
  {name:'Saturday 1st XI',league:'Kent Village Cricket League Division 1',contact:'Adam Ranson',photo:'media/teams/2026-saturday-1st-xi.webp'},
  {name:'Saturday 2nd XI',league:'Kent Village Cricket League Division 7'},
  {name:'Sunday 1st XI',league:'Kent Village Cricket League Division 2',contact:'Adam Ranson',photo:'media/teams/2026-sunday-1st-xi.webp'},
  {name:'Sunday 2nd XI',league:'Friendly matches only',contact:'Jake Cheesman',photo:'media/teams/2026-sunday-2nd-xi.webp'},
  {name:'Midweek Friendly XI',league:'Friendly matches only',contact:'Jake Cheesman',photo:'media/teams/2026-midweek-friendly-xi.webp'}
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
  {name:'U13 Girls A',league:'To be confirmed',photo:'media/teams/2026-u13-girls-team.webp'},
  {name:'U11 Boys A',league:'To be confirmed',photo:'media/teams/2026-u11-boys-team.webp'},
  {name:'U11 Boys B',league:'To be confirmed',photo:'media/teams/2026-u11b-boys-team.webp'},
  {name:'U11 Girls A',league:'To be confirmed',photo:'media/teams/2026-u11-girls-team.webp'},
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
