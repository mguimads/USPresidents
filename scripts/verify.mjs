// Data checks. Run: npm run verify
import fs from 'node:fs';
const P = JSON.parse(fs.readFileSync('src/data/presidents.json')), S = JSON.parse(fs.readFileSync('sources/surveys.json'));
const err = []; const ok = (c, m) => { if (!c) err.push(m); };
ok(P.length === 47, 'expected 47 presidencies'); ok(new Set(P.map(p => p.personKey)).size === 45, 'expected 45 people');
const y = s => Number(String(s).match(/\d{4}/)?.[0]);
P.forEach((p, i) => {
  ok(p.id === i + 1 && p.number === p.id, `${p.fullName}: order`);
  if (i) ok(p.term.start === P[i - 1].term.end, `${p.fullName}: term does not start when the previous one ends`);
  ok(p.notableQuote && p.quoteSource && ['Sourced', 'Reported by others', 'Slogan or motto'].includes(p.quoteStatus), `${p.fullName}: quote has no source`);
  ok(!('scoreBreakdown' in p) && !('consensusRating' in p), `${p.fullName}: invented score still present`);
  const age = y(p.term.start) - y(p.born); ok(age >= 42 && age <= 79, `${p.fullName}: age at start ${age}`);
  if (p.died) ok(y(p.died) >= y(p.term.end), `${p.fullName}: died before leaving office`);
  if (p.id === 47) return ok(p.surveys === null && p.score === null, '47 must be unrated');
  const a = S.apsa2024.ratings[p.fullName]; ok(a && p.surveys.apsa2024.rank === a[0] && p.surveys.apsa2024.rating === a[1] && p.score === a[1], `${p.fullName}: 2024 rating`);
  const c = S.cspan2021.ratings[p.fullName]; ok(c ? p.surveys.cspan2021.rank === c[0] && p.surveys.cspan2021.score === c[1] : p.surveys.cspan2021 === null, `${p.fullName}: C-SPAN`);
});
const perm = (a, n, m) => ok([...a].sort((x, z) => x - z).every((v, i) => v === i + 1) && a.length === n, `${m}: ranks are not 1..${n}`);
perm(Object.values(S.apsa2024.ratings).map(r => r[0]), 45, '2024'); perm(Object.values(S.cspan2021.ratings).map(r => r[0]), 44, 'C-SPAN');
for (const k of Object.keys(S.cspan2021.categories['Abraham Lincoln'])) perm(Object.values(S.cspan2021.categories).map(c => c[k]), 44, k);
const all = JSON.stringify(P);
for (const bad of ['Nearly all men can stand adversity', 'first it will make you miserable', 'dream more, learn more', "explain why you didn't", 'installed the first bathtub']) ok(!all.includes(bad), `misattribution is back: ${bad}`);
if (err.length) { console.error(err.join('\n')); process.exit(1); }
console.log(`All checks passed: ${P.length} presidencies, ${P.filter(p => p.quoteStatus === 'Sourced').length} sourced quotes, 2 surveys.`);
