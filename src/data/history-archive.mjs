const schools = [
  [2026, 'West Delaware', 'Denison-Schleswig', 'Waukee'],
  [2025, 'Vinton-Shellsburg', 'Lewis Central', 'Muscatine'],
  [2024, 'Maquoketa', 'Clinton', 'Waterloo West'],
  [2023, 'Maquoketa', 'Fort Dodge', 'Waterloo West'],
  [2022, 'Shenandoah', 'Denison-Schleswig', 'Waukee'],
  [2021, 'Louisa-Muscatine', 'Clinton', 'Marshalltown'],
  [2020, 'Camanche', 'Fort Dodge', 'Waterloo West'],
  [2019, 'Red Oak', 'Council Bluffs Thomas Jefferson', 'Davenport North'],
  [2018, 'West Delaware', 'Western Dubuque', 'Southeast Polk'],
  [2017, 'West Delaware', 'Urbandale', 'Dubuque Hempstead'],
  [2016, 'Vinton-Shellsburg', 'Urbandale', 'Cedar Falls'],
  [2015, 'Camanche', 'Fort Dodge', 'Marshalltown'],
  [2014, 'Waverly-Shell Rock', 'Davenport North', '—'],
  [2013, 'Dubuque Wahlert', 'Davenport North', '—'],
  [2012, 'Western Dubuque', 'Dubuque Hempstead', '—'],
  [2011, 'Western Dubuque', 'Davenport North', '—'],
  [2010, 'Dubuque Wahlert', 'Clinton', '—'],
];

// Class order is 1A, 2A, 3A. For bracket years, the score is the title game.
const boys = {
  2026: [['Landon Costello', 'Maquoketa', 249], ['Cole Darling', 'ADM', 237], ['Damien Timm', 'Urbandale', 236]],
  2025: [['Sam Kress', 'Maquoketa', 226], ['Cole Darling', 'ADM', 232], ['Ben Geer', 'Waterloo West', 259]],
  2024: [['Vann Lessig', 'Vinton-Shellsburg', 262], ['Kendall Bell', 'Council Bluffs Thomas Jefferson', 203], ['Aiden Cowan', 'Marshalltown', 268]],
  2023: [['Adam Denny', 'Council Bluffs St. Albert', 267], ['Trey VanWyk', 'Oskaloosa', 248], ['Jackson Satterlee', 'Cedar Falls', 226]],
  2021: [['Cael Bohlen', 'Charles City', 546], ['Cooper Kohl', 'Clinton', 520], ['Brady Krager', 'Davenport Central', 562]],
};
const girls = {
  2026: [['Louisa-Muscatine', 'Davis County', '3–2'], ['Decorah', 'Clinton', '3–1'], ['Des Moines Lincoln', 'Ottumwa', '3–1']],
  2025: [['Camanche', 'Louisa-Muscatine', '3–1'], ['Keokuk', 'Le Mars', '3–2'], ['Cedar Rapids Kennedy', 'Des Moines Lincoln', '3–1']],
};

const table = (title, columns, rows) => ({ title, columns, rows });
const yearTable = (title, columns, rows) => table(title, ['Year', ...columns], rows);
const classTable = (title, columns, rows) => table(title, ['Class', ...columns], rows.map((row, index) => [`${index + 1}A`, ...row]));
const schedule = dates => table('Competition schedule', ['Date', 'Individual class', 'Team class'], dates);
const recordBook = 'IHSAA Bowling Record Book, 2026 edition';

const boysPage = (year, notes, dates = []) => ({
  title: `${year} state bowling results${year === 2026 ? ' — boys' : ''}`,
  intro: notes,
  source: `${year} IHSAA state tournament archive and ${recordBook} (pp. 3, 6–7 and 24).`,
  tables: [
    yearTable('Boys’ team champions', ['Class 1A', 'Class 2A', 'Class 3A'], schools.filter(([entry]) => entry === year)),
    classTable('Boys’ individual champions', ['Bowler', 'School', year === 2021 ? 'Two-game series' : 'Title game'], boys[year]),
    ...(dates.length ? [schedule(dates)] : []),
  ],
});
const girlsPage = (year, notes) => ({
  title: `${year} girls’ state bowling results`,
  intro: notes,
  source: `${year} Iowa Girls High School Athletic Union Tournament Central and official team finals.`,
  tables: [classTable('Team title matches', ['Champion', 'Runner-up', 'Games won'], girls[year])],
});

