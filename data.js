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
  {date:'2026-12-25',time:'',title:'Merry Christmas from Penshurst Park Cricket Club',detail:'',photo:'media/events/merry-christmas-2026.webp'},
  {date:'2026-12-25',time:'',title:'Christina Bretel is coming to town.',detail:'We are pleased to announce our female overseas for the 2027 season. Christina is currently playing for Carlton Cricket Club, one of Melbourne’s leading Premier Cricket clubs, where she is a top-order batter and wicketkeeper.\n\nMerry Christmas one and all!',photo:'media/events/christina-bretel-2027.webp'},
  {date:'2026-12-13',time:'18:00',title:'2026 Christmas Raffle Results',detail:'',photo:'media/events/christmas-raffle-results-2026.webp'},
  {date:'2026-12-03',time:'',title:'Batting demonstration Episode 1. Missing the straight ball.',detail:'',photo:'media/events/2026-12-03-batting-demonstration-episode-1-missing-the-straight-ball.webp'},
  {date:'2026-11-14',time:'',title:'Winter training',detail:'',photo:'media/events/winter-training-2026.webp'},
  {date:'2026-10-03',time:'18:00',title:'2026 Club dinner and awards',detail:'Venue: Penshurst Place',photo:'media/events/club-dinner-awards-2026.webp'},
  {date:'2027-01-07',time:'19:30',title:'2027 Club AGM',detail:'Venue: The Leicester Arms.\nPlease message Jake if coming, so that enough hard copies are available.',photo:'media/events/club-agm-2027.webp'},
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
  ['1992',"Celebrity cricket match in aid of the Royal Marsden Children's Cancer Fund. Batsman Roger Daltrey. Bowler Bill Wyman. 16th August 1992",'media/history/1992-celebrity-cricket-royal-marsden.webp'],
  ['1993',"Penshurst Park XI v The President's XI, 19th June 1993.",'media/history/1993-penshurst-park-xi-v-presidents-xi.webp'],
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
1883: 7-45 H. Day; 5-8 Sid Martin; 5-9 R. Moore; 5-0 R. Towner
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
1925: 8-36 S. Stacey; 6-9 A. Gregsby; 6-29 Frank Coulstock; 5-13 J. Pocock; 5-27 W. Towner
1926: 6-20 L. Goater; 6-29 S. Stacey; 5-10 W. Fenner; 5-23 J. Pocock; 5-30 R. Chandler
1928: 8-17 J. Pocock; 6-26 S. Stacey; 6-32 Frank Coulstock; 5-36 W. Towner
1929: 8-24 S. Stacey; 6-17 C. Chapman; 6-21 C. Dawes; 6-30 L. Goater; 5-12 A. Edwards; 5-14 W. Towner; 5-18 T. Simmons
1933: 10-21 W. Towner; 7-28 Eddie Meade; 7-52 K. Little; 6-38 Frank Coulstock; 6-40 L. Goater; 5-15 H. Wright; 5-38 S. Stacey
1934: 7-16 K. Little; 7-36 W. Ashley; 7-39 Eddie Meade; 6-15 Frank Coulstock; 6-16 D. Goodwin; 6-28 Orpea; 6-35 E. Orpin; 6-36 S. Stacey; 6-42 W. Towner; 5-29 E. Wood
1935: 8-19 E. Wood; 8-32 K. Harman; 6-18 Frank Coulstock; 6-28 L. Goater; 6-29 C. Theobald; 6-59 D. Goodwin; 5-22 W. Towner; 5-66 C. Hake
1936: 6-11 Eddie Meade; 6-15 S. Stacey; 6-16 Frank Coulstock; 5-3 L. Goater; 5-22 H. Pawson; 5-26 C. Hake; 5-53 P. Goater
1937: 8-10 D. Goodwin; 8-22 Eddie Meade; 7-26 Frank Coulstock; 6-25 Bush
1938: 8-25 Eddie Meade; 8-60 Frank Coulstock; 7-48 S. Stacey; 6-9 R.G.T. Hawkins; 6-43 L. Goater; 6-48 R. Phillips; 5-32 D. Goodwin
1939: 5-138 P. Kann
1940: 5-47 L. Goater
1941: 6-22 Frank Coulstock
1947: 8-31 Frank Coulstock; 7-10 R. Fredericks; 7-16 P. Du Buisson; 7-27 W. Fuller; 5-18 Eddie Meade; 5-86 J. Latter
1948: 6-28 Frank Coulstock; 5-3 J. Coulstock; 5-11 Anthony Hazeldine; 5-32 Valentine Du Buisson; 5-37 Eddie Meade
1950: 8-50 Eddie Meade; 6-19 Herbert Hunter; 6-24 D. Tolhurst; 6-28 Frank Coulstock; 6-65 W. Fuller; 5-29 R. Stapley; 5-53 R. Fredericks
1952: 7-26 Eddie Meade; 7-29 J. Fitzjohn; 5-9 Herbert Hunter; 5-18 Frank Coulstock; 5-26 R. Dixon; 5-27 W. Fuller
1953: 5-16 Eddie Meade
1954: 5-21 Eddie Meade
1956: 7-22 Eddie Meade; 6-20 Valentine Du Buisson
1957: 7-14 Eddie Meade
1959: 6-27 Herbert Hunter
1960: 5-31 Eddie Meade
1962: 5-22 Vic Freeman; 5-27 Eddie Meade; 5-34 Valentine Du Buisson
1964: 7-35 Ken Watters; 6-69 Herbert Hunter; 5-31 Les Grayland; 5-36 Valentine Du Buisson; 5-44 J. Lambert; 5-50 S. Humphrey
1965: 8-43 Alan Hill; 6-15 Herbert Hunter; 5-13 J. Carswell; 5-16 J. Lambert; 5-24 Ken Watters; 5-28 Vic Freeman
1966: 7-45 Herbert Hunter
1967: 7-12 R. Marlow; 7-22 Alan Hill; 6-38 Les Grayland; 6-80 J. Lambert; 5-23 Ken Watters
1969: 6-18 Herbert Hunter
1973: 5-24 Les Grayland
1977: 5-49 Leonard Parker
1981: 8-26 Matt Brown; 7-34 Geoff Ray; 7-35 N. Bennett; 6-26 Peter Endean; 5-35 Michael Meade
1983: 9-44 Nick Heesom; 8-69 John Lambert; 7-33 James Wattenbach; 6-33 R. Scott; 6-34 Neil Fowler; 5-17 J. Butcher; 5-27 Chris Salkeld; 5-39 John Darby; 5-40 Peter Endean
1984: 5-47 Michael Meade
1985: 7-25 Alan Robertson; 5-15 Derek Miller; 5-22 Neil Fowler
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
2018: 7-11 Colin Croucher; 5-5 Martin Semmens; 5-25 Cosmo Warner; 5-28 Nick Scott; 5-48 Jake Cheesman
2019: 6-9 Adnan Qureshi; 6-23 Jake Cheesman; 6-26 John Boyden; 5-25 Muhammed Farooqui; 5-33 Luke McAvoy; 5-49 James Beeny
2020: 6-21 Nick Scott; 6-26 Jake Cheesman
2021: 5-3 Kit Rawlins; 5-5 Jake Cheesman; 5-18 Andrew Tanner; 5-26 Harry Scott; 5-31 John Elliott; 5-53 Martin Semmens
2022: 5-11 Jake Cheesman; 5-1 Charlie Bayley (Junior)
2024: 6-17 Nick Scott; 6-19 Jake Cheesman; 5-6 Isaac Pottle (Junior); 5-10 Ashutosh Gupta; 5-17 Suraj de Silva; 5-21 Neil Hudson; 5-42 Kit Rawlins
2025: 7-18 Jake Cheesman; 5-21 Michael Houghton; 5-29 Sam Martin (Junior); 5-61 Kit Rawlins
2026: 8-17 Jake Cheesman; 5-18 Freddie Mulder; 5-21 Zach Gillespie; 5-22 Tom Fordyce; 5-29 Martin Semmens; 5-33 Ashutosh Gupta; 5-36 Colin Croucher`;
// Batting honours: one line per year, "score Name" separated by ";" (* after the score means not out).
const BATTING_RAW=`1873: 43 Hon. Charles Hardinge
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
1937: 92 Frank Coulstock
1938: 110 D.R. Hoblyn
1947: 73 P. Du Buisson
1948: 43 Frank Coulstock
1950: 89 Herbert Hunter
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
2016: 180 Alexander Harbourne; 153* Alexander McDonald; 109* Ben Browning; 109* Nick Scott; 106* Graham Nicholls; 103 Martin Semmens; 100 David Smith
2017: 152* Richard Beyleveld; 117* Alexander Harbourne; 110 Mark Alexander; 104 Tim Elliott; 102* Graham Nicholls
2018: 165* James Beeny; 155 Graham Nicholls; 126* Alex Hanwell
2019: 125* Jake Cheesman; 124 James Beeny; 120 Adnan Qureshi; 111 Nick Scott; 107 Sean Alexander; 105* Graham Nicholls
2020: 145 James Beeny; 125* Hugh Freese; 119 Alexander McDonald; 117 Graham Nicholls; 102* Ashutosh Gupta; 101* Mark Alexander
2021: 154* Adam Ranson; 140* Hugh Freese; 139* James Beeny; 123 Adnan Qureshi; 113 Theo Rimmer; 113 David Smith; 107* Mark Alexander; 103 Alex Hanwell; 101* Ashutosh Gupta; 100* Barney Scott
2022: 187* Adam Ranson; 177 James Beeny; 139* Theo Rimmer; 113 Martin Semmens; 107* Ashraf Chaudhry; 100* Jake Cheesman
2023: 184* Adam Ranson; 148 James Beeny; 101* Neil Hudson; 101* Theo Rimmer
2024: 182* Adam Ranson; 164 James Beeny; 126* Ashraf Chaudhry; 101* Neil Hudson; 100* Ashutosh Gupta
2025: 184* Adam Ranson; 132* Theo Rimmer; 131 Joe Bradley; 102* Kyle Heins; 100* Kit Rawlins; 100* Martin Semmens; 100 Neil Hudson
2026: 196* Duncan Irens; 175* Adam Ranson; 170 Neil Hudson; 153* Jake Cheesman; 125* Graham Nicholls; 110 Ashutosh Gupta; 101 Jules Bass-Gualbert; 101 Tom Fordyce; 100* Ashraf Chaudhry; 100 Theo Rimmer`;

// Batting average honours: one line per year, "Year: Name".
const AVERAGE_RAW=`1935: D.R.A. Hoblyn
1936: D.R.A. Hoblyn
1937: A.G. Pawson
1938: D.R.A. Hoblyn
1939: Frank Coulstock
1949: D.G. Goodwin
1950: Herbert Hunter
1951: D.G. Goodwin
1952: R. Martin
1953: Herbert Hunter
1954: Herbert Hunter
1955: G. Butcher
1956: Valentine Du Buisson
1957: Herbert Hunter
1958: P. Gillespie
1959: Herbert Hunter
1960: Valentine Du Buisson
1961: Les Grayland
1962: Valentine Du Buisson
1963: K. Watters
1964: K. Watters
1965: K. Watters
1966: R.I.E. Carswell
1967: D.F. Brown
1968: K. Watters
1969: R.I.E. Carswell
1970: Richard Watters
1971: Richard Watters
1972: Richard Watters
1973: Richard Watters
1974: Richard Watters
1975: G.D. Lisle
1976: Richard Watters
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
1990: Richard Watters
1991: S.H. Leegood
1992: Richard Watters
1993: S.H. Leegood
1994: Rob Hunter
1995: S.H. Leegood
1996: M.J. Webb
1997: C. Mayo
1998: A. Zaltzman
1999: S.H. Leegood
2000: Rob Hunter
2001: S.H. Leegood
2002: Ian Mitchell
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
// Every player with a fielding catch or run out each season (club season stats files, Dec 2026). Wicket-keeping catches go on the keepers' board.
// Add (Junior) after a junior's name. Spell a player's name the same way every season: Club totals add up by name.
const FIELDING_RAW=`2026: Adam Ranson 20 1; Imogen Mace 12 1; Jake Cheesman 9 0; James Huddy 6 3; Theo Rimmer 8 0; Kit Rawlins 8 0; Freddie Mulder 7 0; David Smith 7 0; Harry Scott 6 1; Martin Semmens 6 1; Elaine Ducklin 5 2; Charlie Bayley 4 3; Dhruvin Patel 6 0; Charlie Scott 6 0; Ashutosh Gupta 5 0; Neil Hudson 5 0; Evo Boscowen 4 1; Saskia Imison 4 1; Erin Matthews 3 2; Jules Bass-Gualbert 4 0; Joe Bradley 4 0; Rory Calvocoressi 4 0; Mike Houghton 4 0; Alexander Irens 4 0; Duncan Irens 4 0; Peter Lyddon 4 0; Nick Scott 4 0; Andrew Tanner 4 0; Charlie Wilcher 4 0; Oliver Bellchambers 3 1; Oskar Sandfield 2 2; Alex Banks 3 0; Felicity Edwards 3 0; Tom Fordyce 3 0; Zac Howes 2 1; Lucas Howes 2 1; Florence Sandfield 2 1; Mekah Owens 2 1; Georgia Boutland 1 2; Ollie Warner 1 2; Benedict Allen 2 0; Matthew Berry 2 0; Max Collinson 2 0; Mike Cooper 2 0; Shivaan De Silva 2 0; Zach Gillespie 2 0; Alex Hanwell 2 0; Kyle Heins 2 0; William Huddy 2 0; Graham Nicholls 2 0; Stanley Nicholson 2 0; Alice O'Shea 2 0; Fred Parton 2 0; Charlie Rowe 2 0; Henry Taylor 2 0; Henry Whatling 2 0; Charlie Imison 1 1; Charlotte Imison 0 2; Georgie Stober 0 2; Henry Aldridge 1 0; Thomas Allen 1 0; Dhruv Arora 1 0; Daniel Beamish 1 0; Daniel Blake 1 0; Henry Brown 1 0; Charlie Cairns 1 0; Bibi Calvocoressi 1 0; Ashraf Chaudhry 1 0; Colin Croucher 1 0; Suraj de Silva 1 0; Isaac Findley 1 0; Jonathan Gillespie 1 0; Chris Goodwin 1 0; Robin Hall 1 0; Jack Heath 1 0; Hannah Humphreys 1 0; Dan Jansz 1 0; Zane Khaleeque 1 0; Nael Khan 1 0; Mukesh Khatain 1 0; Jesse Kritzinger 1 0; Simon Leegood 1 0; Carl Mace 1 0; Ollie Nicholl 1 0; Oliver Nickoll 1 0; Rob Noss 1 0; Edward O'Gorman 1 0; Artie Patrick 1 0; Emilia Porter 1 0; Oscar Pottle 1 0; Harriet Raynor 1 0; Jamie Rowe 1 0; Gaurav Shanker 1 0; Kaitlyn Spiers 1 0; Rosie Taylor 1 0; Yusuf Thanawala 1 0; Charles Walker 1 0; Tilly Wells 1 0; Andy Zaltzman 1 0; Susie Cooper 0 1; Rory Jansz 0 1; Alice Lawrence 0 1; Phoebe Mace 0 1; Thea Matthewman 0 1; Isaac Pottle 0 1; Caroline Sharp 0 1; Rocky Whatling 0 1; Tess Wilkinson 0 1
2025: Adam Ranson 27 3; Theo Rimmer 11 0; Jules Bass-Gualbert 9 0; Oliver Bellchambers 7 2; Alex Hanwell 8 0; Jake Cheesman 7 0; Oliver Nickoll 7 0; Alice O'Shea 6 1; Kit Rawlins 6 0; Charlie Scott 6 0; Nick Scott 6 0; Rory Calvocoressi 5 1; Isaac Pottle 5 1; James Huddy 5 0; Oscar Pottle 5 0; James Mullender 4 1; Ashutosh Gupta 3 2; Charlie Imison 3 2; Andrew Tanner 2 3; Charlie Bayley 4 0; Joe Bradley 4 0; Jasper Bridger-Wood 4 0; Zac Howes 4 0; Neil Hudson 4 0; Harry Mcgahn 4 0; Graham Nicholls 4 0; Dhruvin Patel 3 1; Alex Banks 3 0; Otto Bates 3 0; Trev Bayley 3 0; Ashraf Chaudhry 3 0; Suraj de Silva 3 0; Tom Fordyce 3 0; Imogen Mace 3 0; Megan Phillips 3 0; Gavin Richardson 3 0; Martin Semmens 3 0; Thomas Allen 2 1; Bibi Calvocoressi 2 1; Max Collinson 2 1; Lucas Howes 2 1; Charlie Rowe 1 2; Avyaya Arora 2 0; Dhruv Arora 2 0; Tom Conlon 2 0; Fred Griffiths 2 0; Robin Hall 2 0; Kyle Heins 2 0; Duncan Irens 2 0; Harry Scott 2 0; Grace Brincat 1 1; James Bristow 1 1; Mike Cooper 1 1; Daniel Imison 1 1; Erin Matthews 1 1; Henry Whatling 1 1; Elizabeth Woolman 1 1; Andy Zaltzman 1 1; Martha Kewell 0 2; Henry Aldridge 1 0; C. Bailey 1 0; James Beeny 1 0; Edward Brincat 1 0; Charlie Cairns 1 0; Charlie Christmas 1 0; Da Silva 1 0; Shivaan De Silva 1 0; Elaine Ducklin 1 0; Rufus Fletcher 1 0; Zach Gillespie 1 0; M. Graham 1 0; Grant Gray 1 0; Angus Hay 1 0; Rory Jansz 1 0; Simon Leegood 1 0; Peter Lyddon 1 0; Will Lyddon 1 0; Phoebe Mace 1 0; Archie May 1 0; Freddie Mulder 1 0; Stanley Nicholson 1 0; Hinesh Pandya 1 0; Ben Powell 1 0; Billail Rasheed 1 0; Joe Rawlins 1 0; Milly Rowe 1 0; Kaitlyn Spiers 1 0; Georgie Stober 1 0; Eamon Tighe 1 0; Charles Walker 1 0; Ethan White 1 0; Simon Williams 1 0; Matilda Cross 0 1; Alice Lawrence 0 1; Oscar May 0 1; Beth Smart 0 1; Eddie Spiers 0 1
2024: Adam Ranson 29 0; Charlie Scott 15 0; Theo Rimmer 11 0; Jake Cheesman 9 0; Alice O'Shea 3 6; James Mullender 8 0; Oliver Bellchambers 6 2; Andrew Tanner 7 0; Maggie York 4 3; James Beeny 6 0; Ashraf Chaudhry 6 0; Saskia Imison 6 0; Kit Rawlins 6 0; Grace Brincat 5 1; Bibi Calvocoressi 3 3; Peter Lyddon 5 0; Charlie Rowe 5 0; James Huddy 4 1; Neil Hudson 4 1; Aydin Turner 4 1; Grant Gray 4 0; Alex Hanwell 4 0; Graham Nicholls 4 0; Dhruvin Patel 4 0; Harry Scott 4 0; Erin Matthews 3 1; Rory Calvocoressi 2 2; Ben Browning 3 0; Colin Croucher 3 0; Suraj de Silva 3 0; Chandeera Dewayalage 3 0; Tom Fordyce 3 0; Ashutosh Gupta 3 0; Mike Houghton 3 0; Will Lyddon 3 0; Nick Scott 3 0; Roderick Wickens 3 0; Shivaan De Silva 2 1; Florence York 2 1; Steven Alexander 2 0; Avyaya Arora 2 0; James Bentley 2 0; Theo Calvocoressi 2 0; Robin Hall 2 0; Kyle Heins 2 0; Charlie Imison 2 0; Nick Labuschagne 2 0; Stanley Nicholson 2 0; Hinesh Pandya 2 0; Isaac Pottle 2 0; Joe Rawlins 2 0; Martin Semmens 2 0; David Smith 2 0; Thomas Allen 2 0; Alex Banks 1 1; Mike Cooper 1 1; Imogen Mace 1 1; Kaitlyn Spiers 1 1; Tilly Bridger-Wood 0 2; Dhruv Arora 1 0; Richard Banks 1 0; Trev Bayley 1 0; Joe Bradley 1 0; Jasper Bridger-Wood 1 0; Edward Brincat 1 0; Alix Calvocoressi 1 0; Milo Curra 1 0; Zac Howes 1 0; Alister Keeler 1 0; Zane Khaleeque 1 0; Sam Martin 1 0; Henry Mayne 1 0; Edward O'Gorman 1 0; Joshua Raynor 1 0; Jamie Rowe 1 0; Jay Singh 1 0; Olivia Walker 1 0; Henry Whatling 1 0; Simon Williams 1 0; Charlie Bayley 0 1; Milly Rowe 0 1; Charlie Smith 0 1; Ethan White 0 1
2023: Adam Ranson 16 2; Jake Cheesman 12 2; James Beeny 12 0; Kit Rawlins 10 1; Kyle Heins 7 1; Neil Hudson 7 0; Theo Rimmer 7 0; Andrew Tanner 7 0; Sam Hunt 6 0; Graham Nicholls 6 0; Billail Rasheed 6 0; Bibi Calvocoressi 4 2; Nick Scott 5 0; David Smith 4 1; Alexander O'Shea 3 2; Charlie Rowe 3 2; John Boyden 4 0; Trev Bayley 3 0; Mike Houghton 3 0; Simon Leegood 3 0; Adnan Qureshi 3 0; Harry Scott 3 0; Maggie York 3 0; Ben Powell 2 1; Rory Calvocoressi 1 2; Zac Howes 1 2; Richard Banks 2 0; Edward Brincat 2 0; Saskia Imison 2 0; Dan Momemont 2 0; Martin Semmens 2 0; Henry Smith 2 0; Chris Young-Wootton 2 0; Daniel Imison 1 1; Charlie Scott 1 1; Aydin Turner 1 1; Erin Matthews 0 2; Steven Alexander 1 0; Rashid Aslam 1 0; Jules Bass-Gualbert 1 0; James Bentley 1 0; Grace Brincat 1 0; Theo Calvocoressi 1 0; Ashraf Chaudhry 1 0; Colin Croucher 1 0; Suraj de Silva 1 0; Chandeera Dewayalage 1 0; Sajeevan Dheeraj 1 0; Tom Fordyce 1 0; George Foster Kemp 1 0; Ashutosh Gupta 1 0; Robin Hall 1 0; Alex Hanwell 1 0; K. Heinz 1 0; Peter Lyddon 1 0; Sam Martin 1 0; Henry Mayne 1 0; Elliott O'shea 1 0; Isaac Pottle 1 0; Zach Unknown 1 0; Simon Williams 1 0; Florence York 1 0; Milo Curra 0 1; Ellis Douglas 0 1; Alfie Hinder 0 1; Will Lyddon 0 1; Imogen Mace 0 1; James Mullender 0 1
2022: Adam Ranson 23 2; Andrew Tanner 11 2; Jake Cheesman 9 0; Ashutosh Gupta 7 1; Adnan Qureshi 7 1; James Maakestad 6 2; Neil Hudson 7 0; Graham Nicholls 6 0; Nick Scott 6 0; Henry Smith 6 0; Alex Hanwell 5 1; Harry Scott 5 1; Keith Stone 5 1; James Beeny 5 0; Simon Leegood 5 0; Charlie Scott 5 0; Krishna Pitalla 4 1; John Boyden 4 0; Harri Cobley 4 0; Rory Calvocoressi 3 1; Mike Cooper 3 1; Hugh Freese 3 1; Peter Lyddon 3 1; Theo Rimmer 3 1; Charlie Bayley 2 2; Milly Rowe 2 2; Florence York 1 3; Ashraf Chaudhry 3 0; Shahab Muhammad 3 0; Ben Powell 3 0; Kit Rawlins 3 0; Tyler Weekes 3 0; Raj Gupta 2 1; Alexander O'Shea 2 1; Billail Rasheed 2 1; Maggie York 0 3; Mark Alexander 2 0; Kyle Heins 2 0; James Hilburn 2 0; Mike Houghton 2 0; Will Lyddon 2 0; George Mylod 2 0; Stanley Nicholson 2 0; Alice O'Shea 2 0; David Smith 2 0; Simon Williams 2 0; Chris Young-Wootton 2 0; Colin Croucher 1 1; Martin Semmens 1 1; Thomas Allen 1 0; Alex Banks 1 0; Theo Calvocoressi 1 0; Scott Conway 1 0; Rob Dolby 1 0; Alister Keeler 1 0; Alexander McDonald 1 0; Barney Scott 1 0; Aydin Turner 1 0; A. Waduge 1 0; Ben Watkins 1 0; Tom Westgate 1 0; Charlie Williams 1 0; Horace Zaltzman 1 0; Grace Brincat 0 1; Bibi Calvocoressi 0 1; Daniel Imison 0 1; James Mullender 0 1; Charlie Rowe 0 1; Kobi Smith 0 1
2021: Adam Ranson 19 2; Jake Cheesman 17 1; James Beeny 11 1; Steven Alexander 7 2; Daniel Imison 6 3; Adnan Qureshi 7 1; Nick Scott 7 0; Hugh Freese 6 1; Tim Elliott 4 3; Neil Hudson 4 2; Theo Calvocoressi 3 3; Ashutosh Gupta 3 3; Graham Nicholls 5 0; Mike Cooper 3 2; Thomas Allen 4 0; John Boyden 4 0; Will Lyddon 4 0; Martin Semmens 4 0; Andrew Tanner 4 0; Alex Hanwell 3 1; Tom Scott 3 1; Harry Scott 2 2; Richard Powell 1 3; Scott Conway 3 0; Martin Lear 3 0; Shahab Muhammad 3 0; Ben Powell 3 0; Kit Rawlins 3 0; Sajeevan Dheeraj 2 1; Mark Alexander 2 0; Alex Banks 2 0; James Hilburn 2 0; Faizan Khan 2 0; Simon Leegood 2 0; Raj Mani 2 0; Hinesh Pandya 2 0; Theo Rimmer 2 0; Charlie Williams 2 0; Rory Calvocoressi 1 1; Ollie Marsh 1 1; Chris Young-Wootton 1 1; Keith Stone 0 2; Sean Alexander 1 0; Jon Bellingham 1 0; Kobus Brink 1 0; Rupert Calvocoressi 1 0; Alex Chalke 1 0; Ashraf Chaudhry 1 0; Benjy Dekker 1 0; Alan Douglas 1 0; John Elliott 1 0; Tom Fordyce 1 0; Raj Gupta 1 0; Kyle Heins 1 0; Ronak Joshi 1 0; James Maakestad 1 0; Richard Maltz 1 0; Steve Marsland 1 0; Luke McAvoy 1 0; Joe Mylod 1 0; Dave Norman 1 0; Elliott O'shea 1 0; Will Press 1 0; Billail Rasheed 1 0; Barney Scott 1 0; Matt Sharp 1 0; Kobi Smith 1 0; David Smith 1 0; Jack Stone 1 0; Noah Wheatley 1 0; Hugh Mark 0 1; Alexander O'Shea 0 1; Harshad Shitole 0 1
2020: James Beeny 15 1; Jake Cheesman 15 0; Steven Alexander 9 1; Tom Fordyce 8 2; Alexander McDonald 9 0; Will Lyddon 7 2; Harry Scott 7 0; Alex Hanwell 6 0; Nick Scott 6 0; Adnan Qureshi 4 1; Mike Cooper 4 0; Daniel Imison 4 0; Iain Jones 4 0; Ronak Joshi 4 0; Graham Nicholls 4 0; Hinesh Pandya 4 0; Neil Hudson 3 1; Andrew Tanner 3 1; John Boyden 3 0; Scott Conway 3 0; Hugh Freese 3 0; Simon Leegood 3 0; Peter Lyddon 3 0; Andrew Peto 3 0; David Smith 3 0; Raj Mani 2 1; Adam Snaith 2 1; Mark Alexander 2 0; Alex Chalke 2 0; Ashutosh Gupta 2 0; Kit Rawlins 2 0; Duncan Sinclair 2 0; Charlie Williams 2 0; Chris Young-Wootton 2 0; John Elliott 1 1; Alex Banks 0 2; Thomas Allen 1 0; Jules Bass-Gualbert 1 0; Trev Bayley 1 0; Matthew Berry 1 0; Alan Douglas 1 0; Elodie Harbourne 1 0; Zane Khaleeque 1 0; Martin Lear 1 0; Shahab Muhammad 1 0; James Mullender 1 0; Liam Porritt 1 0; Ben Powell 1 0; Richard Powell 1 0; Barney Scott 1 0; Martin Semmens 1 0; Simon Williams 1 0; Jack Pavey 0 1
2019: Jake Cheesman 14 5; Steven Alexander 16 0; Graham Nicholls 12 0; Nick Scott 12 0; James Beeny 7 4; Simon Williams 7 1; Faizan Khan 6 0; Muhammed Farooqui 5 0; Raj Mani 5 0; Lewis McKissick 5 0; Harry Scott 4 1; Mark Alexander 4 0; John Boyden 4 0; Martin Lear 4 0; Liam Porritt 4 0; Neil Hudson 2 2; Adam Snaith 3 0; Neil Stone 3 0; Chris Bass Gualbert 2 0; Trev Bayley 2 0; Salman Butt 2 0; Mike Cooper 2 0; Colin Croucher 2 0; Iain Jones 2 0; Simon Leegood 2 0; Will Lyddon 2 0; Luke McAvoy 2 0; Adam Pooley 2 0; Ben Powell 2 0; Adnan Qureshi 2 0; Matt Sharp 2 0; John Suart 2 0; Simon Whatling 2 0; Sean Alexander 1 1; Matthew Berry 1 1; John Grice 1 1; James Mullender 1 1; Chantel Alexander 1 0; Ben Allatt 1 0; Jules Bass-Gualbert 1 0; Simon Coop 1 0; Barak Farooqui 1 0; Raj Gupta 1 0; Alex Hanwell 1 0; Elodie Harbourne 1 0; Zane Khaleeque 1 0; Stephen Lowe 1 0; Alexander McDonald 1 0; Hinesh Pandya 1 0; Kit Rawlins 1 0; Charles Walker 1 0; Chris Young-Wootton 0 1
2018: Simon Williams 15 0; Jake Cheesman 11 0; Muhammed Farooqui 10 0; James Beeny 9 0; Steven Alexander 8 0; Will Lyddon 4 4; Nick Scott 7 0; Ben Powell 6 1; Sean Alexander 5 1; Alexander McDonald 4 2; Trev Bayley 5 0; Matthew Berry 4 0; Alex Hanwell 4 0; Adnan Qureshi 4 0; David Smith 4 0; Alan Douglas 3 1; Hinesh Pandya 3 1; Martin Semmens 3 1; Sam Hunt 3 0; Martin Lear 3 0; Peter Lyddon 3 0; Graham Nicholls 3 0; Ben Watkins 3 0; Barney Scott 2 1; Mark Alexander 2 0; Richard Banks 2 0; Alex Banks 2 0; David Crummey 2 0; Joe Moxham 2 0; Adam Pooley 2 0; Charles Walker 2 0; Thomas Allen 1 1; Tom Fordyce 1 1; Iain Jones 1 1; Nigel Keess 1 1; Cosmo Warner 1 1; John Boyden 1 0; Simon Coop 1 0; Neil Hudson 1 0; Rasiah Kangaiveniyan 1 0; Simon Leegood 1 0; Luke McAvoy 1 0; Marcus O'Riordan 1 0; Andrew Peto 1 0; Harry Scott 1 0; Mika Van Zyl 1 0; Simon Whatling 1 0; Josh Wilcox 1 0; Chris Young-Wootton 1 0; Chantel Alexander 0 1; Luke Forbes 0 1
2017: Nick Scott 12 0; Jake Cheesman 7 5; Ben Browning 10 1; Steven Alexander 9 2; Graham Nicholls 10 0; Will Lyddon 4 3; Mark Alexander 6 0; Luke McAvoy 6 0; Hinesh Pandya 6 0; Albert Ray 5 1; Muhammed Farooqui 5 0; Raj Mani 5 0; Iain Jones 4 1; Simon Williams 3 2; Alan Douglas 4 0; Alexander Harbourne 4 0; Peter Lyddon 4 0; Liam Porritt 4 0; Alex Banks 3 1; Rasiah Kangaiveniyan 3 1; Alexander McDonald 3 1; Richard Beyleveld 3 0; John Boyden 3 0; Tim Elliott 3 0; Barney Scott 3 0; Martin Semmens 3 0; David Smith 3 0; Richard Banks 2 0; Matthew Berry 2 0; Simon Coop 2 0; Joshi Johnson 2 0; Stephen Lowe 2 0; Raine Steadman 2 0; Simon Leegood 1 1; Adnan Qureshi 1 1; Geoff Ray 1 1; Hamish Cloke 1 0; Andrew Harbourne 1 0; Elodie Harbourne 1 0; Jim Howie 1 0; Ronak Joshi 1 0; Nigel Keess 1 0; Bilal Khan 1 0; Johnny Meardon 1 0; Andrew Peto 1 0; Ben Powell 1 0; Adam Ranson 1 0; Ben Watkins 1 0; Chris Young-Wootton 1 0; Colin Croucher 0 1; Sam Hume-Kendall 0 1; Charlie Williams 0 1
2016: Jake Cheesman 18 1; Ben Browning 11 1; David Smith 10 0; Graham Nicholls 9 0; Alexander Harbourne 8 0; Hinesh Pandya 8 0; Iain Jones 6 1; Rasiah Kangaiveniyan 6 1; Nick Scott 6 1; Alexander McDonald 5 1; John Boyden 5 0; Luke McAvoy 5 0; Eltheo Vandermeulan 2 3; Richard Banks 4 0; Muhammed Farooqui 4 0; Albert Ray 4 0; Tim Elliott 3 0; Tom Fordyce 3 0; Simon Leegood 3 0; Will Lyddon 3 0; George Moynihan 3 0; Joe Mylod 3 0; Mike Smith 3 0; Peter Lyddon 2 1; Martin Semmens 2 1; Tonvir Ahmed 2 0; Mark Alexander 2 0; Steven Alexander 2 0; Kyle Loring 2 0; Raj Mani 2 0; Andrew Peto 1 1; T. Batson 1 0; Matthew Berry 1 0; Colin Croucher 1 0; Alex Hanwell 1 0; Elodie Harbourne 1 0; Anil Varghese John 1 0; Ronak Joshi 1 0; Nigel Keess 1 0; Ralph Lavercombe 1 0; Johnny Maltz 1 0; Richard Maltz 1 0; Louis Monroe 1 0; Lewis Monrou 1 0; Jason Perry 1 0; Richie Rudden 1 0; Iqbal Sidhu 1 0; Ollie Kirwan 0 1
2015: Cameron Sturrock 17 1; Iqbal Sidhu 10 0; Jake Cheesman 9 0; Nick Scott 9 0; Tom Fordyce 8 1; Rasiah Kangaiveniyan 7 1; Hinesh Pandya 6 1; John Boyden 6 0; Graham Nicholls 4 1; Tim Elliott 4 0; Sam Hunt 4 0; Kyle Loring 4 0; John Suart 4 0; Alexander McDonald 3 0; David Smith 3 0; Ben Browning 2 1; Dominic Barnes 2 0; Miguel Cordosa 2 0; Nick Jesson 2 0; Iain Jones 2 0; Dominic Lanaway 2 0; Peter Lyddon 2 0; Raj Mani 2 0; Geoff Ray 2 0; Jerry Cummins 1 1; Mark Alexander 1 0; Mike Croft 1 0; Chris Hammond 1 0; Will Lyddon 1 0; K. Patel 1 0; Andrew Peto 1 0; Liam Porritt 1 0; Martin Semmens 1 0; Jack Thompson 1 0; Cosmo Warner 1 0; Simon Williams 1 0; Chris Young-Wootton 1 0; Joe Drown 0 1; George Moynihan 0 1
2014: Ben Browning 14 2; Sam Hunt 9 0; Tim Elliott 8 0; Alexander McDonald 7 0; Graham Nicholls 7 0; Rasiah Kangaiveniyan 6 0; John Boyden 5 1; Mike Croft 4 1; K. Patel 4 1; William Holme 3 2; Sean Axtell 4 0; Joe Drown 4 0; Tom Elliott 4 0; Kyle Loring 4 0; Peter Lyddon 4 0; Dominic Lanaway 3 1; Roy Axtell 3 0; Adam Axtell 3 0; Dominic Barnes 3 0; Colin Croucher 3 0; Nick Scott 3 0; Simon Williams 3 0; Jake Cheesman 2 1; Richard Banks 2 0; Jerry Cummins 2 0; Simon Leegood 2 0; Faisal Rafiq 2 0; David Smith 2 0; Chris Young-Wootton 2 0; Alex Banks 1 0; Mick Browning 1 0; Mark Lower 1 0; Will Lyddon 1 0; Liam Porritt 1 0; Geoff Ray 1 0; Albert Ray 1 0; Martin Semmens 1 0; Mike Smith 1 0; John Taylor 1 0
2013: Michael Koster 12 1; Ben Browning 9 0; Andrew Sharp 7 0; Simon Leegood 6 0; Kyle Loring 6 0; Graham Nicholls 5 0; Nick Scott 4 1; Bruce Crombie 4 0; Sam Hunt 4 0; David Smith 4 0; John Taylor 4 0; William Holme 2 2; Ed Hill 3 0; Dominic Lanaway 3 0; Alexander McDonald 3 0; Chris Rowley 3 0; Sean Axtell 2 1; Tim Elliott 2 0; Rasiah Kangaiveniyan 2 0; Will Lyddon 2 0; Faisal Rafiq 2 0; Martin Semmens 2 0; Roy Axtell 1 1; Dan Riley 1 1; Mark Alexander 1 0; Richard Banks 1 0; Colin Croucher 1 0; Mark Lower 1 0; Alex Banks 0 1; John Boyden 0 1; John Mowat 0 1; Simon Williams 0 1
2012: Kashka Crampton 12 0; Roy Axtell 7 0; John Taylor 6 1; Richie Rudden 6 0; Nick Scott 6 0; David Smith 4 1; William Holme 2 3; John Boyden 4 0; Tim Elliott 3 0; Charlie Hill 3 0; Simon Leegood 3 0; Tyrone Rankin 3 0; John Mowat 2 1; Sean Axtell 2 0; Matthew Berry 2 0; Ben Browning 2 0; Ed Hill 2 0; Dan Riley 2 0; Martin Semmens 2 0; Andrew Sharp 2 0; Adam Snaith 2 0; Mark Alexander 1 0; Adam Axtell 1 0; Alex Banks 1 0; Mike Croft 1 0; Joe Drown 1 0; Michael Koster 1 0; Dominic Lanaway 1 0; Julius Marshal 1 0; Daniel McBirnie 1 0; Alexander McDonald 1 0; Nigel Riley 1 0; Jeames Stewart 1 0; Will Street 1 0; Phil Garland 0 1; David Lipsham 0 1; Peter Lyddon 0 1
2011: Richie Rudden 9 1; Nick Scott 8 2; John Boyden 8 1; Roy Axtell 7 0; Dan Riley 6 1; Sam Drown 6 0; George Treadwell 6 0; Martin Semmens 4 1; Tim Elliott 4 0; Ed Hill 4 0; Mark Lower 4 0; Ross McDonald 4 0; Liam Porritt 4 0; Charlie Hill 3 0; Michael Koster 3 0; Kyle Loring 3 0; Graham Nicholls 3 0; Andrew Sharp 3 0; John Taylor 3 0; Chris Young-Wootton 3 0; William Holme 2 1; Alexander McDonald 2 1; Sean Axtell 2 0; Ben Browning 2 0; David Christoff 2 0; Mike Croft 2 0; Sam Hunt 2 0; J. O'Riordan 2 0; Tom Outterside 2 0; Kenneth Sayers 2 0; Jurgen Strubel 2 0; Edmund Thompson 2 0; Kenny Perry 1 1; Matthew Leppard 1 1; Adam Axtell 1 0; Joe Drown 1 0; Luke French 1 0; Nigel Keess 1 0; Simon Leegood 1 0; Richard Maltz 1 0; Oliver McInnis 1 0; Thomas Outerside 1 0; Mark Reay 1 0; Nigel Riley 1 0; David Smith 1 0; Scott Lock 0 1; Daniel McBirnie 0 1; Marcus O'Riordan 0 1; Jack Thompson 0 1
2010: Michael Koster 14 1; Nick Scott 11 0; John Boyden 10 1; Graham Nicholls 10 0; Matthew Te Water Naude 9 1; David Smith 7 0; Roy Axtell 6 0; Stuart Coe 6 0; Jack Thompson 6 0; John Mowat 4 1; Simon Leegood 4 0; Mark Lower 4 0; Martin Semmens 4 0; Daniel McBirnie 3 0; Ross McDonald 3 0; Tom Outterside 3 0; Richie Rudden 3 0; William Holme 2 1; Peter Lyddon 2 0; Sean Axtell 1 1; Richard Banks 1 1; Alex Banks 1 0; Sampeth Brindna 1 0; B. Carswell 1 0; Tom Critchley 1 0; Mike Croft 1 0; Jerry Cummins 1 0; Sam Drown 1 0; Tim Elliott 1 0; Steve Freeman 1 0; P. Green 1 0; James Heasman 1 0; Kyle Loring 1 0; Johnny Maltz 1 0; M. McMorran 1 0; Tom Membrey 1 0; Liam Porritt 1 0; Andrew Sharp 1 0; Chris Taylor 1 0; George Treadwell 1 0; Alex Richardson 0 1
2009: Michael Koster 22 1; Craig Dargie 17 1; John Boyden 10 0; Jonty Van Der Meulen 7 1; Nick Jesson 6 0; John Taylor 5 1; John Mowat 5 0; David Smith 5 0; Simon Hockley 4 0; Mark Lower 4 0; Derek Miller 4 0; Faisal Rafiq 3 0; Martin Semmens 3 0; Richard Banks 2 1; William Holme 2 1; Tom Fordyce 2 0; Simon Leegood 2 0; Graham Nicholls 2 0; Mark Alexander 1 0; Mike Croft 1 0; Jerry Cummins 1 0; James Freeman 1 0; George Horobin 1 0; Nigel Keess 1 0; Gary Lehain 1 0; Johnny Maltz 1 0; Geoff Ray 1 0; Richie Rudden 1 0; Nick Scott 1 0; Andy Zaltzman 1 0
2008: Bas Simpson 14 0; Simon Hockley 9 0; John Boyden 7 0; David Smith 6 0; Tom Fordyce 4 0; Michael Koster 4 0; Simon Leegood 4 0; Mark Lower 4 0; Mike Smith 4 0; Dave Charlesworth 3 0; Rex Dinnage 3 0; Gary Lehain 3 0; John Mowat 3 0; James Freeman 2 1; J. Bone 2 0; Pat Brown 2 0; Tim Elliott 2 0; Derek Miller 2 0; Geoff Ray 2 0; Richie Rudden 2 0; George Horobin 1 1; Jerry Cummins 1 0; Oliver Holme 1 0; Sebastian Maltz 1 0; Garry Sturrock 1 0; William Holme 0 1
2007: Mike Smith 8 0; John Mowat 5 0; David Smith 4 0; D. Freeman 3 0; Simon Hockley 3 0; Gary Lehain 3 0; Cliff Mitchell 3 0; Richie Rudden 3 0; Richard Banks 2 0; M. Colgate 2 0; Peter Eames 2 0; J- Harrison 2 0; Adam Maltz 2 0; Geoff Ray 2 0; Dave Charlesworth 1 0; Tom Fordyce 1 0; H. Fredericks 1 0; Steve Freeman 1 0; James Freeman 1 0; William Holme 1 0; George Horobin 1 0; Nick Jesson 1 0; Michael Meade 1 0; Derek Miller 1 0; Richard Watters 1 0
2006: Richard Banks 2 0; Chris Hammond 2 0; J. Bone 1 0; M. Colgate 1 0; Rex Dinnage 1 0; James Freeman 1 0; William Holme 1 0; Hunter 1 0; Michael Meade 1 0; Cliff Mitchell 1 0; John Mowat 1 0; R. Simmmonds 1 0; Mike Smith 1 0; Richard Watters 1 0; J. Watters 1 0; Webb 1 0
2005: J. Watters 2 0; John Boyden 1 0; Dave Charlesworth 1 0; Rex Dinnage 1 0; Adam Maltz 1 0; Cliff Mitchell 1 0; Monk 1 0; Smith 1 0
2004: Ali Fg 2 0; Cheasman 1 0; James Heasman 1 0; Ives 1 0; Colville 0 1
2003: Richard Watters 3 0; J- Freeman 1 0; Oliver Holme 1 0; Marchant 1 0
2002: Chris Hammond 1 0; John Lambert 1 0; Cliff Mitchell 1 0
2001: Rob Hunter 3 0; Paul Brown 2 0; Cliff Mitchell 2 0; Ian Mitchell 1 0; Mike Smith 1 0; M. Walker 1 0
2000: P. Holdaway 1 0; R.M. Little 1 0; T. Seagaller 1 0
1999: Cliff Mitchell 3 0; Michael Meade 2 0; Nicholas Witteveen 2 0; Amon 1 0; John Boyden 1 0; Henry Cox 1 0; Tim Elliott 1 0; Rob Hunter 1 0; D. Mead 1 0; Derek Miller 1 0; Nyman 1 0; David Smith 1 0; Vaughan 1 0; Andy Zaltzman 1 0
1998: Rob Hunter 1 0; Cliff Mitchell 1 0; B. Yarde-Buller 1 0
1997: J. Fuller-Rowell 1 0; Nigel Keess 1 0; David Meade 1 0; Sean Robertson 1 0; C. Smith 1 0; Ken Watters 1 0
1996: J. Fuller-Rowell 1 0; Mark Jenner 1 0; Simon Leegood 1 0; D. Mead 1 0; Ian Mitchell 1 0; Geoff Ray 1 0; Nick Ward 1 0; Richard Watters 1 0
1995: C. Beetham 3 0; Duncan Ives 3 0; Tim May 2 0; Rob Hunter 2 0; Charles Williamson 2 0; Nick Byrne 1 0; J. Fuller-Rowell 1 0; A. Green 1 0; Jim Lambert 1 0; Simon Leegood 1 0; Jim Littlechild 1 0; M. Mounsteuh 1 0; Nicholson 1 0; A. Sambrooke 1 0
1994: John Lambert 2 0; Michael Meade 2 0; Derek Miller 2 0; Richard Banks 1 0; John Boyden 1 0; Gerard Cornforth 1 0; Mark Jenner 1 0; Ian Mitchell 1 0
1993: John Hicks 2 1; John Morris 2 0; George Cooper 1 0; Jim Lambert 1 0; I. Seath 1 0; Richard Watters 0 1
1992: Duncan Ives 2 0; John Lambert 1 0; Derek Miller 1 0; Seath 1 0
1991: John Lambert 2 0; Gerard Cornforth 1 0; John Darby 1 0; Jim Littlechild 1 0; Dave Morris 1 0; Richard Pickles 1 0; David Walshe 1 0
1990: Michael Meade 2 0; Alan Robertson 2 0; David Smith 2 0; T. Bones 1 0; Gerard Cornforth 1 0; John Hicks 1 0; Jim Littlechild 1 0; Manville 1 0; Ian Mitchell 1 0; Richard Pickles 1 0; S. Pickles 1 0; Geoff Ray 1 0; Richard Watters 0 1
1989: Derek Miller 2 0; Richard Pickles 1 0
1988: M. Latter 2 0; Davidson 1 0; John Hicks 1 0; John Lambert 1 0; P. Mepham 1 0; Paul Rudden 1 0
1987: Simon Leegood 2 0; Carlton Carugati 1 0; John Hyde 1 0; John Lambert 1 0; Paul Rudden 1 0
1986: Mark Jenner 2 0; Jim Littlechild 2 0; Ken Watters 2 0; John Darby 1 0; John Hyde 1 0; David Meade 1 0; David Williams 1 0; John Hicks 0 1
1985: Alan Robertson 18 0; Jim Littlechild 17 0; Mark Jenner 9 0; Neil Fowler 7 0; Derek Miller 6 0; John Lambert 6 0; Peter Coleman 6 0; D. Mead 5 0; Paul Rudden 5 0; Nick Irens 4 0; Michael Meade 4 0; Tim Smith 4 0; Keith Hemstalk 3 1; John Boyden 3 0; P. Curtis 3 0; John Hicks 3 0; Ken Watters 3 0; Carlton Carugati 2 0; John Darby 2 0; John Hyde 2 0; Tim Marriott 2 0; David Meade 2 0; Matthew Mimms 2 0; Chris Salkeld 2 0; T. Watters 2 0; Vic Freeman 1 0; Angus Irens 1 0; David Lock 1 0; F. Manville 1 0; T. Marriott 1 0; Geoff Ray 1 0; M. Smith 1 0
1984: F. Manville 2 0; Ken Watters 2 0; Neil Fowler 1 0; E. Fowler 1 0; Ken Hyde 1 0; John Hyde 1 0; John Lambert 1 0; Jim Littlechild 1 0; Matthew Mimms 1 0; Prior 1 0; Geoff Ray 1 0; Chris Salkeld 1 0
1983: John Jenner 11 0; Peter Huxford 9 0; Ken Watters 9 0; Jim Littlechild 8 0; Alan Robertson 8 0; Chris Salkeld 8 0; John Lambert 8 0; John Boyden 6 0; Geoff Ray 6 0; Chris Robertson 6 0; Mark Jenner 5 0; J. Butcher 4 0; Neil Fowler 4 0; John Hicks 4 0; Paul Rudden 4 0; John Darby 3 0; Keith Hemstalk 3 0; John Kerby 3 0; Peter Endean 2 0; Brian Milns 2 0; Matthew Mimms 2 0; Tim Smith 2 0; M. Fowler 1 0; Nick Heesom 1 0; Ken Hyde 1 0; David Lock 1 0; B. Milne 1 0; Leonard Parker 1 0; James Wattenbach 1 0; Ed Watters 1 0; Richard Watters 0 1
1982: James Wattenbach 2 0; Peter Endean 1 0; Nick Heesom 1 0; John Kerby 1 0; Brian Milns 1 0; Richard Watters 0 1
1981: Alan Robertson 9 0; Jim Littlechild 7 0; John Lambert 6 1; Dave Dixon 6 0; Chris Robertson 6 0; Ken Watters 5 1; Ken Hyde 5 0; Brian Milns 5 0; N. Bennett 4 0; John Darby 4 0; Keith Hemstalk 4 0; Nick Irens 4 0; Mark Jenner 4 0; Matthew Mimms 4 0; Ed Watters 4 0; John Kerby 3 0; Geoff Ray 3 0; Phil Hazeldine 2 0; John Hicks 2 0; Michael Meade 2 0; Chris Salkeld 2 0; R. Scott 2 0; Tim Smith 2 0; Leonard Parker 1 1; Paul Bailey 1 0; Matt Brown 1 0; Peter Endean 1 0; John Preston 1 0; James Wattenbach 1 0
1980: John Lambert 1 0; Alan Robertson 1 0; Richard Watters 0 1
1979: Brian Kerby 1 0; Michael Morris 1 0; Leonard Parker 1 0; Ken Watters 1 0; Geoff Ray 0 1; Richard Watters 0 1
1978: Nick Hill 2 0; Richard Watters 2 0; Paul Bailey 1 0; Matt Brown 1 0; Philip Kerby 1 0; Chris Salkeld 1 0
1977: David Beater 3 0; John Darby 1 0; John Hicks 1 0; Richard Watters 1 0; Tim Smith 0 1
1976: Dave Dixon 0 2; A. Burrows 1 0; Vic Freeman 1 0; Ken Hyde 1 0; John Lambert 1 0; Ed Watters 1 0
1975: Colin Clarke 1 0; Colin Fry 1 0; Dave Dixon 0 1
1974: Colin Clarke 1 0; John Hicks 1 0
1973: John Lambert 1 0
1971: A. Dixon 1 0; John Hemsley 1 0; D. Hill 1 0; John Preston 1 0; Ken Watters 1 0
1970: Keith Mills 2 0; John Apps 1 0; Richard Carswell 1 0; Alan Hill 1 0; David Lock 1 0; Geoff Ray 1 0
1969: J. Fordyce 2 0; Alan Hill 2 0; G. Warren 2 0; Daniel Brown 1 0; P. Coulstock 1 0; Valentine Du Buisson 1 0; John Lambert 1 0; Jim Littlechild 1 0; Michael Meade 1 0; John Preston 1 0; Geoff Ray 1 0; Ken Watters 1 0; Dave Dixon 0 1
1968: Colin Clarke 2 0; Ed Watters 2 0; Eddie Meade 2 0; Vic Freeman 1 0; M. Hudson 1 0; Keith Mills 1 0; Ken Watters 1 0; John Lambert 0 1
1967: Keith Mills 9 0; J. Carswell 8 0; Ed Watters 8 0; Ken Watters 7 0; W. Apps 6 0; J. Lambert 5 0; Daniel Brown 4 0; Colin Clarke 4 0; John Preston 4 0; P. Raymond 4 0; Richard Carswell 3 0; Herbert Hunter 3 0; Eddie Meade 3 0; Vic Freeman 2 0; P. Headland 2 0; R. Marlow 2 0; Richard Watters 2 0; G. Apps 1 0; J. Fordyce 1 0; D. Goodwin 1 0; Les Grayland 1 0; Alan Hill 1 0; S. Humphrey 1 0; C. Marlow 1 0; Hugh Maude 1 0; Dave Dixon 0 1
1966: D. Hunter 2 0; D. Goodwin 1 0; J. Lambert 1 0; C. Marlow 1 0; Hugh Maude 1 0
1965: Keith Mills 12 0; J. Lambert 11 0; Eddie Meade 9 0; Colin Clarke 8 0; Les Grayland 8 0; Dave Dixon 6 0; Vic Freeman 5 1; J. Carswell 5 0; J. Fordyce 5 0; Herbert Hunter 5 0; John Preston 5 0; Richard Watters 5 0; John Apps 4 0; Ken Watters 4 0; Jim Littlechild 3 0; G. Apps 2 0; Tony Burrows 2 0; Richard Carswell 2 0; D. Goodwin 2 0; Alan Hill 2 0; S. Humphrey 2 0; D. Lambert 2 0; C. Marlow 2 0; M. Hemsley 1 0; D. Hunter 1 0; R. Marlow 1 0; Michael Meade 1 0; R. Veitch 1 0; Ed Watters 1 0
1964: Herbert Hunter 10 0; Ken Watters 10 0; M. Hemsley 7 0; S. Humphrey 6 0; C. Marlow 6 0; Hugh Maude 6 0; Colin Clarke 5 0; John Apps 5 0; Jim Littlechild 5 0; J. Lambert 4 1; J. Carswell 4 0; John Hemsley 4 0; J. Fordyce 3 0; Vic Freeman 3 0; L. Healy 3 0; G. Apps 2 0; Valentine Du Buisson 2 0; D. Goodwin 2 0; Les Grayland 2 0; Eddie Meade 2 0; C. Bown 1 0; Richard Carswell 1 0; T. Docherty 1 0; D. Lambert 1 0; R. Marlow 1 0; G. Perkins 1 0; John Preston 1 0; Ed Watters 1 0
1963: Eddie Meade 1 1; Vic Freeman 1 0; Derek Goodwin 0 1
1962: D. Goodwin 2 0; G. Apps 1 0; Tony Burrows 1 0; Dave Dixon 1 0; Valentine Du Buisson 1 0; J. Fordyce 1 0; Vic Freeman 1 0; Herbert Hunter 1 0; Eddie Meade 1 0; M. Morris 1 0; John Preston 1 0; Peter Wright 0 1
1961: Valentine Du Buisson 1 0; John Hemsley 1 0
1960: Eddie Meade 2 0; S. Humphrey 1 0; Lambert 1 0; Hugh Maude 1 0
1959: R. Martin 2 0; E. Beeton 1 0; Frank Coulstock 1 0; D. Goodwin 1 0; Anthony Hazeldine 1 0; John Hemsley 1 0; S. Humphrey 1 0; William Littler 1 0; Eddie Meade 1 0; Jack Mason 0 1
1957: Valentine Du Buisson 2 0; Jim Lambert 1 0; Eddie Meade 1 0
1956: Eddie Meade 3 0; Valentine Du Buisson 2 0; Herbert Hunter 2 0; Jim Lambert 1 0; Richard Mayes 1 0; William S Merryfield 1 0
1955: Valentine Du Buisson 2 0; R. Stapley 2 0; G. Butcher 1 0; D. Goodwin 1 0; Alan Hill 1 0; R. Hill 1 0; Herbert Hunter 1 0; D. Lambert 1 0; Hugh Maude 1 0; Eddie Meade 1 0; Derek Goodwin 0 1
1954: Robert Dixon 2 0; Myres 2 0; Herbert Hunter 1 0; Hugh Maude 1 0; G. Seale 1 0
1953: Eddie Meade 3 0
1952: D. Goodwin 13 0; D. Lambert 11 0; Eddie Meade 11 0; Herbert Hunter 9 0; R. Martin 9 0; D. Myers 8 0; G. Seale 8 0; W. Apps 5 0; J. Fitzjohn 5 0; R. Dixon 4 0; R. Stapley 4 0; Jim Lambert 4 0; D. Kirkwood 3 0; J. Du Buisson 2 0; Valentine Du Buisson 2 0; W. Fuller 2 0; W.G. Goodwin 2 0; Martin Skinner 2 0; D. Abrams 1 0; J. Barr Sim 1 0; Frank Coulstock 1 0; R. Faircloth 1 0; G. Fenner 1 0; L. Goater 1 0; L. Hartfield 1 0; Alan Hill 1 0; S. Humphrey 1 0; R.M. Little 1 0; D. Towner 1 0; F. Wiles 1 0
1951: G. Hill 2 0; J. Coulstock 1 0; M.C. Cowdrey 1 0; C.J. Page 1 0; H. Stichman 1 0
1950: Eddie Meade 10 0; Alan Hill 7 0; D. Goodwin 5 0; Herbert Hunter 5 0; Frank Coulstock 4 0; Valentine Du Buisson 3 0; W. Fuller 3 0; R. Hill 3 0; R. Martin 3 0; R. Stapley 3 0; G. Seale 3 0; R. Buchaman 2 0; W. Dixon 2 0; D. Kirkwood 2 0; H.P. Pawson 2 0; R. Ames 1 0; W. Apps 1 0; P. Du Buisson 1 0; M. Fenner 1 0; R. Fredericks 1 0; W.G. Goodwin 1 0; J. Owen 1 0; H. Stichman 1 0; P. Webb 1 0
1948: Frank Coulstock 3 0; D. Tippitt 3 0; D. Goodwin 3 0; P. Dubison 2 0; W. Fuller 2 0; S. Fredericks 1 0; F. Fredericks 1 0; R. Fredericks 1 0; J. Fuller 1 0; L. Goater 1 0; W.G. Goodwin 1 0; Anthony Hazeldine 1 0; R. Martin 1 0; R. Stapley 1 0; G. Tippitt 1 0
1947: Frank Coulstock 14 0; D. Goodwin 11 0; R. Martin 10 0; W. Fuller 9 0; Eddie Meade 9 0; A.G. Pawson 6 0; R. Fredericks 4 0; L. Goater 4 0; R.A. Hoblyn 4 0; M. Kemp 4 0; W.G. Goodwin 3 0; D.R. Hoblyn 3 0; P. Wort 3 0; Valentine Du Buisson 2 0; P. Du Buisson 2 0; Alan Hill 2 0; R. Hill 2 0; G. Tippitt 2 0; F. Turnbull 2 0; J. Turnbull 2 0; P. Wart 2 0; N. Butcher 1 0; Dr Dods 1 0; D. Fredericks 1 0; F. Fuller 1 0; J. Fuller 1 0; N. Hardinge 1 0; Anthony Hazeldine 1 0; P. Hollingworth 1 0; Jim Lambert 1 0; J. Latter 1 0; G. Offen 1 0; G. Seale 1 0
1941: Col Mannering 2 0; W. Fuller 1 0; Latter 1 0; A. Mee 1 0; T. Pawson 1 0; J. Ray 1 0
1940: Daimond 1 0; G. Diamond 1 0; W. Fuller 1 0; L. Goater 1 0; A.G. Pawson 1 0
1939: Viscount Caryl Hardinge 3 0; D.R. Hoblyn 3 0; A.G. Pawson 2 0; R. Dannlor 1 0; W.C. Fles 1 0; R.G.T. Hawkins 1 0; D.R.A. Hoblyn 1 0; R.M. Little 1 0
1938: A.G. Pawson 12 0; Eddie Meade 11 0; Frank Coulstock 8 0; W.G. Goodwin 8 0; G. Harman 7 0; D. Goodwin 6 0; F. Fenner 5 0; L. Goater 5 0; R.M. Little 5 0; W. Fuller 4 0; D.R. Hoblyn 4 0; H.P. Pawson 4 0; W. Towner 4 0; Captain Hawkins 3 0; D.R.A. Hoblyn 3 0; G. Seale 3 0; M. Blake 3 0; H. Harman 2 0; H. Pawson 2 0; R. Postill 2 0; E. Wood 2 0; C.H. Knott 2 0; E. Bowler 1 0; W. Boyer 1 0; B. Butcher 1 0; R. Butcher 1 0; D. Chandler 1 0; P. Goater 1 0; Viscount Caryl Hardinge 1 0; E. Hills 1 0; R.A. Hoblyn 1 0; H. Jordan 1 0; H. Manwaring 1 0; R. Martin 1 0; G. Pritchard 1 0; F. Tattersall 1 0; A.H. Pawson 0 1
1937: Frank Coulstock 12 0; W.G. Goodwin 12 0; Eddie Meade 9 0; D. Goodwin 9 0; D.R. Hoblyn 7 0; F. Fenner 5 0; A.G. Pawson 5 0; R.G.T. Hawkins 4 0; L. Goater 3 0; Captain Hawkins 3 0; R.A. Hoblyn 3 0; H. Manwaring 3 0; G. Manwairing 3 0; A.S. Pawson 3 0; S. Stacey 3 0; J. Fenner 2 0; G. Seale 2 0; Buston 1 0; J. Fitzjohn 1 0; H. Pawson 1 0; A.H. Pawson 1 0; R. Turnbull 1 0
1936: Eddie Meade 9 1; D. Goodwin 8 0; L. Goater 7 0; R.G.T. Hawkins 7 0; Frank Coulstock 6 0; Captain Hawkins 6 0; W.G. Goodwin 5 0; H. Goodwin 5 0; A.S. Pawson 4 0; S. Stacey 4 0; W. Fuller 3 0; D.R. Hoblyn 3 0; Jim Lambert 3 0; G. Seale 3 0; F. Fenner 2 1; Benjamin 2 0; K. Harman 2 0; J.D.C. Hawkins 2 0; R.M. Little 2 0; Viscount Caryl Hardinge 1 1; J. Champion 1 0; Will Faircloth 1 0; P. Goater 1 0; J.W. Hawkins 1 0; C.S. Hawkins 1 0; W. Holland 1 0; Lord Hyde 1 0; D. Lister 1 0; K. Little 1 0; A.G. Pawson 1 0; V. Standridge 1 0; P. Thompson 1 0
1935: W.G. Goodwin 11 0; D.R. Hoblyn 7 0; S. Stacey 7 0; E. Wood 6 0; R.G.T. Hawkins 6 0; Viscount Caryl Hardinge 6 0; Frank Coulstock 5 0; Captain Hawkins 5 0; F. Fenner 4 0; Eddie Meade 4 0; G. Faircloth 3 0; L. Goater 3 0; D. Goodwin 3 0; C. Hake 3 0; H.P. Pawson 3 0; W. Ashley 2 0; H.H. Corley 2 0; K. Harman 2 0; J.W. Hawkins 2 0; J.D.C. Hawkins 2 0; K.K. Homan 2 0; R.M. Little 2 0; T. Pawson 2 0; C. Theobald 2 0; A.G. Pawson 2 0; K. Calcutt 2 0; G.W.J. De Malter 1 0; Will Faircloth 1 0; C. Harris 1 0; A. Herbert 1 0; Jim Lambert 1 0; K. Little 1 0; G.V. Mainwaring 1 0; S. Maniman 1 0; E. Orpin 1 0
1934: W.G. Goodwin 19 0; H.H. Corley 18 0; D. Goodwin 14 0; T. Hollington 9 0; S. Stacey 9 0; R.M. Little 8 0; K. Little 8 0; Captain Hawkins 6 0; F. Faircloth 6 0; F. Allister 4 0; W. Ashley 4 0; C. Harris 4 0; G. Beville 3 0; Frank Coulstock 3 0; E. Harris 3 0; E. Orpin 3 0; C. Theobald 3 0; E. Andrews 2 0; Burkhead 2 0; R. Claydon 2 0; Eddie Meade 2 0; W. Towner 2 0; P. Winter 2 0; K. Calcutt 1 0; G. Champange 1 0; F. Day 1 0; H. Goodwin 1 0; C. Hake 1 0; K. Harman 1 0; J.W. Hawkins 1 0; H. Office 1 0; P. Wickens 1 0; E. Wood 1 0; G. Wright 1 0
1933: W.G. Goodwin 24 0; Will Faircloth 15 0; D. Goodwin 10 0; S. Stacey 8 0; Eddie Meade 6 0; N. Butcher 5 0; Frank Coulstock 5 0; K. Little 5 0; L. Goater 5 0; H.H. Corley 4 0; C. Harris 4 0; Captain Hawkins 4 0; F. Lambert 4 0; R.M. Little 4 0; Viscount Caryl Hardinge 4 0; C. Wecks 4 0; E. Wood 4 0; T. Hollington 3 0; G. Seale 3 0; H. Stephens 3 0; F. Faircloth 3 0; E. Holmes 2 0; K. Horman 2 0; H. Office 2 0; Bush 1 0; K. Calcutt 1 0; Cowell 1 0; G.W.J. De Malter 1 0; D. Equlin 1 0; G. Faircloth 1 0; H. Faircloth 1 0; F. Fenner 1 0; D.G. Goodwin 1 0; Major Hardinge 1 0; E. Harris 1 0; Hubbard 1 0; Jim Lambert 1 0; Lowmen 1 0; R. Phillips 1 0; E. Sall 1 0; Wibley 1 0; W. Wickens 1 0; J. Wood 1 0
1929: W.G. Goodwin 15 0; E. Jaycock 8 0; C. Harris 7 0; L. Goater 6 0; Viscount Caryl Hardinge 6 0; W. Towner 5 0; C. Chapman 3 0; Frank Coulstock 3 0; C. Dawes 3 0; A. Edwards 3 0; E.W. Levin 3 0; S. Wiles 3 0; E. Cole 2 0; N. Edwards 2 0; Captain Hawkins 2 0; J. Mapston 2 0; S. Stacey 2 0; C. Weekes 2 0; W. Wickens 2 0; C.W. Denning 1 0; Will Faircloth 1 0; F. Fenner 1 0; W. Fenner 1 0; T. Jaycock 1 0; Jim Lambert 1 0; T. Simmons 1 0; F. Smith 1 0; J. Stubbings 1 0; C. Theobald 1 0; H. Tompsett 1 0; S. Walker 1 0
1928: C. Harris 8 0; L. Goater 7 0; Captain Hawkins 7 0; W.G. Goodwin 6 0; J. Pocock 5 0; Frank Coulstock 4 0; J. Ray 4 0; F. Walker 4 0; F. Fenner 3 0; E. Jaycock 3 0; S. Walker 2 0; W. Wickens 2 0; W. Ashby 1 0; H. Chapman 1 0; A. Edwards 1 0; T. Simmons 1 0; S. Stacey 1 0; W. Towner 1 0
1926: W.G. Goodwin 8 0; A. Hartridge 7 0; S. Stacey 7 0; C. Harris 6 0; N. Edwards 5 0; L. Goater 5 0; H. Chapman 4 0; F. Fenner 4 0; F. Wiles 4 0; J. Pocock 3 0; C. Taylor 3 0; R. Chandler 1 0; C. Cole 1 0; A. Edwards 1 0; W. Fenner 1 0; P. Goater 1 0; P. Hollingworth 1 0; Jaycock 1 0; Jim Lambert 1 0; C. Scott 1 0; G. Smith 1 0; H. Tompsett 1 0; W. Towner 1 0; W. Wickens 1 0
1925: W.G. Goodwin 15 0; H. Chapman 7 0; C. Harris 7 0; F. Fenner 6 0; J. Pocock 6 0; Jim Lambert 5 0; L. Goater 4 0; T. Simmons 4 0; J. Turner 4 0; C. Dawes 3 0; H. Tompsett 3 0; R. Chandler 2 0; C. Chapman 2 0; Frank Coulstock 2 0; P. Gaston 2 0; A. Gregsby 2 0; A. Painter 2 0; S. Stacey 2 0; W. Towner 2 0; M. Blake 1 0; E. Coulstock 1 0; S. Stafford 1 0; A. Stone 1 0; S. Stuchland 1 0
1924: W.G. Goodwin 12 0; C. Harris 7 0; F. Cox 6 0; S. Stacey 6 0; H. Chapman 4 0; F. Fenner 4 0; J. Turner 4 0; F. Vizard 4 0; Frank Coulstock 4 0; A. Coulstock 3 0; A. Minturn 3 0; W. Towner 3 0; A. Edwards 2 0; L. Goater 2 0; W. Holland 2 0; J. Pocock 2 0; C. Scott 2 0; F. Turner 2 0; Richard Scott 2 0; C. Chapman 1 0; T. Godley 1 0; T. Hartridge 1 0; A. Painter 1 0; W. Skinner 1 0; L. Waddington 1 0; R. Wiles 1 0
1922: Hon. Arthur Hardinge 4 0; A. Minturn 4 0; F. Wiles 4 0; Frank Coulstock 3 0; J. Fenner 3 0; C. Harris 3 0; W. Taylor 3 0; F. Fenner 2 0; L. Goater 2 0; W. Holland 2 0; Major Hume 2 0; S. Merriman 2 0; J. Nash 2 0; C. Baker 1 0; E. Baker 1 0; B. Bamblett 1 0; F. Buden 1 0; C. Chapman 1 0; C. Coleman 1 0; F. Cox 1 0; J. Driver 1 0; N. Edwards 1 0; B. Skinner 1 0; A. Skinner 1 0; W. Stapley 1 0; P. Stapley 1 0; J. Stubbings 1 0; W. Theobald 1 0
1921: W.G. Goodwin 4 0; Frank Coulstock 1 0; D. Goodwin 1 0; Jim Lambert 1 0
1912: J.M. Farrington 6 0; R. Yeoman 6 0; E. Baker 4 0; G. Drummond 4 0; G. Goodwin 4 0; H. Baker 3 0; L. Skinner 3 0; T. Turner 3 0; H. Childs 2 0; W. Crouch 2 0; A. Crouch 2 0; D. Drummond 2 0; W. Everest 2 0; A. Faircloth 2 0; W.G. Goodwin 2 0; H. Izzard 2 0; M. Osbourne 2 0; A. Smallcombe 2 0; H. Towner 2 0; J. Waterman 2 0; M. Penfold 1 1; M. Coomber 1 0; E. Diprose 1 0; W. Edgell 1 0; G. Faircloth 1 0; L. Gregory 1 0; Grubb 1 0; S. Hollingworth 1 0; J. Pocock 1 0; G. Ringham 1 0; G. Sichel 1 0; J.E. Talbot 1 0; C. Taylor 1 0
1909: G. Drummond 1 0; A. Drummond 1 0; J.M. Farrington 1 0; A. Izzard 1 0; G. Moon 1 0
1908: S. Burchett 1 0; W. Crouch 1 0; F. Eade 1 0; H. Maddocks 1 0
1907: R. Yeoman 7 0; W.G. Goodwin 5 0; G. Ringham 5 0; H. Maddocks 4 0; W. Wilkins 4 0; G. Faircloth 3 0; S. Burchett 2 0; J.M. Farrington 2 0; G. Moon 2 0; E. Baker 1 0; H. Baker 1 0; C. Bilton 1 0; W. Chandler 1 0; C. Coleman 1 0; G. Drummond 1 0; A. Drummond 1 0; F. Eade 1 0; W. Hollingworth 1 0; H. Izzard 1 0; F. Martin 1 0
1906: A. Izzard 9 0; E. Baker 5 0; B. Orram 4 0; W. Wilkins 4 0; G. Drummond 3 0; J.M. Farrington 3 0; H. Maddocks 3 0; G. Moon 3 0; G. Ringham 3 0; F. Batchelor 2 0; D. Caton 2 0; W. Crouch 2 0; W. Everest 2 0; G. Ashmore 1 1; W. Hollingworth 1 1; H. Baker 1 0; C. Coleman 1 0; A. Crouch 1 0; A. Drummond 1 0; C. Eade 1 0; A. Faircloth 1 0; F. Fenner 1 0; H. Izzard 1 0; F. Martin 1 0; J. Pocock 1 0; F. Sturgess 1 0; H. Taylor 1 0; R. Yeoman 1 0
1905: J.M. Farrington 8 0; G. Moon 6 0; G. Drummond 5 0; A. Drummond 5 0; G. Ringham 5 0; A. Izzard 4 0; H. Taylor 4 0; E. Baker 3 0; W.G. Goodwin 3 0; A. Lindridge 3 0; G. Ashmore 2 0; H. Baker 2 0; A. Cosuurallis 2 0; K. Hutchings 2 0; H. Maddocks 2 0; J. Pocock 2 0; R. Yeoman 2 0; P. Baker 1 0; G. Diamond 1 0; D. Drummond 1 0; A. Duke 1 0; F. Eade 1 0; J.G. Goodwin 1 0; G. Goodwin 1 0; Viscount Caryl Hardinge 1 0; R. Mausen 1 0; C. Nicholl 1 0; J. Penfold 1 0; W. Reed 1 0; C. Seymour 1 0; W. Wilkins 1 0; N. Woolley 1 0
1904: S. Burchett 5 0; A. Drummond 4 0; J.M. Farrington 4 0; Lord Hardinge 4 0; H. Baker 3 0; G. Moon 3 0; G. Ringham 3 0; E. Baker 2 0; A. Crouch 2 0; J.G. Goodwin 2 0; A. Lindridge 2 0; J. Bartholomew 1 0; F. Butcher 1 0; D. Drummond 1 0; G. Drummond 1 0; F. Eade 1 0; A. Howlett 1 0; C. Stonham 1 0; W. Towner 1 0
1902: G. Ashmore 6 0; A. Duke 3 0; G. Jarrett 3 0; J.M. Farrington 2 0; R. King 2 0; W. Moon 2 0; J. Pocock 2 0; A. Shacker 2 0; B. White 2 0; E. Baker 1 0; F. Eade 1 0; H. Fletcher 1 0; R. Hamilton 1 0; A. Izzard 1 0; G. Ringham 1 0
1901: J.M. Farrington 15 0; E. Baker 12 0; A. Izzard 9 0; H. Pinchney 9 0; G. Moon 8 1; G. Drummond 8 0; W. Moon 5 0; J. Pocock 5 0; H. Duke 4 0; G. Page 4 0; H. Willoughly 4 0; H. Taylor 3 0; A. Duke 2 0; H. Fletcher 2 0; H. Maddocks 2 0; G. Mason 2 0; M. White 2 0; G. Ashmore 1 0; A.A. Farrington 1 0; A. Foreman 1 0; W. French 1 0; J. Miller 1 0; G. Ringham 1 0; M.A. Streatfield 1 0
1900: A. Izzard 10 0; W. Moon 8 0; E. Baker 7 0; H. Pinchney 7 0; G. Moon 6 0; H. Fletcher 5 0; F. Martin 4 0; E.G. Atlec 3 0; J.M. Farrington 3 0; H. Maddocks 3 0; O. Taylor 3 0; A. Crouch 2 0; G. Page 2 0; J. Pocock 2 0; F. Butcher 1 0; D. Cater 1 0; D. Caton 1 0; G. Drummond 1 0; A. Duke 1 0; H. Duke 1 0; F. Eade 1 0; Foreman 1 0; W. French 1 0; C. Galloway 1 0; J. Kersley 1 0; G. Ringham 1 0
1899: E. Baker 7 0; A. Izzard 6 0; A.A. Farrington 5 0; G. Edwards 4 0; G. Moon 4 0; H. Taylor 4 0; R. Baggellay 2 2; H. Fletcher 3 0; A. Page 3 0; F. Butcher 2 0; L. Wiggens 2 0; D. Cater 1 0; D. Caton 1 0; H. Duke 1 0; J.M. Farrington 1 0; F. Freeman 1 0; C. Galloway 1 0; J. Kersley 1 0; G. Penfold 1 0; A. Seale 1 0; H. Wadd 1 0; G. Mason 0 1
1898: R. Baggellay 7 0; A. Foreman 5 0; E. Baker 4 0; F. Butcher 3 0; G. Moon 3 0; A.A. Farrington 2 0; H. King 2 0; R. Ashby 1 0; G. Edwards 1 0; N. Gower 1 0; A. Izzard 1 0; J. Kersley 1 0; R. Landridge 1 0; G. Mason 1 0; W. Moon 1 0; O. Page 1 0; W. Towner 1 0; L. Yeoman 1 0
1897: E. Baker 6 1; H. Taylor 5 0; J.M. Farrington 4 0; G. Moon 3 0; A. Page 3 0; C. Pocock 3 0; C. Broad 2 0; G. Drummond 2 0; A. Foreman 2 0; W. Seale 2 0; G. Snagelle 2 0; A. Stone 2 0; J.D. Broad 1 0; F. Butcher 1 0; D. Connor 1 0; H. Duke 1 0; G. Edwards 1 0; G. Grubb 1 0; W. Izzard 1 0; R. King 1 0; A. Seale 1 0; W. Towner 1 0
1896: G. Edwards 6 0; A. Page 6 0; J. Tate 6 0; H. Taylor 5 0; E. Baker 4 0; W. Weller 3 1; J.M. Farrington 3 0; H. Parkinson 3 0; G.H. Arundell 2 0; F. Butcher 2 0; O. Page 2 0; J.D. Broad 2 0; J. Atkinson 1 0; R.S.L. Boulten 1 0; E. Butcher 1 0; H. Constable 1 0; H. Duke 1 0; A.A. Farrington 1 0; F. Fergusson 1 0; Hon. Arthur Hardinge 1 0; R. King 1 0; W. Wilkins 1 0
1895: E. Baker 8 0; A.A. Farrington 8 0; J. Tate 6 0; W. Izzard 5 0; H. Taylor 5 0; A. Foreman 3 0; J.D. Broad 2 0; H. Constable 2 0; J.M. Farrington 2 0; F.R. Lowe 2 0; E. Warner 2 0; H. Duke 1 0; G. Everest 1 0; W. Everest 1 0; H.M. Hanks 1 0; J. Izzard 1 0; C. Pocock 1 0; F. Sturgess 1 0; W. Weller 1 0
1894: E. Baker 8 0; J.M. Farrington 8 0; J.D. Broad 6 0; E. Coulstock 3 0; W. Izzard 3 0; W. Steadman 3 0; A. Constable 2 0; J. Izzard 2 0; J. Tate 2 0; E. Warner 2 0; H. Constable 1 0; P. Constable 1 0; G. Everest 1 0; H. Farrington 1 0; A. Foreman 1 0; A. Galloway 1 0; R. King 1 0; F.R. Lowe 1 0; J. Mayfoot 1 0; G. Moon 1 0; G. Nye 1 0; F. Sturgess 1 0; H. Taylor 1 0
1893: A. Hayward 7 0; E. Baker 5 0; A. Foreman 3 0; H. Taylor 3 0; E. Blackburn 2 0; E. Coulstock 2 0; G. Moon 2 0; W. Towner 2 0; L. Blackman 1 0; R. Cator 1 0; A. Constable 1 0; A.A. Farrington 1 0; W. Steadman 1 0; J. Sturgess 1 0; R. Towner 1 0; C. Wheeler 1 0; M. Wheeler 1 0; W. Wilkins 1 0
1892: E. Baker 7 0; J. Atkinson 4 0; R. Cator 4 0; Hon. G. Hardinge 4 0; G. Moon 3 0; J.M. Farrington 2 0; A. Foreman 2 0; A. Hayward 2 0; R. Moore 2 0; J. Newick 2 0; S.E. Appleton 1 0; D. Cator 1 0; E. Cator 1 0; E. Coulstock 1 0; A.A. Farrington 1 0; A. Galloway 1 0; B. Howard 1 0; A. Izzard 1 0; G. Lambert 1 0; Lee 1 0; W. Playfoot 1 0; C. Wheeler 1 0; W. Wilkins 1 0; G. Nye 0 1
1891: H. Duke 2 0; A.A. Farrington 2 0; G. Moon 2 0; J. Mylne 2 0; Rev Wild 2 0; Hon. G. Hardinge 2 0; A. Izzard 1 0
1887: A. Skyes 7 0; J. Sturgess 3 0; W. Duke 2 0; J. Hale 2 0; J.S. Hall 2 0; A. Foreman 1 0; R. Moore 1 0; A. Towner 1 0; W. Towner 1 0
1886: H. Pocock 2 0; J. Duke 1 0; R. Moore 1 0; H. Taylor 1 0
1885: W. Duke 4 0; T. Duke 4 0; J. Crowhurst 2 0; W. Draper 2 0; H. Duke 2 0; A. Duke 2 0; H. Faircloth 2 0; J. Hale 2 0; G. Howlett 2 0; J. Sturgess 2 0; W. Ovenden 1 0; R. Overton 1 0; C. Pocock 1 0; M. Streatfield 1 0; H. Taylor 1 0; A. Towner 1 0; Rev Wild 1 0
1884: H. Taylor 5 0; H. Foster 3 2; T. Duke 3 0; J. Sturgess 3 0; Rev Wild 3 0; H. Day 2 0; W. Duke 2 0; H. Eade 2 0; J. Hale 2 0; G. Handcock 2 0; J.W. Little 2 0; A. Towner 2 0; Sid Martin 2 0; A. Doubell 1 0; W. Draper 1 0; J. Fleming 1 0; F. Hale 1 0; G. Ingram 1 0; R. Moore 1 0; Eoyan Ovenden 1 0; W. Turner 1 0
1883: A. Constable 4 0; J. Sturgess 4 0; H. Day 3 0; C. Draper 3 0; J. Crouch 2 0; Sid Martin 2 0; H. Taylor 2 0; A. Turner 2 0; J. Crowhurst 1 0; J. Draper 1 0; G. Izzard 1 0; R. Moore 1 0; S. Sherwood 1 0; R. Towner 1 0
1882: G. Faircloth 3 0; R. Moore 2 0; E. Ashby 1 0; H. Blackwell 1 0; A. Constable 1 0; F. Crouch 1 0; J. Crouch 1 0; H. Faircloth 1 0
1881: C. Draper 3 0; F. Crouch 2 0; H. Faircloth 2 0; H. Towner 2 0; A. Weight 2 0; G. Avery 1 0; W. Barker 1 0; A. Constable 1 0; W. Edwards 1 0; W. Ingram 1 0; Sid Martin 1 0; A. Moore 1 0; T. Parker 1 0; H. Skelches 1 0; F. Tillman 1 0; T. Welfare 1 0
1876: Hon. Arthur Hardinge 4 0; G. Crouch 3 0; F. Ingram 2 0; R.A. Boissierby 1 0; F. Budger 1 0; A.A. Cocksane 1 0; H. Draper 1 0; T. Duke 1 0; F. Duke 1 0; Faircloth 1 0; Hon. H. Hardinge 1 0; A.F. Hills 1 0; L. Martin 1 0; H. Pocock 1 0; C. Powell 1 0; H. Streatfield 1 0; H. Taylor 1 0; E.H. Hills 0 1
1875: E.H. Hills 10 0; Hon. Arthur Hardinge 5 0; A.F. Hills 5 0; H. Taylor 5 0; Hon. Charles Hardinge 4 0; H. Draper 3 0; A. Duke 3 0; Hon. H. Hardinge 3 0; A. Ramsdon 3 0; Eoyan Ovenden 3 0; F. Bates 2 0; Hon. H. Sidney 2 0; R.H. Taylor 2 0; G. Crouch 1 1; Barden 1 0; C. Cuicliffe 1 0; W. Draper 1 0; T. Duke 1 0; F.W. Elens 1 0; H. Faircloth 1 0; J. Faircloth 1 0; T. Faircloth 1 0; W. Foster 1 0; F. Ingram 1 0; H. Pocock 1 0; C. Powell 1 0; A. Streatfield 1 0; C.S. Williams 1 0
1874: Hon. H. Hardinge 4 0; H. Taylor 4 0; Wickham 4 0; H. Foster 3 0; F. Arnold 2 0; T. Faircloth 2 0; Foster 2 0; Hon. Charles Hardinge 2 0; A.F. Hills 2 0; S. Nye 2 0; Ovenden 2 0; Hon. W. Sidney 2 0; R.H. Taylor 2 0; W. Foster 1 0; E.H. Hills 1 0; E. Nye 1 0; Hon. A. Sidney 1 0; T. Williams 1 0
1873: Eoyan Ovenden 3 1; F. Haslett 3 0; M.H. Taylor 3 0; H. Taylor 3 0; F. Arnold 2 0; W. Chandler 2 0; Hon. H. Hardinge 2 0; A.F. Hills 2 0; E.H. Hills 2 0; Hon. H. Sidney 2 0; Hon. P. Sidney 2 0; G. Wynuham 2 0; A. Streatfield 1 1; T. Faircloth 1 0; Hon. Charles Hardinge 1 0; M. Nye 1 0; T. Perace 1 0; C. Powell 1 0
1855: A. Bartholomew 5 0; A. Arnold 2 0; W. Luck 2 0; S. Powell 2 0; J. Duke 1 0; G. Martin 1 0; R.J. Streatfield 1 0
1850: J. Duke 2 0; H. Taylor 2 0; A. Bartholomew 2 0; J. Coppinger 1 0; C. Foster 1 0`;

