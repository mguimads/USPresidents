"""Applies the December 2026 fact-check to src/data/presidents.json and writes CORRECTIONS.md.
Every replacement must find its exact old text, so nothing can silently fail."""
import json,sys
F='src/data/presidents.json'; P=json.load(open(F)); S=json.load(open('sources/surveys.json'))
if 'surveys' in P[0]: sys.exit('already applied')
by={p['id']:p for p in P}; log=[]
def fix(i,path,old,new,why):
    p=by[i]
    def sub(o):
        if isinstance(o,str): return (o.replace(old,new),o.count(old))
        if isinstance(o,list):
            r=[sub(x) for x in o]; return ([x[0] for x in r if x[0]!=''],sum(x[1] for x in r))
        if isinstance(o,dict):
            r={k:sub(v) for k,v in o.items()}; return ({k:v[0] for k,v in r.items()},sum(v[1] for v in r.values()))
        return (o,0)
    p[path],n=sub(p[path])
    if n!=1: sys.exit(f'{i} {path}: matched {n} times: {old}')
    log.append((i,p['fullName'],old,new,why))
A,C,FF,E,L='keyAchievements','controversies','funFacts','evaluation','legacySummary'
fix(3,C,'has been confirmed through DNA evidence','is accepted by most historians, who conclude he fathered her children on the basis of DNA testing and documents','DNA showed a link to the Jefferson male line; it is not proof on its own')
fix(6,A,'Erie Canal Completion','Chesapeake and Ohio Canal Begun','The Erie Canal was a New York State project, not his')
fix(6,A,'Supported infrastructure projects that facilitated westward expansion and economic growth.','Construction of the Chesapeake and Ohio Canal began during his administration, one of several canals and roads it supported.','Same')
for a in by[6][A]:
    if a['title'].startswith('Chesapeake'): a['year']='1828'
    if a['title'].startswith('Smithsonian'): a['year']='1846'