const hosts = [
  ['1970–71', 'Crown Bowl', 'Oskaloosa'], ['1972, 1974, 1977', 'Val Lanes', 'West Des Moines'],
  ['1973, 2002–09', 'Merle Hay Plaza Lanes', 'Des Moines'], ['1975–76', '20th / 21st Century Bowling (as recorded by IHSAA)', 'Ames'],
  ['1978–79, 1981–84', 'Bowlerama Lanes', 'Des Moines'], ['1980', 'Merle Hay Lanes', 'Des Moines'],
  ['1985–92', 'Fair Lanes', 'Des Moines'], ['1993, 1996', 'Cadillac Lanes', 'Waterloo'],
  ['1994, 1997–2001', 'Westdale Bowling Center', 'Cedar Rapids'], ['1995', 'Plamor Lanes', 'Muscatine'],
  ['2010–17', 'Plaza Lanes', 'Des Moines'], ['2018–21, 2024–26', 'Cadillac XBC', 'Waterloo'],
  ['2022–23', 'Cadillac XBC and Maple Lanes', 'Waterloo'],
];
const proprietors = [
  [1970, 'Keokuk · 2,629', '—'], [1971, 'Council Bluffs Thomas Jefferson · 2,842', '—'],
  [1972, 'Oskaloosa · 2,793', '—'], [1973, 'Sioux City East · 2,659', '—'],
  [1974, 'Sioux City East · 2,772', '—'], [1975, 'Council Bluffs Abraham Lincoln · 2,722', '—'],
  [1976, 'Benton (Van Horne) · 2,600', 'Clinton · 2,640'], [1977, 'Columbus (Columbus Junction) · 2,448', 'Clinton · 2,640'],
  [1978, 'Mount Pleasant · 2,593', 'Clinton · 2,719'], [1979, 'Osage · 2,645', 'Not listed'],
  [1983, 'Kee (Lansing) · 2,580', 'Spencer · 2,580'], [1984, 'Kingsley-Pierson · 2,662', 'Clinton · 2,498'],
  [1985, 'Perry · 2,599', 'Davenport West · 2,630'], [1986, 'Louisa-Muscatine · 2,716', 'Clinton · 2,677'],
  [1987, 'Vinton · 2,611', 'Waterloo Central · 2,773'],
  [1989, 'Hartley-Melvin-Sanborn · 2,457', 'Waterloo East · 2,788*'],
  [1990, 'Madrid · 2,616', 'Sioux City North · 2,975'], [1991, 'Oelwein · 2,715', 'Waterloo West · 2,992'],
  [1992, 'Vinton · 2,638', 'Cedar Rapids Jefferson · 2,893'], [1993, 'Shenandoah · 2,790', 'Waterloo West · 2,889'],
  [1994, 'Oelwein · 2,803', 'Cedar Rapids Jefferson · 2,977'], [1995, 'Nevada · 3,129', 'Clinton · 3,209'],
  [1996, 'Wilton · 3,099', 'Dubuque Hempstead · 3,117'], [1997, 'Algona · 2,876', 'Cedar Rapids Kennedy · 3,097*'],
  [1998, 'Nevada · 3,011', 'Cedar Rapids Jefferson · 3,289'], [1999, 'Nevada · 2,895', 'Davenport West · 3,310*'],
  [2000, 'Postville · 3,050', 'Cedar Falls · 3,025*'], [2001, 'Nevada Purple · 3,027', 'Cedar Rapids Prairie · 2,995*'],
  [2002, 'Sergeant Bluff-Luton · 2,792', 'Fort Dodge · 3,115'], [2003, 'Oelwein · 2,987', 'Cedar Falls · 3,203*'],
  [2004, 'Marion · 2,968', 'Des Moines North · 3,105*'], [2005, 'Louisa-Muscatine · 3,049', 'Des Moines Lincoln · 3,246'],
  [2006, 'Oelwein · 2,995', 'Muscatine · 3,163'],
];