// Wicket-keeping honours: one line per year, "Name catches stumpings" separated by ";". Total is worked out on the site.
// Every player who kept wicket in a season (club season stats files, Dec 2026). Spell a player's name the same way every season: Club totals add up by name.
const KEEPING_RAW=`2026: Alex Banks 8 5; Harry Scott 5 1; Neil Hudson 4 2; Tilly Bridger-Wood 2 2; Alexander Irens 2 2; Gaurav Shanker 2 2; James Mullender 3 0; Jules Bass-Gualbert 2 0; Henry Brown 2 0; Theo Rimmer 1 1; Joe Bradley 1 1; Georgia Boutland 1 1; Graham Nicholls 1 1; Charlie Scott 1 0; Peter Lyddon 1 0; Ashraf Chaudhry 1 0; Jonathan Gillespie 1 0; Jemima French 1 0; George Lawrence 1 0; Charlie Smith 1 0
2025: Alex Banks 14 7; Jules Bass-Gualbert 13 2; Gavin Richardson 5 1; Gaurav Shanker 4 1; Theo Rimmer 3 1; Kit Rawlins 3 0; Ashraf Chaudhry 0 3; Neil Hudson 1 1; Charlie Rowe 1 1; Ashutosh Gupta 0 2; Graham Nicholls 0 2; Jake Cheesman 1 0; Joe Bradley 1 0; Bibi Calvocoressi 1 0; Harry Scott 1 0; Edward Brincat 1 0; Alice Lawrence 1 0; Richard Banks 1 0; Tilly Bridger-Wood 1 0; Ellis Douglas 1 0; Charlie Smith 1 0; James Mullender 0 1; Grace Brincat 0 1; Shivaan De Silva 0 1
2024: Alex Banks 13 7; Graham Nicholls 9 4; Tilly Bridger-Wood 6 0; Richard Banks 4 2; Ashraf Chaudhry 2 2; Neil Hudson 1 3; Peter Lyddon 1 3; Grace Brincat 1 0; Stanley Nicholson 1 0; Jasper Bridger-Wood 1 0; Charlie Smith 1 0; Dave Martin 1 0; Oliver Nickoll 1 0; George Stenhouse 1 0; Andy Zaltzman 1 0; Ellis Douglas 0 1
2023: Alex Banks 14 11; Tilly Bridger-Wood 3 2; Horace Zaltzman 3 1; Grace Brincat 3 0; Stanley Nicholson 2 1; Alexander O'Shea 2 1; Theo Rimmer 2 0; Neil Hudson 1 1; Peter Lyddon 1 1; Keith Stone 1 1; Andy Zaltzman 1 1; Graham Nicholls 0 2; Trev Bayley 0 2; Richard Banks 0 2; Rory Calvocoressi 1 0; Zac Howes 1 0; Raj Gupta 1 0; Dhruvin Patel 0 1
2022: Alex Banks 19 9; Keith Stone 10 4; Graham Nicholls 4 2; Ashraf Chaudhry 1 3; Ollie Horner 2 1; Jake Cheesman 2 0; Tilly Bridger-Wood 1 1; Peter Lyddon 0 2; Florence York 1 0; Alexander O'Shea 1 0; Grace Brincat 1 0; Kobi Smith 1 0; Mike Severn 1 0
2021: Keith Stone 12 9; Alex Banks 9 12; Barney Scott 3 4; Ashutosh Gupta 4 0; Graham Nicholls 0 4; Jake Cheesman 2 0; Mark Alexander 0 2; Jago Henderson 1 0; Adam Pooley 1 0; Theo Calvocoressi 0 1; Charlie Williams 0 1; Ashraf Chaudhry 0 1; Alexander O'Shea 0 1
2020: Keith Stone 16 5; Alex Banks 6 6; Steven Alexander 3 1; Jules Bass-Gualbert 2 0; Graham Nicholls 0 2; Charlie Williams 0 2; Jake Cheesman 0 1
2019: Keith Stone 7 6; Charlie Williams 4 4; Barney Scott 1 4; Jake Cheesman 1 3; Steven Alexander 0 4; Alex Banks 2 1; Alexander McDonald 2 0; Graham Nicholls 1 0; Iain Jones 1 0; Jules Bass-Gualbert 1 0; Thomas Allen 1 0; Clive Croft 0 1
2018: Sean Alexander 14 3; Alex Banks 5 11; Stephen Lowe 4 3; Graham Nicholls 3 0; Richard Banks 2 1; Dominic Barnes 2 1; Billy Daus 1 2; Alexander McDonald 2 0; Iain Jones 2 0; Barney Scott 0 2; Adam Pooley 1 0; Charlie Williams 0 1
2017: Alex Banks 9 9; Richard Banks 5 3; Sean Alexander 7 0; Iain Jones 1 5; Dominic Barnes 2 2; Stephen Lowe 0 3; Ben Browning 1 0; Graham Nicholls 1 0; Barney Scott 1 0; Billy Daus 1 0; Steven Alexander 0 1; Peter Lyddon 0 1
2016: Eltheo Vandermeulan 8 6; Richie Rudden 7 2; Dominic Barnes 6 2; Iain Jones 3 4; Marcus Reedler-Fairclough 4 1; Graham Nicholls 3 2; Ben Browning 1 3; Ollie Kirwan 1 1; Scott Duggan 1 1; Alex Banks 0 1
2015: Peter Lyddon 7 3; Miguel Cordosa 5 1; Richard Banks 4 1; Dominic Barnes 4 1; Graham Nicholls 2 3; Ben Browning 3 0; Iain Jones 3 0; John Suart 0 1
2014: Richard Banks 13 10; Alex Banks 7 3; Ben Browning 2 3; Graham Nicholls 3 1; Peter Lyddon 1 1
2013: Richard Banks 9 4; Joe Drown 12 0; Graham Nicholls 2 0; Alex Banks 1 1; Ben Browning 1 0; Richie Rudden 1 0; Peter Langman 0 1; Alan Parry 0 1
2012: Graham Nicholls 6 10; Richard Banks 7 8; Joe Drown 4 1; Alex Banks 3 1
2011: Richard Banks 12 3; Joe Drown 12 2; Graham Nicholls 2 8; Andrew Sharp 2 0; Mike Croft 0 2; Tim Elliott 1 0; Harry Cloke 1 0; Jerry Cummins 1 0; Bob Deller 1 0; Peter Lyddon 1 0; Fred Roberts 1 0
2010: Richard Banks 21 8; Joe Drown 11 0; Graham Nicholls 3 5; Michael Koster 0 3; Roy Axtell 1 0; Richie Rudden 1 0; Mike Croft 1 0; Harry Cloke 1 0
2009: Richard Banks 19 8; Michael Koster 16 6; Graham Nicholls 3 0; Will Street 1 1; Simon Hockley 1 0
2008: Richard Banks 6 5; Richie Rudden 6 0; Pat Brown 2 0; Simon Hockley 0 2; Mike Smith 1 0; Michael Koster 0 1
2007: David Smith 1 0; Rob Hunter 1 0; Simon Hockley 0 1; J. Bone 0 1
2006: Richie Rudden 1 1; Richard Watters 0 1
2005: Richard Banks 5 0
2004: Mike Smith 1 0
1999: Rob Hunter 1 0; Jim Littlechild 0 1
1998: Jack Care 1 0
1997: R. Good 2 0; Jim Littlechild 1 0; H. Zaltzman 1 0
1995: I. Seath 2 0; Jim Littlechild 0 1
1994: Jim Littlechild 2 0; Colin Wicks 1 0; Nick Byrne 0 1
1993: John Hicks 1 0; Richard Watters 1 0
1991: Robertson 2 0; Peter Anderson 1 0; Richard Watters 0 1
1990: Nick Irens 2 0; Martin Fenner 1 0; P. Grayland 1 0
1989: Richard Watters 3 0
1988: Jim Littlechild 4 0; P. Grayland 1 2; Nick Irens 1 1; Anthony Nicholson 0 1
1987: Jim Littlechild 2 0
1985: Richard Watters 0 2; Jim Littlechild 1 0; John Hicks 1 0; Alan Robertson 0 1
1984: John Hicks 2 0; Richard Watters 2 0
1983: Dave Dixon 5 1; Jim Littlechild 2 1; Peter Huxford 2 1; John Darby 0 2; Richard Watters 1 0; Alan Robertson 0 1
1982: Richard Watters 1 0
1981: Richard Watters 1 2; Jim Littlechild 0 2; Dave Dixon 0 1; John Darby 0 1; Nick Irens 0 1
1980: David Lock 1 0
1979: Dave Dixon 1 0
1978: Dave Dixon 1 1
1977: Dave Dixon 1 0
1976: Dave Dixon 2 0
1975: Dave Dixon 1 0
1973: Dave Dixon 0 1
1971: Dave Dixon 1 0
1970: Richard Watters 0 1
1969: Dave Dixon 2 0
1967: Richard Watters 6 2; D. Goodwin 7 0; Dave Dixon 2 4; W. Apps 1 0; Keith Mills 0 1; Ed Watters 0 1
1966: Richard Watters 0 1
1965: Dave Dixon 3 9; D. Goodwin 3 3; Derek Goodwin 1 1; Richard Watters 0 2
1964: Dave Dixon 7 3; D. Goodwin 5 4; Colin Clarke 0 1
1962: Peter Wright 2 0
1961: D. Goodwin 1 0
1960: Goodwin 0 2; Dave Dixon 1 0
1959: D. Goodwin 1 3; Martin Skinner 2 0
1955: Derek Goodwin 0 1
1954: Robert Dixon 0 1
1952: D. Goodwin 9 5; R. Martin 0 3; D. Myers 0 1; W.G. Goodwin 0 1
1950: A.G. Pawson 4 15; R. Martin 1 3; R. Ames 0 2; D. Goodwin 0 1
1948: D. Goodwin 0 1; A.G. Pawson 0 1
1947: A.G. Pawson 0 8; A.S. Pawson 0 6; R. Martin 0 2; D.R. Hoblyn 0 1; P. Wort 0 1; J. Fuller 0 1; Viscount Caryl Hardinge 0 1
1940: A.G. Pawson 1 0
1939: A.G. Pawson 0 2
1938: A.G. Pawson 0 11; R.A. Hoblyn 0 1
1937: A.S. Pawson 4 1; A.G. Pawson 0 4
1936: A.S. Pawson 0 7; A.G. Pawson 0 3; H.S. Pawson 1 1; F. Fenner 1 0; Will Faircloth 0 1
1935: A.G. Pawson 1 7; D.R. Hoblyn 0 4; A.S. Pawson 0 1
1934: H.H. Corley 0 7
1933: Will Faircloth 0 5; Viscount Caryl Hardinge 0 3; H.H. Corley 0 2
1929: E. Jaycock 0 1; Viscount Caryl Hardinge 0 1
1925: C. Harris 0 3
1924: C. Harris 0 1; F. Vizard 0 1; Hon. Arthur Hardinge 0 1
1907: S. Hitchcock 0 1
1906: A. Izzard 1 0; H. Izzard 0 1
1904: A. Howlett 0 1
1900: H. Fletcher 0 1
1898: H. Taylor 11 4
1897: H. Taylor 1 2
1893: A. Hayward 0 1
1892: Hon. G. Hardinge 0 1
1884: H. Taylor 0 1; J. Sturgess 0 1; H. Faircloth 0 1
1882: G. Faircloth 0 1
1881: C. Draper 0 1
1876: F. Ingram 0 2
1875: H. Taylor 0 2; H. Godley 0 1
1873: Hon. H. Hardinge 0 1`;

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
  names:['Colin Croucher','Adam Pooley','Andy Tanner','Harry Scott','Nick Scott','Theo Rimmer','Peter Lyddon','David Smith','Iain Jones','Trev Bayley','Simon Leegood','Adnan Qureshi','John Boyden','Keith Stone'],
  pins:[[16.1,28.3],[25.2,27],[33.9,22.6],[41.2,27.5],[48.8,23.9],[57.9,24.2],[67.1,27],[77.4,24.4],[87.3,25.7],[16.8,43],[29.2,43.8],[43,42],[56.1,40.2],[73,38.9]]},
 {image:'media/teams/2023-touring-side-boys-go-dutch.webp',
  names:['Nick Scott (Seated)','Jake Cheesman','Kyle Heins','John Hudson (Manager)','Neil Hudson'],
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
  names:['John Hemsley','A. Hazeldene','P. Gillespie','Alan Hill','J. Lambert','H. W. Maude','Frank Coulstock','D. G. Goodwin','Valentine Du Buisson','H. F. Hunter','E. Meade'],
  marks:[[25.5,92.9],[39,93],[53.4,93],[62.8,93],[75.2,92.8],[87.1,93.2],[25.2,96.2],[38.5,96.1],[54.5,96.3],[67.6,96],[81.3,96.4]],
  faces:[[12.1,17.1],[29.4,18.5],[43.1,18.3],[57.7,19.4],[75.1,16.9],[89,17.7],[24.4,32.8],[37.1,34.7],[50.5,35],[64.7,32.2],[79.1,36.3]]},
 {image:'media/history/1961-australia-at-penshurst-park.webp',
  names:['Bob Simpson','John Baldock','Ron Winstone','Charlie Dadswell','Jack Walters','Charlie Miller','Peter Burge','Richie Benaud','Neil Harvey','Terry Gunn','John Wilmot','John Bennett'],
  marks:[[40,82.1],[48,82],[53.4,82],[58.7,81.8],[42.8,83.5],[55,83.9],[40.7,86],[49.4,87.5],[56.5,87.7],[39.6,90.2],[45.8,90.4],[51,90.2]],
  faces:[[29.4,38.5],[37.6,40],[46.2,40],[50.5,38.4],[53.6,39.4],[55.8,41.5],[69,39],[28.9,51.1],[36.3,48.1],[42.5,45.9],[51.8,45.3],[61.3,46.3]]},
 {image:'media/history/1984-penshurst-linton-park.webp',
  names:['Jim Hall (Linton Park)','J. Dupree (Umpire)','Tim Theobald (Linton Park)','Ian Hammond (Linton Park)','A. Marshall (Linton Park)','A. Nichols (Linton Park)','A Johns (Scorer)','Paul Bowles (Linton Park)','Ian Brattle (Linton Park)','Bob Lines (Linton Park)','Trevor Back (Linton Park)','Jon Harris (Captain, Linton Park)','Mike Elworthy (Linton Park)','John Lambert (Captain, Penshurst Park)','Mark Jenner (Penshurst Park)','Francis Manville (Penshurst Park)','V. Prior (Penshurst Park)','Alan Robertson (Penshurst Park)','Matthew Mimms (Penshurst Park)','John Boyden (Penshurst Park)','M. Fowler (Penshurst Park)','Jim Littlechild (Penshurst Park)','Nick Irens (Penshurst Park)','Paul Grayland (Penshurst Park)'],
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
 {title:'Club Captain',entries:[{from:'2019',to:'2022',name:'John Boyden'},{from:'2022',to:'',name:'Nick Scott'}]}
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