fix(7,FF,'He fought in at least 13 duels and carried two bullets in his body for most of his life.','He fought several duels, killing Charles Dickinson in 1806, and carried a bullet from that duel for the rest of his life.','The number 13 is not documented')
fix(8,A,'a reform that lasted until the Federal Reserve era.','repealed in 1841, then restored under Polk in 1846.','It did not last continuously')
fix(9,A,'Delivered a nearly two-hour inaugural speech in cold rain without a coat, contributing to the illness that killed him.','Delivered a nearly two-hour inaugural speech on a cold day. He fell ill about three weeks later; modern research points to enteric fever, not the weather.','The rain-and-no-coat cause of death is a legend')
fix(9,FF,' in freezing rain','','Same')
fix(10,FF,'He has a grandson who was still alive in the 2020s, despite Tyler being born in 1790.','His grandson Harrison Ruffin Tyler lived until May 2025, 235 years after Tyler was born.','Out of date')
fix(11,L,'all four of his stated territorial goals','all four of his stated goals','Two of the four goals were not territorial')
fix(13,FF,'He installed the first bathtub and the first kitchen stove in the White House.','The story that he installed the first White House bathtub is a hoax, invented by the journalist H. L. Mencken in 1917.','Hoax presented as fact')
fix(14,C,'He struggled with alcoholism throughout his presidency.','He struggled with heavy drinking during his life, and opponents used it against him.','"Throughout his presidency" is not supported')
fix(15,FF,'He was 65 when inaugurated, the oldest president until Ronald Reagan.','He was 65 when inaugurated, then the second oldest after William Henry Harrison, who was 68.','Wrong')
fix(17,FF,'He never attended school and was taught to read by his wife.','He never attended school. He learned to read as an apprentice tailor, and his wife later helped with his writing and arithmetic.','Wrong')
fix(18,A,'Credit Mobilier and the Whiskey Ring','the Whiskey Ring and the Belknap affair','Credit Mobilier happened before he took office')
fix(18,FF,'He was once arrested for speeding on his horse in Washington, D.C. — the only sitting president arrested.','A police officer later recalled arresting him in 1872 for speeding in his horse-drawn carriage in Washington, D.C.','Rests on one later account')
fix(18,FF,'was a clerical error at West Point','was an error by the congressman who nominated him to West Point','Wrong')
fix(20,FF,'He could simultaneously write in Latin with one hand and Greek with the other.','A popular story says he could write Latin with one hand and Greek with the other at the same time; there is no firm evidence for it.','Legend')
fix(21,FF,'He owned 80 pairs of pants and was known as the best-dressed president.','He was known for his elegant clothes and reputedly owned about 80 pairs of trousers.','Anecdote')
fix(22,L,'he was the only president to serve two non-consecutive terms.','he was the first president to serve two non-consecutive terms.','Out of date since January 2025')
fix(22,FF,'He is the only president to serve two non-consecutive terms (22nd and 24th president).','He was the first president to serve two non-consecutive terms (22nd and 24th president).','Same')
fix(22,FF,'He had secret surgery to remove a cancerous tumor from his jaw on a yacht to avoid public panic.','He married Frances Folsom in 1886, the only president to have a wedding in the White House itself.','The surgery was in 1893, in his second term')
fix(23,FF,'but was too afraid to touch the light switches','and reportedly would not touch the light switches','Anecdote')
fix(24,FF,'— the only person to hold the office non-consecutively','— the first person to hold the office non-consecutively','Out of date since January 2025')
fix(26,C,'also held paternalistic views about non-white peoples','also expressed racist views about non-white peoples','Euphemism')
fix(27,A,'Actually filed more antitrust suits than Roosevelt, including the breakup of Standard Oil and American Tobacco.','Brought about 70 antitrust cases in four years, against about 40 in seven years under Roosevelt. The Standard Oil and American Tobacco cases, begun under Roosevelt, were won in 1911.','Those two suits were not his')
fix(27,FF,'and reportedly got stuck in the White House bathtub','; the story that he got stuck in the White House bathtub is not true','Legend')
fix(27,FF,'He actually preferred the Chief Justice role and said it was his greatest achievement.','He preferred the Chief Justice role to the presidency.','Second half unsourced')
fix(29,FF,'He lost the White House china set in a poker game.','A story says he gambled away a set of White House china at poker; it is not firmly documented.','Legend')
fix(30,L,'and famously declared the business of America is business','and said that "the chief business of the American people is business"','Misquotation')
fix(30,FF,"when a woman told him she bet she could get more than two words out of him, he replied: 'You lose.'","though the famous 'You lose' reply to a dinner guest is a story he himself denied",'Apocryphal')
fix(31,A,'Hoover Dam Authorization','Hoover Dam Construction Begins','Authorised in 1928 under Coolidge')
fix(31,A,'Authorized the construction of the massive dam on the Colorado River, a landmark infrastructure project.','Construction of the dam on the Colorado River, authorized under Coolidge in 1928, went ahead under his administration.','Same')
fix(31,C,'He ordered the U.S. Army to violently disperse the Bonus Army of WWI veterans camping in Washington.','He sent the Army against the Bonus Army of WWI veterans in Washington. General MacArthur cleared their camp by force, going beyond his orders, and Hoover endorsed it afterwards.','He did not order the clearing of the camp')
fix(31,FF,'He spoke Mandarin Chinese fluently and lived in China with his wife.','He worked in China as a mining engineer before his political career; his wife Lou learned the language far better than he did.','He gave up learning Chinese')
fix(32,C,'the internment of over 120,000 Japanese Americans','the internment of about 120,000 people of Japanese descent, most of them U.S. citizens','Precision')
fix(33,FF,'He never went to college, making him the last president without a college degree.','He is the most recent president without a college degree.','He attended some classes')
fix(34,A,'the largest public works project in history','then the largest public works project in U.S. history','Overclaim')
fix(36,C,'becoming','becoming','') if False else None
fix(36,C,'costing 58,000 American lives','which in total cost about 58,000 American lives, before and after he left office','The figure is for the whole war')
fix(39,A,'Department of Energy and Education','Departments of Energy and Education','Two departments: 1977 and 1979')
fix(39,A,'Created two new cabinet departments to address energy policy and education.','Created two new cabinet departments: Energy in 1977 and Education in 1979.','Same')
fix(39,A,'Brokered the historic peace agreement between Egypt and Israel, the first peace treaty between Israel and an Arab nation.','Brokered the framework agreed by Egypt and Israel in 1978, which led to their peace treaty in 1979, the first between Israel and an Arab state.','The Accords were not the treaty')
fix(40,C,'His tax cuts tripled the national debt from $1 trillion to $2.9 trillion.','The national debt roughly tripled in his two terms, through tax cuts, higher military spending and recession.','Not only the tax cuts')
fix(41,A,'Assembled a 34-nation coalition','Assembled a broad international coalition','Sources count the coalition differently')
fix(41,FF,'He was the youngest naval aviator when he received his wings at age 18 during WWII.','He was one of the youngest naval aviators of WWII, commissioned days before his 19th birthday.','The Navy no longer claims "youngest"')
fix(41,FF,'— the longest presidential marriage in history','— the longest presidential marriage until Jimmy and Rosalynn Carter passed it in 2019','Out of date')
fix(42,A,"creating the world's largest free trade zone","creating what was then the world's largest free trade area",'Overclaim')
fix(42,A,'the longest peacetime economic expansion in history','the longest peacetime economic expansion up to that time','Out of date')
fix(43,A,'saving an estimated 25 million lives in Africa','credited with saving an estimated 25 million lives by 2023, mostly in Africa','Precision')
fix(43,E,'launched on false pretenses','launched on intelligence that proved wrong','Verdict stated as fact')
fix(45,C,'He refused to accept the results of the 2020 election and encouraged the January 6 Capitol riot.','He refused to concede the 2020 election and tried to overturn the result. The House impeached him over the January 6 Capitol attack; the Senate acquitted him.','States what happened')
fix(45,A,'Three Supreme Court Appointments','Three Supreme Court Appointments (2017–2020)','Dates')
fix(46,L,'Russias invasion',"Russia's invasion",'Typo')
fix(46,C,'led to his unprecedented decision to drop out of the 2024 race','led him to leave the 2024 race in July, after he had already won enough delegates for the nomination','Truman and Johnson also gave up re-election')
fix(46,E,'His decision to step aside from the 2024 race was historically unprecedented.','No earlier candidate had stepped aside so late after winning the primaries.','Same')
fix(46,A,'oversaw Finland and Sweden joining NATO','saw Finland (2023) and Sweden (2024) join NATO','Dates')
fix(46,FF,'At 78, he was the oldest person to be inaugurated as president.','At 78, he was the oldest person inaugurated as president until Donald Trump in 2025.','Out of date')
fix(47,FF,'JD Vance is one of the youngest vice presidents in modern history.','JD Vance took office at 40, the third-youngest vice president, after Breckinridge and Nixon.','Vague')
# verdict sentences that contradicted the published surveys
fix(8,E,'He is generally rated below average, though some','Both surveys place him in the lower half, though some','Matches the surveys')
fix(21,E,'He is generally rated as an average president who showed unexpected integrity.','Experts place him in the lower half of the rankings, though he is respected for unexpected integrity.','Matches the surveys')
fix(34,E,'He is solidly ranked among the near-great presidents.','Both surveys rank him in the top ten.','Matches the surveys')
fix(35,E,'Historians rate him above average','Both surveys rank him in the top ten','Matches the surveys')
fix(38,E,'He is rated below average as a president but','He ranks in the middle to lower half of both surveys but is','Matches the surveys')
fix(39,E,"Jimmy Carter's presidency is generally rated below average despite the landmark Camp David Accords.","Jimmy Carter's presidency ranks near the middle of both surveys, helped by the landmark Camp David Accords.",'Matches the surveys')
fix(42,E,'He is rated above average, with','He ranks in the upper half of both surveys, with','Matches the surveys')
fix(43,E,'He is generally rated below average, with','He ranks in the lower half of both surveys, with','Matches the surveys')
fix(44,E,'He is rated above average with a legacy still being evaluated.','Both surveys rank him in the top ten, with a legacy still being evaluated.','Matches the surveys')
fix(45,E,'Historians are divided, but early scholarly assessments place him in the below-average category.','His first term ranked last of 45 in the 2024 expert survey and 41st of 44 in the 2021 one. In the 2024 survey, respondents who identified as Republican or conservative rated him higher than the others did.','Matches the surveys')
fix(46,E,'Early assessments place him in the average range with notable legislative achievements.','The 2024 expert survey, taken while he was still in office, ranked him 14th of 45.','Matches the surveys')
by[39][A][[a['title'] for a in by[39][A]].index('Departments of Energy and Education')]['year']='1977'
# quotations: id -> (quote or None to keep, source, status)
Q={1:(0,'Letter to his niece Harriet Washington, 30 October 1791','V'),2:(0,'Closing argument, Boston Massacre trials, December 1770','V'),3:(0,'Letter to John Adams, 10 June 1815','V'),4:(0,'The Federalist, No. 51, February 1788','V'),5:(0,'First Inaugural Address, 4 March 1817','V'),
6:('To furnish the means of acquiring knowledge is … the greatest benefit that can be conferred upon mankind.','Report on establishing the Smithsonian Institution, c. 1846','V'),
7:('The brave man inattentive to his duty, is worth little more to his country, than the coward who deserts her in the hour of danger.','To troops who had abandoned their lines at New Orleans, 8 January 1815','V'),
8:('All the lessons of history and experience must be lost upon us if we are content to trust alone to the peculiar advantages we happen to possess.','Inaugural Address, 4 March 1837','V'),
9:(0,'Letter to Simón Bolívar, 27 September 1829','V'),10:(0,'Message to Congress, 1 June 1841','V'),11:(0,'Diary, 29 December 1848','V'),
12:('Let us invoke a continuance of the same protecting care which has led us from small beginnings to the eminence we this day occupy.','Inaugural Address, 5 March 1849','V'),
13:(0,'Speech in Buffalo, New York, 13 September 1844','V'),14:(0,'Third Annual Message, 31 December 1855','V'),15:(0,'Message to Congress, 8 January 1861','V'),
16:('With malice toward none, with charity for all; with firmness in the right, as God gives us to see the right, let us strive on to finish the work we are in.','Second Inaugural Address, 4 March 1865','V'),
17:('Legislation can neither be wise nor just which seeks the welfare of a single interest at the expense and to the injury of many and varied interests …','Veto message to the House of Representatives, 22 February 1869','V'),
18:(0,'Said to the surgeon John H. Brinton in early 1862, as recalled in Brinton’s memoirs (1914)','R'),19:(0,'Inaugural Address, 5 March 1877','V'),
20:('Next in importance to freedom and justice is popular education, without which neither freedom nor justice can be permanently maintained.','Letter accepting the Republican nomination, 12 July 1880','V'),
21:("Madam, I may be President of the United States, but my private life is nobody's damn business.",'Reported reply to a temperance reformer; quoted by his biographer Thomas C. Reeves (1975)','R'),
22:('Your every voter, as surely as your Chief Magistrate, under the same high sanction, though in a different sphere, exercises a public trust.','First Inaugural Address, 4 March 1885','V'),
23:('When and under what conditions is the black man to have a free ballot?','First Annual Message to Congress, 3 December 1889','V'),
24:(0,'Reported remark; quoted by his biographer H. Paul Jeffers (2000)','R'),
25:('Let us ever remember that our interest is in concord, not in conflict; and that our real eminence rests in the victories of peace, not those of war.','Speech at the Pan-American Exposition, Buffalo, 5 September 1901, the day before he was shot','V'),
26:('It is not the critic who counts, not the man who points out how the strong man stumbled, or where the doer of deeds could have done better.','“Citizenship in a Republic”, speech at the Sorbonne, Paris, 23 April 1910','V'),
27:('The truth is that in my present life I don’t remember that I ever was president.','Letter of 1925, as Chief Justice; quoted by James Chace (2004)','R'),
28:(0,'Address to Congress asking for a declaration of war, 2 April 1917','V'),29:("America's present need is not heroics, but healing; not nostrums, but normalcy …",'Speech in Boston, 24 May 1920 (Wikiquote’s date; some sources give 14 May)','V'),
30:(0,'Address to the American Society of Newspaper Editors, 17 January 1925','V'),31:(0,'Address in Lincoln, Nebraska, 16 January 1936','V'),32:(0,'First Inaugural Address, 4 March 1933','V'),
33:(0,'Sign on his desk. He made the saying famous but did not coin it','S'),
34:('In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.','Farewell Address, 17 January 1961','V'),
35:(0,'Inaugural Address, 20 January 1961','V'),36:('And we shall overcome.','“The American Promise”, address to Congress on voting rights, 15 March 1965, quoting the civil rights anthem','V'),
37:(0,'Televised question-and-answer session, 17 November 1973','V'),38:('My fellow Americans, our long national nightmare is over.','Remarks on taking the oath of office, 9 August 1974','V'),
39:(0,'White House remarks on the Universal Declaration of Human Rights, 6 December 1978','V'),40:(0,'Speech at the Brandenburg Gate, West Berlin, 12 June 1987','V'),
41:(0,'Republican National Convention acceptance speech, 18 August 1988 (a phrase from a longer sentence)','V'),42:(0,'First Inaugural Address, 20 January 1993','V'),
43:(0,'Address to a joint session of Congress, 20 September 2001','V'),44:(0,'Refrain of his New Hampshire primary speech, 8 January 2008','S'),
45:(0,'Campaign slogan, 2016. Ronald Reagan used a similar line in 1980','S'),46:(0,'Speech at Independence Hall, Philadelphia, 1 September 2022','V'),47:(0,'Campaign slogan, 2024. Ronald Reagan used a similar line in 1980','S')}
ST={'V':'Sourced','R':'Reported by others','S':'Slogan or motto'}; ql=[]
for i,(q,src,st) in Q.items():
    p=by[i]
    if q: ql.append((i,p['fullName'],p['notableQuote'],q)); p['notableQuote']=q
    p['quoteSource']=src; p['quoteStatus']=ST[st]