const lanes = [3, 4, 7, 8, 11, 12, 15, 16, 21, 22, 25, 26, 29, 30, 33, 34];
const teamAssignments = [
  ['Council Bluffs St. Albert', 'Maquoketa', 'Vinton-Shellsburg', 'Clarinda', 'Hartley-Melvin-Sanborn', 'Louisa-Muscatine', 'Camanche', 'West Delaware', 'Clarinda', 'West Delaware', 'Shenandoah', 'Louisa-Muscatine', 'Council Bluffs St. Albert', 'Maquoketa', 'Camanche', 'Vinton-Shellsburg'],
  ['Independence', 'Le Mars', 'Decorah', 'Fort Dodge', 'Newton', 'Clinton', 'Denison-Schleswig', 'North Scott', 'Le Mars', 'Central DeWitt', 'Lewis Central', 'Keokuk', 'Newton', 'Western Dubuque', 'Denison-Schleswig', 'Decorah'],
  ['Cedar Rapids Jefferson', 'Muscatine', 'Waterloo West', 'Waukee', 'Marshalltown', 'Davenport Central', 'Davenport North', 'Southeast Polk', 'Ottumwa', 'Davenport West', 'Southeast Polk', 'Davenport Central', 'Waterloo West', 'Cedar Rapids Prairie', 'Dubuque Senior', 'Cedar Rapids Jefferson'],
];
const schedule24 = [['Feb. 19', '2A', '3A'], ['Feb. 20', '3A', '1A'], ['Feb. 21', '1A', '2A']];
const girls26Teams = [
  ['Louisa-Muscatine', 'Charles City', 'Davis County', 'West Delaware', 'Clarinda', 'Clarke', 'Camanche', 'Maquoketa'],
  ['Newton', 'Mason City', 'Lewis Central', 'Le Mars', 'Keokuk', 'Denison-Schleswig', 'Decorah', 'Clinton'],
  ['Dubuque Senior', 'Waukee', 'Ottumwa', 'Waterloo West', 'Dubuque Hempstead', 'Cedar Rapids Kennedy', 'Bettendorf', 'Des Moines Lincoln'],
];
const lanes26 = [7, 8, 13, 14, 23, 24, 29, 30];
const girls26 = girlsPage(2026, 'The girls’ meet ran February 10–12 at Cadillac XBC in Waterloo. Below are the title matches and the assigned starting lanes for teams.');
girls26.source = '2026 IGHSAU official team and individual final brackets and class team lane sheets.';
girls26.tables.push(
  classTable('Individual title matches', ['Champion', 'School', 'Runner-up', 'Final pins'], [
    ['Olivia Steines', 'Camanche', 'Hadley Ihrig', '193–185'],
    ['Emily Whitehead', 'Clinton', 'Marri Feuerhelm', '233–207'],
    ['Skye Jungwirth', 'Bettendorf', 'Michelle Wilson', '223–173'],
  ]),
  table('Starting team lanes', ['Lane', 'Class 1A', 'Class 2A', 'Class 3A'], lanes26.map((lane, index) => [lane, ...girls26Teams.map(teams => teams[index])])),
);
const boys25 = boysPage(2025, 'Both girls’ and boys’ competitions took place February 24–26 at Cadillac XBC in Waterloo. This entry includes the boys’ champions, team qualifiers, and published class schedule.', [['Feb. 24', '1A', '2A'], ['Feb. 25', '2A', '3A'], ['Feb. 26', '3A', '1A']]);
boys25.tables.push(classTable('Boys’ state team qualifiers', ['Schools'], [
  ['Camanche, Charles City, Durant, Hartley-Melvin-Sanborn, Maquoketa, Shenandoah, Council Bluffs St. Albert, Vinton-Shellsburg'],
  ['Burlington, Clinton, Council Bluffs Abraham Lincoln, Decorah, Denison-Schleswig, Lewis Central, Norwalk, Waterloo East'],
  ['Bettendorf, Cedar Falls, Des Moines Lincoln, Marshalltown, Muscatine, Cedar Rapids Prairie, Waterloo West, Waukee'],
]));

