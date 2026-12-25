import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import presidentsData from '../data/presidents.json';
import { CSPAN_CATEGORIES } from '../data/surveys';

const PARTY_COLORS = {
  'Republican': '#dc2626',
  'Democrat': '#2563eb',
  'Democratic-Republican': '#d97706',
  'Whig': '#7c3aed',
  'Federalist': '#059669',
  'Independent': '#6b7280',
  'National Union': '#0d9488',
};

function SectionCard({ title, subtitle, children, className = '' }) {
  return (
    <section className={`bg-white border border-presidential-blue/10 rounded-lg shadow-editorial overflow-hidden ${className}`}>
      <div className="px-6 pt-6 pb-4 border-b border-gray-100">
        <h2 className="font-serif text-lg font-bold text-presidential-blue">{title}</h2>
        {subtitle && <p className="text-xs font-sans text-gray-600 mt-1">{subtitle}</p>}
      </div>
      <div className="p-6">{children}</div>
    </section>
  );
}

function HBar({ label, value, maxValue, color = '#1e3a5f', suffix = '', sub, onClick }) {
  const pct = maxValue > 0 ? (value / maxValue) * 100 : 0;
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      className={`flex items-center gap-3 group ${onClick ? 'w-full text-left hover:bg-presidential-parchment/50 -mx-2 px-2 py-1 rounded transition-colors cursor-pointer' : 'py-1'}`}
      onClick={onClick}
    >
      <span className="text-xs font-sans text-gray-600 w-36 shrink-0 truncate group-hover:text-presidential-blue transition-colors">
        {label}
        {sub && <span className="block text-[10px] text-gray-600 font-normal">{sub}</span>}
      </span>
      <div className="flex-1 h-5 bg-gray-50 rounded overflow-hidden border border-gray-100">
        <div
          className="h-full rounded transition-all duration-700 ease-out"
          style={{ width: `${Math.max(pct, 1)}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs font-mono text-gray-700 w-12 text-right shrink-0 font-semibold">
        {typeof value === 'number' ? (Number.isInteger(value) ? value : value.toFixed(1)) : value}{suffix}
      </span>
    </Tag>
  );
}

function StatBox({ label, value, sub, accent = false }) {
  return (
    <div className={`rounded-lg border p-4 text-center ${accent ? 'bg-presidential-blue text-white border-presidential-blue' : 'bg-white border-presidential-blue/10'}`}>
      <div className={`font-serif text-2xl font-bold ${accent ? 'text-white' : 'text-presidential-blue'}`}>{value}</div>
      <div className={`text-[10px] uppercase tracking-widest font-sans mt-1 ${accent ? 'text-blue-200' : 'text-gray-600'}`}>{label}</div>
      {sub && <div className={`text-[10px] font-sans mt-1 ${accent ? 'text-blue-200' : 'text-gray-600'}`}>{sub}</div>}
    </div>
  );
}

function MiniRankRow({ rank, president, score, highlight }) {
  const scoreColor = score >= 80 ? 'text-emerald-700' : score >= 60 ? 'text-blue-600' : score >= 40 ? 'text-amber-700' : 'text-red-600';
  return (
    <Link
      to={`/president/${president.id}`}
      className={`flex items-center gap-3 py-2 px-2 -mx-2 rounded hover:bg-presidential-parchment/50 transition-colors no-underline group ${highlight ? 'bg-presidential-parchment/30' : ''}`}
    >
      <span className="w-6 h-6 rounded-full bg-presidential-parchment flex items-center justify-center text-[10px] font-bold font-mono text-presidential-blue shrink-0">
        {rank}
      </span>
      <div className="flex-1 min-w-0">
        <span className="text-sm font-sans font-medium text-gray-700 group-hover:text-presidential-blue transition-colors truncate block">
          {president.fullName}
        </span>
        <span className="text-[10px] font-sans text-gray-600">{president.term.start}–{president.term.end}</span>
      </div>
      <span className={`text-sm font-mono font-bold ${scoreColor} shrink-0`}>{score.toFixed(1)}</span>
    </Link>
  );
}

function ScatterPlot({ points, width = 700, height = 300 }) {
  const pad = { top: 20, right: 20, bottom: 40, left: 45 };
  const w = width - pad.left - pad.right;
  const h = height - pad.top - pad.bottom;
  const minYear = Math.min(...points.map(p => p.x));
  const maxYear = Math.max(...points.map(p => p.x));
  const yearRange = maxYear - minYear || 1;

  const ticks = [0, 20, 40, 60, 80, 100];
  const yearTicks = [];
  for (let y = Math.ceil(minYear / 20) * 20; y <= maxYear; y += 20) yearTicks.push(y);

  const windowSize = 5;
  const sorted = [...points].sort((a, b) => a.x - b.x);
  const trendPoints = sorted.map((pt, i) => {
    const start = Math.max(0, i - Math.floor(windowSize / 2));
    const end = Math.min(sorted.length, i + Math.ceil(windowSize / 2));
    const slice = sorted.slice(start, end);
    const avg = slice.reduce((s, p) => s + p.y, 0) / slice.length;
    return { x: pt.x, y: avg };
  });
  const trendPath = trendPoints.map((pt, i) => {
    const x = pad.left + ((pt.x - minYear) / yearRange) * w;
    const y = pad.top + h - (pt.y / 100) * h;
    return `${i === 0 ? 'M' : 'L'}${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      {ticks.map(t => {
        const y = pad.top + h - (t / 100) * h;
        return (
          <g key={t}>
            <line x1={pad.left} x2={pad.left + w} y1={y} y2={y} stroke="#f3f4f6" strokeWidth={1} />
            <text x={pad.left - 8} y={y + 4} textAnchor="end" className="fill-gray-400" style={{ fontSize: 10 }}>{t}</text>
          </g>
        );
      })}
      {yearTicks.map(yr => {
        const x = pad.left + ((yr - minYear) / yearRange) * w;
        return (
          <g key={yr}>
            <line x1={x} x2={x} y1={pad.top} y2={pad.top + h} stroke="#f9fafb" strokeWidth={1} />
            <text x={x} y={pad.top + h + 16} textAnchor="middle" className="fill-gray-400" style={{ fontSize: 10 }}>{yr}</text>
          </g>
        );
      })}
      <path d={trendPath} fill="none" stroke="#1e3a5f" strokeWidth={2} opacity={0.3} />
      {points.map((pt, i) => {
        const x = pad.left + ((pt.x - minYear) / yearRange) * w;
        const y = pad.top + h - (pt.y / 100) * h;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={5} fill={pt.color} opacity={0.85} stroke="white" strokeWidth={1.5} />
            <title>{`${pt.label}: ${pt.y} out of 100 (${pt.x})`}</title>
          </g>
        );
      })}
      <text x={width / 2} y={height - 2} textAnchor="middle" className="fill-gray-400" style={{ fontSize: 10 }}>Year they took office</text>
      <text x={12} y={pad.top + h / 2} textAnchor="middle" transform={`rotate(-90, 12, ${pad.top + h / 2})`} className="fill-gray-400" style={{ fontSize: 10 }}>Expert rating</text>
    </svg>
  );
}

export default function Analytics() {
  const stats = useMemo(() => {
    // One entry per person: the surveys rate Cleveland's two terms together and only Trump's first term.
    const seen = new Set();
    const scored = presidentsData.filter(p => p.score != null && !seen.has(p.personKey) && seen.add(p.personKey));
    const uniquePresidents = [...new Set(presidentsData.map(p => p.personKey))];

    const avgScore = scored.reduce((s, p) => s + p.score, 0) / scored.length;
    const highestScored = [...scored].sort((a, b) => b.score - a.score);
    const top10 = highestScored.slice(0, 10);
    const bottom10 = [...scored].sort((a, b) => a.score - b.score).slice(0, 10);
    const median = [...scored.map(p => p.score)].sort((a, b) => a - b)[Math.floor(scored.length / 2)];

    const byParty = {};
    scored.forEach(p => {
      if (!byParty[p.party]) byParty[p.party] = { scores: [], count: 0 };
      byParty[p.party].scores.push(p.score);
      byParty[p.party].count++;
    });
    const partyStats = Object.entries(byParty).map(([party, d]) => ({
      party,
      avg: d.scores.reduce((s, v) => s + v, 0) / d.scores.length,
      count: d.count,
      best: Math.max(...d.scores),
      worst: Math.min(...d.scores),
    })).sort((a, b) => b.avg - a.avg);

    const byEra = {};
    scored.forEach(p => {
      if (!byEra[p.era]) byEra[p.era] = { scores: [], presidents: [] };
      byEra[p.era].scores.push(p.score);
      byEra[p.era].presidents.push(p);
    });
    const eraStats = Object.entries(byEra).map(([era, d]) => ({
      era,
      avg: d.scores.reduce((s, v) => s + v, 0) / d.scores.length,
      count: d.scores.length,
      best: d.presidents.reduce((b, p) => p.score > b.score ? p : b),
      worst: d.presidents.reduce((w, p) => p.score < w.score ? p : w),
    }));

    const inBoth = scored.filter(p => p.surveys.cspan2021);
    // Ranks re-numbered among the 44 people rated by both surveys, so the comparison is like for like.
    const rank2024 = new Map([...inBoth].sort((a, b) => a.surveys.apsa2024.rank - b.surveys.apsa2024.rank).map((p, i) => [p.id, i + 1]));
    const gaps = inBoth.map(p => ({ p, a: rank2024.get(p.id), c: p.surveys.cspan2021.rank }))
      .map(g => ({ ...g, gap: g.c - g.a }))
      .sort((x, y) => Math.abs(y.gap) - Math.abs(x.gap)).slice(0, 10);
    const categoryEnds = CSPAN_CATEGORIES.map(([key, label]) => {
      const o = [...inBoth].sort((a, b) => a.surveys.cspan2021.categories[key] - b.surveys.cspan2021.categories[key]);
      return { key, label, first: o[0], last: o[o.length - 1] };
    });

    const stateCount = {};
    const born = new Set();
    presidentsData.forEach(p => {
      if (p.birthState && !born.has(p.personKey)) {
        born.add(p.personKey);
        const state = p.birthState.replace(' (Colony)', '');
        stateCount[state] = (stateCount[state] || 0) + 1;
      }
    });
    const topStates = Object.entries(stateCount).sort((a, b) => b[1] - a[1]).slice(0, 10);

    const yearsServed = {};
    presidentsData.forEach(p => {
      if (p.term.end !== 'Incumbent') yearsServed[p.personKey] = (yearsServed[p.personKey] || 0) + (parseInt(p.term.end) - parseInt(p.term.start));
    });
    const mean = a => a.reduce((t, p) => t + p.score, 0) / a.length;
    const longer = scored.filter(p => yearsServed[p.personKey] > 4);
    const upTo4 = scored.filter(p => yearsServed[p.personKey] <= 4 && yearsServed[p.personKey] > 1);
    const brief = scored.filter(p => yearsServed[p.personKey] <= 1);
    const longerAvg = mean(longer), upTo4Avg = mean(upTo4), briefAvg = mean(brief);

    const vpToPres = presidentsData.filter(p => p.previousRole && p.previousRole.toLowerCase().includes('vice president'));

    const scatterPoints = scored.map(p => ({
      x: parseInt(p.term.start),
      y: p.score,
      color: PARTY_COLORS[p.party] || '#6b7280',
      label: p.fullName,
    }));

    const partyTermYears = {};
    presidentsData.forEach(p => {
      const start = parseInt(p.term.start);
      const end = p.term.end === 'Incumbent' ? 2026 : parseInt(p.term.end);
      partyTermYears[p.party] = (partyTermYears[p.party] || 0) + (end - start);
    });
    const partyYearEntries = Object.entries(partyTermYears).sort((a, b) => b[1] - a[1]);

    return {
      scored, uniquePresidents, avgScore, top10, bottom10, median, partyStats, eraStats, gaps, categoryEnds, topStates,
      longer, upTo4, brief, longerAvg, upTo4Avg, briefAvg, vpToPres, scatterPoints, partyYearEntries,
    };
  }, []);

  const maxStateCount = stats.topStates[0]?.[1] || 1;
  const maxPartyYears = stats.partyYearEntries[0]?.[1] || 1;

  return (
    <div className="min-h-screen bg-presidential-parchment text-presidential-charcoal antialiased">
      {/* Nav */}
      <nav className="bg-white border-b border-presidential-blue/10 px-4 md:px-8 py-3 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-presidential-blue hover:text-presidential-crimson transition-colors font-sans text-sm font-medium group">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Encyclopedia
          </Link>
          <span className="text-xs font-mono text-gray-600">{stats.scored.length} presidents rated</span>
        </div>
      </nav>

      {/* Header */}
      <header className="bg-white border-b border-presidential-blue/10 px-4 md:px-8 py-10 md:py-14">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-presidential-crimson">Volume II</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-presidential-blue mt-1">Analytics &amp; Statistics</h1>
          <p className="text-sm font-sans text-gray-600 mt-2 italic">What {stats.scored.length} presidents look like through two expert surveys. Ratings are the 2024 Presidential Greatness Project means unless stated.</p>
        </div>
      </header>

      {/* Key metrics row */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          <StatBox label="Average rating" value={stats.avgScore.toFixed(1)} accent />
          <StatBox label="Median rating" value={stats.median} />
          <StatBox label="Highest" value={stats.top10[0].score} sub={stats.top10[0].fullName} />
          <StatBox label="Lowest" value={stats.bottom10[0].score} sub={stats.bottom10[0].fullName} />
          <StatBox label="People who served" value={stats.uniquePresidents.length} />
          <StatBox label="Expert responses" value="154" />
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">

        {/* Row 1: Score Timeline + Rankings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <SectionCard title="Expert ratings over time" subtitle="Each dot is one president, coloured by party. The line is a five-president moving average." className="lg:col-span-2">
            <ScatterPlot points={stats.scatterPoints} />
            <div className="flex flex-wrap gap-4 mt-4 justify-center">
              {Object.entries(PARTY_COLORS).map(([party, color]) => (
                <div key={party} className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-[10px] font-sans text-gray-600">{party}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Highest rated" subtitle="2024 expert survey, out of 100">
            <div className="space-y-0.5">
              {stats.top10.map((p, i) => (
                <MiniRankRow key={p.id} rank={i + 1} president={p} score={p.score} highlight={i < 3} />
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Row 2: Bottom 10 + Rating Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <SectionCard title="Lowest rated" subtitle="2024 expert survey, out of 100">
            <div className="space-y-0.5">
              {stats.bottom10.map((p, i) => (
                <MiniRankRow key={p.id} rank={stats.scored.length - i} president={p} score={p.score} highlight={i < 3} />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Where the two surveys disagree most" subtitle="Rank among the 44 people in both. A plus sign means the 2024 survey ranks them higher than C-SPAN 2021 did">
            <table className="w-full text-sm font-sans">
              <thead><tr className="text-left text-xs text-gray-600"><th className="font-semibold pb-2">President</th><th className="font-semibold pb-2 text-right">2024</th><th className="font-semibold pb-2 text-right">C-SPAN</th><th className="font-semibold pb-2 text-right">Difference</th></tr></thead>
              <tbody>
                {stats.gaps.map(g => (
                  <tr key={g.p.id} className="border-t border-gray-100">
                    <td className="py-1.5"><Link to={`/president/${g.p.id}`} className="text-presidential-blue hover:underline">{g.p.fullName}</Link></td>
                    <td className="py-1.5 text-right font-mono">{g.a}</td><td className="py-1.5 text-right font-mono">{g.c}</td>
                    <td className="py-1.5 text-right font-mono">{g.gap > 0 ? `+${g.gap}` : `−${-g.gap}`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>

        {/* Row 3: Party Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <SectionCard title="Average rating by party" subtitle="Small groups: a party with one or two presidents says little">
            <div className="space-y-2">
              {stats.partyStats.map(p => (
                <HBar
                  key={p.party}
                  label={p.party}
                  sub={`${p.count} president${p.count > 1 ? 's' : ''}`}
                  value={p.avg}
                  maxValue={100}
                  color={PARTY_COLORS[p.party] || '#6b7280'}
                />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Years in power by party" subtitle="Total years each party held the presidency">
            <div className="space-y-2">
              {stats.partyYearEntries.map(([party, years]) => (
                <HBar
                  key={party}
                  label={party}
                  value={years}
                  maxValue={maxPartyYears}
                  color={PARTY_COLORS[party] || '#6b7280'}
                  suffix=" yrs"
                />
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Row 4: Era Analysis + Score Dimensions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <SectionCard title="Average rating by era" subtitle="Average 2024 expert rating of the presidents in each period">
            <div className="space-y-2">
              {stats.eraStats.map(e => (
                <HBar
                  key={e.era}
                  label={e.era}
                  sub={`${e.count} · top: ${e.best.fullName}`}
                  value={e.avg}
                  maxValue={100}
                  color="#1e3a5f"
                />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="First and last in each category" subtitle="C-SPAN 2021 rated ten qualities of leadership separately, for 44 presidents">
            <table className="w-full text-sm font-sans">
              <thead><tr className="text-left text-xs text-gray-600"><th className="font-semibold pb-2">Category</th><th className="font-semibold pb-2">Ranked 1st</th><th className="font-semibold pb-2">Ranked 44th</th></tr></thead>
              <tbody>
                {stats.categoryEnds.map(c => (
                  <tr key={c.key} className="border-t border-gray-100 align-top">
                    <td className="py-1.5 pr-2 text-gray-700">{c.label}</td>
                    <td className="py-1.5 pr-2"><Link to={`/president/${c.first.id}`} className="text-presidential-blue hover:underline">{c.first.fullName}</Link></td>
                    <td className="py-1.5"><Link to={`/president/${c.last.id}`} className="text-presidential-blue hover:underline">{c.last.fullName}</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>

        {/* Row 5: Home States + Term Length */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <SectionCard title="Where presidents were born" subtitle="Number of presidents by birth state, top ten">
            <div className="space-y-2">
              {stats.topStates.map(([state, count]) => (
                <HBar
                  key={state}
                  label={state}
                  value={count}
                  maxValue={maxStateCount}
                  color="#1e3a5f"
                />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Time in office and rating" subtitle="Average 2024 expert rating by total time served">
            <div className="space-y-2">
              <HBar label="More than 4 years" sub={`${stats.longer.length} presidents`} value={stats.longerAvg} maxValue={100} />
              <HBar label="About 2 to 4 years" sub={`${stats.upTo4.length} presidents`} value={stats.upTo4Avg} maxValue={100} />
              <HBar label="Under 2 years" sub={`${stats.brief.length}, all died in office`} value={stats.briefAvg} maxValue={100} />
            </div>
            <p className="text-xs font-sans text-gray-600 leading-relaxed border-t border-gray-100 pt-4 mt-4">
              Presidents who served longer are rated higher on average. That does not show that time in office causes it: popular presidents are more likely to be re-elected, and longer terms leave more to judge.
            </p>
          </SectionCard>
        </div>

        {/* Row 6: Achievement Impact + VP Pipeline */}
        <div>
          <SectionCard title="Vice presidents who became president" subtitle={`${stats.vpToPres.length} of ${stats.uniquePresidents.length} people previously served as Vice President`}>
            <div className="mb-4">
              <div className="flex items-end gap-1 mb-2">
                <span className="font-serif text-3xl font-bold text-presidential-blue">
                  {((stats.vpToPres.length / stats.uniquePresidents.length) * 100).toFixed(0)}%
                </span>
                <span className="text-xs font-sans text-gray-600 mb-1">of presidents were former VPs</span>
              </div>
              <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-presidential-blue rounded-full"
                  style={{ width: `${(stats.vpToPres.length / stats.uniquePresidents.length) * 100}%` }}
                />
              </div>
            </div>
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {stats.vpToPres.map(p => {
                const scoreColor = p.score >= 80 ? 'text-emerald-700' : p.score >= 60 ? 'text-blue-600' : p.score >= 40 ? 'text-amber-700' : p.score != null ? 'text-red-600' : 'text-gray-600';
                return (
                  <Link
                    key={p.id}
                    to={`/president/${p.id}`}
                    className="flex items-center justify-between py-1.5 px-2 -mx-2 rounded hover:bg-presidential-parchment/50 transition-colors no-underline"
                  >
                    <span className="text-xs font-sans text-gray-700">{p.fullName}</span>
                    <span className={`text-xs font-mono font-bold ${scoreColor}`}>{p.score != null ? p.score.toFixed(1) : '—'}</span>
                  </Link>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Row 7: Score Distribution Histogram */}
        <SectionCard title="How the ratings spread" subtitle="Number of presidents in each ten-point band, 2024 expert survey">
          <div className="flex items-end gap-1 h-40">
            {(() => {
              const buckets = Array(10).fill(0);
              stats.scored.forEach(p => {
                const idx = Math.min(Math.floor(p.score / 10), 9);
                buckets[idx]++;
              });
              const maxBucket = Math.max(...buckets);
              return buckets.map((count, i) => {
                const hPct = maxBucket > 0 ? (count / maxBucket) * 100 : 0;
                const color = i >= 8 ? '#059669' : i >= 6 ? '#2563eb' : i >= 4 ? '#d97706' : '#dc2626';
                return (
                  <div key={i} className="flex-1 h-full flex flex-col justify-end items-center gap-1">
                    <span className="text-[10px] font-mono text-gray-600">{count > 0 ? count : ''}</span>
                    <div className="w-full rounded-t" style={{ height: `${Math.max(hPct * 0.8, 2)}%`, backgroundColor: color, minHeight: count > 0 ? 8 : 2, opacity: count > 0 ? 1 : 0.2 }} />
                    <span className="text-[9px] font-mono text-gray-600">{i * 10}–{i * 10 + 9}</span>
                  </div>
                );
              });
            })()}
          </div>
        </SectionCard>

      </div>

      {/* Footer */}
      <footer className="border-t border-presidential-blue/10 bg-white px-4 md:px-8 py-6 mt-8">
        <div className="max-w-7xl mx-auto text-center">
          <Link to="/" className="text-xs font-sans text-presidential-blue hover:text-presidential-crimson transition-colors">
            &larr; Return to The American Presidency Encyclopedia
          </Link>
          <Link to="/sources" className="ml-6 text-xs font-sans text-presidential-blue underline">Sources and method</Link>
        </div>
      </footer>
    </div>
  );
}