# scores
ap=S['apsa2024']['ratings']; cs=S['cspan2021']; first=set()
for p in P:
    n=p['fullName']; p.pop('scoreBreakdown'); p.pop('consensusRating'); second=p['id']==47
    p['personKey']=n
    p['surveys']=None if second else {'apsa2024':{'rank':ap[n][0],'rating':ap[n][1]},'cspan2021':({'rank':cs['ratings'][n][0],'score':cs['ratings'][n][1],'categories':cs['categories'][n]} if n in cs['ratings'] else None)}
    p['score']=None if second else ap[n][1]
    r=None if second else ap[n][0]
    p['standing']='Not yet rated' if r is None else 'Top quarter' if r<=11 else 'Second quarter' if r<=23 else 'Third quarter' if r<=34 else 'Bottom quarter'
json.dump(P,open(F,'w'),ensure_ascii=False,indent=2)
with open('CORRECTIONS.md','w') as f:
    f.write('# Corrections, December 2026\n\n## Scores\n\nThe old 0–100 scores, their five sub-scores and the "Great / Near Great / …" labels had no source and were removed. They are replaced by two published expert surveys (see `sources/surveys.json`).\n\n## Quotations replaced or reworded\n\n| President | Before | Now |\n|---|---|---|\n')
    for i,n,a,b in ql: f.write(f'| {n} | {a} | {b} |\n')
    f.write('\n## Facts\n\n| President | Before | Now | Why |\n|---|---|---|---|\n')
    for i,n,a,b,w in log: f.write(f'| {n} | {a} | {b or "(removed)"} | {w} |\n')
print(len(log),'text corrections;',len(ql),'quotes changed')