export const historyArchive = {
  '2026-boys-results': boysPage(2026, 'The boys’ state tournament ran February 23–25 at Cadillac XBC in Waterloo.', [['Feb. 23', '3A', '1A'], ['Feb. 24', '1A', '2A'], ['Feb. 25', '2A', '3A']]),
  '2026-girls-results': girls26,
  '2025-results': boys25,
  '2025-girls-results': girlsPage(2025, 'The meet took place February 24–26 at Cadillac XBC in Waterloo. These are the final girls’ team matches. Individual scores and qualifying sheets are not reproduced here.'),
  '2024-results': boysPage(2024, 'The state tournament ran February 19–21 at Cadillac XBC in Waterloo. This entry records the boys’ champions and the published schedule, not the full lane assignments.', schedule24),
  '2024-meet-packet': {
    title: '2024 state tournament packet summary',
    intro: 'An on-site summary of the original information packet. Both team and individual events were held at Cadillac XBC in Waterloo. Individual sessions started at 9 a.m. and team sessions at 3 p.m.',
    source: '2024 IHSAA State Bowling Championships information packet and published tournament schedule.',
    tables: [schedule(schedule24)],
    notes: ['In the individual event, 32 qualifiers bowled three games. The top eight advanced to head-to-head, single-game bracket play. Team seeding was based on total pins after 15 Baker games.'],
  },
  '2023-results': boysPage(2023, 'Held in February in Waterloo. Teams competed at Cadillac XBC and individuals at Maple Lanes. The IHSAA results archive and advance schedule give different dates for the last competition day.'),
  '2023-meet-packet': {
    title: '2023 state tournament lane assignments and meet notes',
    intro: 'This transcription records the starting team lanes from the packet. Boys’ and girls’ teams competed at Cadillac XBC. Individual bowlers competed at Maple Lanes.',
    source: '2023 IHSAA Bowling State Information packet (team assignments, pp. 2, 4, and 6) and the IHSAA qualifying announcement.',
    tables: teamAssignments.map((teams, index) => table(`Class ${index + 1}A team lanes`, ['Lane', 'Division', 'Team'], teams.map((team, entry) => [lanes[entry], entry < 8 ? 'Boys' : 'Girls', team]))),
    notes: ['Only assigned team lanes are listed. The original packet also contains the individual starting lanes and diagrams for bracket play.'],
  },
  '2021-results': boysPage(2021, 'The state meet ran February 23–24 at Cadillac XBC in Waterloo. The 2021 archive’s 1A and 2A result buttons point to 2020 sheets, so the 2021 champions here come from the record book. Full qualifier and lane lists are not reproduced here.'),
  'bowling-record-book': {
    title: 'Iowa high school bowling record book — selected records',
    intro: 'A local transcription of selected records, not a copy of the full PDF. Before the IHSAA sanctioned boys’ bowling in 2010, the Iowa Association of Bowling Proprietors ran invitational state meets.',
    source: `${recordBook} (pp. 3, 23–24).`,
    tables: [
      yearTable('Bowling Proprietors invitational team champions', ['Class 1A or unclassified', 'Class 2A'], proprietors),
      yearTable('IHSAA boys’ state team champions', ['Class 1A', 'Class 2A', 'Class 3A'], schools),
      yearTable('State meet sites', ['Site', 'City'], hosts),
    ],
    notes: ['An asterisk marks a score the IHSAA lists as unverified. The record book gives no team results for 1980–82, 1988, or 2007–09. Class 3A of the IHSAA tournament started in 2015.'],
  },
  'bowling-coaches-2008': {
    title: 'How Iowa’s bowling coaches organized in 2008',
    intro: 'Urbandale bowling coach Chuckie Geilenfeld approached Iowa Girls Coaches Association executive secretary Mark Tiby in 2008 about organizing the state’s bowling coaches.',
    source: 'Iowa Girls Coaches Association, History of the IGCA.',
    notes: ['Instead of forming a separate organization, coaches from both girls’ and boys’ programs joined the Iowa Girls Coaches Association. Bowling became the association’s fifth sport. Waterloo’s Bob Kunkle served as its first bowling chair, and Matt Schneider of Waverly subsequently took over.'],
  },
};
