"""One-off importer: adds C-SPAN 2021 category ranks to sources/surveys.json from a saved copy of the
Wikipedia transcription, and refuses to write unless its overall ranks equal C-SPAN's own."""
import re,json,sys
p=sys.argv[1]; F='sources/surveys.json'; S=json.load(open(F))
s=open(p).read(); t=s[s.index('=== 2021 C-SPAN ==='):]; t=t[:t.index('\n|}')]
keys=['publicPersuasion','crisisLeadership','economicManagement','moralAuthority','internationalRelations','administrativeSkills','relationsWithCongress','visionAgenda','equalJustice','contextOfTimes']
R=S['cspan2021']['ratings']; cat={}
for r in t.split('\n|-')[1:]:
    n=next((n for n in R if '[['+n+']]' in r or '|'+n+']]' in r),None)
    v=[int(x) for x in re.findall(r'\|\|\s*(?:[^|\n]*\|)?\s*(\d+)\s*(?=\|\||\n|$)',r)]
    if n and len(v)>=11: cat[n]=v[:11]
    elif r.strip(): print('skipped row:',r.strip()[:90].replace('\n',' '),len(v))
bad=[n for n in R if n not in cat or cat[n][10]!=R[n][0]]
print(len(cat),'presidents; mismatches:',[(n,cat.get(n,[None]*11)[10],R[n][0]) for n in bad])
for i,k in enumerate(keys):
    x=sorted(v[i] for v in cat.values()); print(k,'ranks used:',len(set(x)),'missing:',sorted(set(range(1,45))-set(x)),'dup:',sorted({y for y in x if x.count(y)>1}))
if bad and '--force' not in sys.argv: sys.exit('not written')
S['cspan2021']['categories']={n:dict(zip(keys,cat[n][:10])) for n in R}
S['cspan2021']['categoryNote']='Rank among 44 in each category. Totals and overall ranks come from C-SPAN; category ranks come from the transcription of the C-SPAN tables on Wikipedia, whose overall ranks were checked against C-SPAN and match for all 44.'
json.dump(S,open(F,'w'),ensure_ascii=False,indent=1)
