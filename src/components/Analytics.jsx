import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import presidentsData from '../data/presidents.json';

const PARTY_COLORS = {
  'Republican': '#dc2626',
  'Democrat': '#2563eb',
  'Democratic-Republican': '#d97706',
  'Whig': '#7c3aed',
  'Federalist': '#059669',
  'Independent': '#6b7280',
  'National Union': '#0d9488',
};

const RATING_ORDER = ['Great', 'Near Great', 'Above Average', 'Average', 'Below Average', 'Poor', 'Too Early'];
const RATING_COLORS = {
  'Great': '#059669',
  'Near Great': '#2563eb',
  'Above Average': '#0ea5e9',
  'Average': '#d97706',
  'Below Average': '#ea580c',
  'Poor': '#dc2626',
  'Too Early': '#9ca3af',
};

function SectionCard({ title, subtitle, children, className = '' }) {
  return (
    <section className={`bg-white border border-presidential-blue/10 rounded-lg shadow-editorial overflow-hidden ${className}`}>
      <div className="px-6 pt-6 pb-4 border-b border-gray-100">
        <h2 className="font-serif text-lg font-bold text-presidential-blue">{title}</h2>
        {subtitle && <p className="text-xs font-sans text-gray-400 mt-1">{subtitle}</p>}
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
        {sub && <span className="block text-[10px] text-gray-400 font-normal">{sub}</span>}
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
      <div className={`text-[10px] uppercase tracking-widest font-sans mt-1 ${accent ? 'text-blue-200' : 'text-gray-400'}`}>{label}</div>
      {sub && <div className={`text-[10px] font-sans mt-1 ${accent ? 'text-blue-200' : 'text-gray-500'}`}>{sub}</div>}
    </div>
  );
}

function MiniRankRow({ rank, president, score, highlight }) {
  const scoreColor = score >= 80 ? 'text-emerald-600' : score >= 60 ? 'text-blue-600' : score >= 40 ? 'text-amber-600' : 'text-red-600';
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
        <span className="text-[10px] font-sans text-gray-400">{president.term.start}–{president.term.end}</span>
      </div>
      <span className={`text-sm font-mono font-bold ${scoreColor} shrink-0`}>{score}</span>
    </Link>
  );
}

function DonutChart({ segments, size = 160, strokeWidth = 24 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  let offset = 0;

  return (
    <svg width={size} height={size} className="-rotate-90">
      {segments.map((seg, i) => {
        const segLen = (seg.value / total) * circumference;
        const dash = `${segLen} ${circumference - segLen}`;
        const el = (
          <circle
            key={i}
            cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke={seg.color} strokeWidth={strokeWidth}
            strokeDasharray={dash} strokeDashoffset={-offset}
          />
        );
        offset += segLen;
        return el;
      })}
    </svg>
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
            <title>{pt.label}: {pt.y}/100 ({pt.x})</title>
          </g>
        );
      })}
      <text x={width / 2} y={height - 2} textAnchor="middle" className="fill-gray-400" style={{ fontSize: 10 }}>Inauguration Year</text>
      <text x={12} y={pad.top + h / 2} textAnchor="middle" transform={`rotate(-90, 12, ${pad.top + h / 2})`} className="fill-gray-400" style={{ fontSize: 10 }}>Score</text>
    </svg>
  );
}

export default function Analytics() {
  const stats = useMemo(() => {
    const scored = presidentsData.filter(p => p.score != null);
    const uniquePresidents = [];
    const seen = new Set();
    for (const p of scored) {
      if (!seen.has(p.fullName)) { seen.add(p.fullName); uniquePresidents.push(p); }
    }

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

    const ratingDist = {};
    presidentsData.forEach(p => {
      ratingDist[p.consensusRating] = (ratingDist[p.consensusRating] || 0) + 1;
    });

    const breakdownAvgs = { leadership: 0, domesticPolicy: 0, foreignPolicy: 0, character: 0, legacy: 0 };
    const breakdownScored = scored.filter(p => p.scoreBreakdown && p.scoreBreakdown.leadership != null);
    breakdownScored.forEach(p => {
      Object.keys(breakdownAvgs).forEach(k => { breakdownAvgs[k] += p.scoreBreakdown[k]; });
    });
    Object.keys(breakdownAvgs).forEach(k => { breakdownAvgs[k] /= breakdownScored.length; });

    const bestByDimension = {};
    ['leadership', 'domesticPolicy', 'foreignPolicy', 'character', 'legacy'].forEach(dim => {
      const best = breakdownScored.reduce((b, p) => p.scoreBreakdown[dim] > b.scoreBreakdown[dim] ? p : b);
      bestByDimension[dim] = { president: best, score: best.scoreBreakdown[dim] };
    });

    const stateCount = {};
    presidentsData.forEach(p => {
      if (p.birthState) {
        const state = p.birthState.replace(' (Colony)', '');
        stateCount[state] = (stateCount[state] || 0) + 1;
      }
    });
    const topStates = Object.entries(stateCount).sort((a, b) => b[1] - a[1]).slice(0, 10);

    const allAchievements = presidentsData.flatMap(p => p.keyAchievements || []);
    const impactCounts = { positive: 0, negative: 0, mixed: 0 };
    allAchievements.forEach(a => { if (a.impact) impactCounts[a.impact]++; });

    const termLengths = scored.map(p => {
      const start = parseInt(p.term.start);
      const end = p.term.end === 'Incumbent' ? 2026 : parseInt(p.term.end);
      return { ...p, years: end - start };
    });
    const multiTerm = termLengths.filter(p => p.years > 4);
    const singleTerm = termLengths.filter(p => p.years <= 4 && p.years > 1);
    const shortTerm = termLengths.filter(p => p.years <= 1);

    const multiTermAvg = multiTerm.length > 0 ? multiTerm.reduce((s, p) => s + p.score, 0) / multiTerm.length : 0;
    const singleTermAvg = singleTerm.length > 0 ? singleTerm.reduce((s, p) => s + p.score, 0) / singleTerm.length : 0;

    const vpToPres = presidentsData.filter(p => p.previousRole && p.previousRole.toLowerCase().includes('vice president'));

    const scatterPoints = scored.map(p => ({
      x: parseInt(p.term.start),
      y: p.score,
      color: PARTY_COLORS[p.party] || '#6b7280',
      label: p.fullName,
    }));

    const decadeScores = {};
    scored.forEach(p => {
      const decade = Math.floor(parseInt(p.term.start) / 20) * 20;
      if (!decadeScores[decade]) decadeScores[decade] = [];
      decadeScores[decade].push(p.score);
    });

    const controversyCounts = scored.map(p => ({
      name: p.fullName,
      count: (p.controversies || []).length,
      score: p.score,
      id: p.id,
    })).sort((a, b) => b.count - a.count);

    const partyTermYears = {};
    presidentsData.forEach(p => {
      const start = parseInt(p.term.start);
      const end = p.term.end === 'Incumbent' ? 2026 : parseInt(p.term.end);
      partyTermYears[p.party] = (partyTermYears[p.party] || 0) + (end - start);
    });
    const partyYearEntries = Object.entries(partyTermYears).sort((a, b) => b[1] - a[1]);

    return {
      scored, uniquePresidents, avgScore, top10, bottom10, median,
      partyStats, eraStats, ratingDist, breakdownAvgs, bestByDimension,
      topStates, impactCounts, allAchievements,
      multiTermAvg, singleTermAvg, multiTerm, singleTerm, shortTerm,
      vpToPres, scatterPoints, controversyCounts, partyYearEntries,
    };
  }, []);

  const maxPartyAvg = Math.max(...stats.partyStats.map(p => p.avg));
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
          <span className="text-xs font-mono text-gray-400">{stats.scored.length} administrations analyzed</span>
        </div>
      </nav>

      {/* Header */}
      <header className="bg-white border-b border-presidential-blue/10 px-4 md:px-8 py-10 md:py-14">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-presidential-crimson">Volume II</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-presidential-blue mt-1">Analytics &amp; Statistics</h1>
          <p className="text-sm font-sans text-gray-500 mt-2 italic">Data-Driven Insights into {stats.scored.length} Administrations of American Leadership</p>
        </div>
      </header>

      {/* Key metrics row */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          <StatBox label="Avg Score" value={stats.avgScore.toFixed(1)} accent />
          <StatBox label="Median Score" value={stats.median} />
          <StatBox label="Highest" value={stats.top10[0].score} sub={stats.top10[0].fullName} />
          <StatBox label="Lowest" value={stats.bottom10[0].score} sub={stats.bottom10[0].fullName} />
          <StatBox label="Unique Presidents" value={stats.uniquePresidents.length} />
          <StatBox label="Total Achievements" value={stats.allAchievements.length} />
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">

        {/* Row 1: Score Timeline + Rankings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <SectionCard title="Presidential Scores Over Time" subtitle="Each dot represents an administration, colored by party. Trend line shows moving average." className="lg:col-span-2">
            <ScatterPlot points={stats.scatterPoints} />
            <div className="flex flex-wrap gap-4 mt-4 justify-center">
              {Object.entries(PARTY_COLORS).map(([party, color]) => (
                <div key={party} className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-[10px] font-sans text-gray-500">{party}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Top 10 Presidents" subtitle="Ranked by overall performance score">
            <div className="space-y-0.5">
              {stats.top10.map((p, i) => (
                <MiniRankRow key={p.id} rank={i + 1} president={p} score={p.score} highlight={i < 3} />
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Row 2: Bottom 10 + Rating Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SectionCard title="Bottom 10 Presidents" subtitle="Lowest-scored administrations">
            <div className="space-y-0.5">
              {stats.bottom10.map((p, i) => (
                <MiniRankRow key={p.id} rank={stats.scored.length - i} president={p} score={p.score} highlight={i < 3} />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Rating Distribution" subtitle="Historian consensus classification of all 47 administrations">
            <div className="flex items-center gap-6">
              <DonutChart
                segments={RATING_ORDER.filter(r => stats.ratingDist[r]).map(r => ({
                  value: stats.ratingDist[r],
                  color: RATING_COLORS[r],
                }))}
              />
              <div className="flex-1 space-y-2">
                {RATING_ORDER.filter(r => stats.ratingDist[r]).map(r => (
                  <div key={r} className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: RATING_COLORS[r] }} />
                    <span className="text-xs font-sans text-gray-600 flex-1">{r}</span>
                    <span className="text-xs font-mono font-semibold text-gray-700">{stats.ratingDist[r]}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Row 3: Party Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SectionCard title="Average Score by Party" subtitle="Which political party produced the best presidents?">
            <div className="space-y-2">
              {stats.partyStats.map(p => (
                <HBar
                  key={p.party}
                  label={p.party}
                  sub={`${p.count} admin${p.count > 1 ? 's' : ''}`}
                  value={p.avg}
                  maxValue={100}
                  color={PARTY_COLORS[p.party] || '#6b7280'}
                />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Years in Power by Party" subtitle="Total years each party held the presidency">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SectionCard title="Average Score by Era" subtitle="How did presidential quality vary across historical periods?">
            <div className="space-y-2">
              {stats.eraStats.map(e => (
                <HBar
                  key={e.era}
                  label={e.era}
                  sub={`${e.count} admin${e.count > 1 ? 's' : ''} · Best: ${e.best.fullName}`}
                  value={e.avg}
                  maxValue={100}
                  color="#1e3a5f"
                />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Average Score Dimensions" subtitle="Cross-presidential averages across five evaluation categories">
            <div className="space-y-4">
              {[
                { key: 'leadership', label: 'Leadership' },
                { key: 'domesticPolicy', label: 'Domestic Policy' },
                { key: 'foreignPolicy', label: 'Foreign Policy' },
                { key: 'character', label: 'Character & Integrity' },
                { key: 'legacy', label: 'Historical Legacy' },
              ].map(dim => (
                <div key={dim.key}>
                  <HBar
                    label={dim.label}
                    value={stats.breakdownAvgs[dim.key]}
                    maxValue={100}
                    color={stats.breakdownAvgs[dim.key] >= 55 ? '#2563eb' : stats.breakdownAvgs[dim.key] >= 40 ? '#d97706' : '#dc2626'}
                  />
                  <div className="text-[10px] font-sans text-gray-400 ml-[9.5rem] mt-0.5">
                    Best: {stats.bestByDimension[dim.key].president.fullName} ({stats.bestByDimension[dim.key].score})
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Row 5: Home States + Term Length */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SectionCard title="Top Birth States" subtitle="Which states have produced the most presidents?">
            <div className="space-y-2">
              {stats.topStates.map(([state, count]) => (
                <HBar
                  key={state}
                  label={state}
                  value={count}
                  maxValue={maxStateCount}
                  color="#1e3a5f"
                  suffix={count === 1 ? ' president' : ' presidents'}
                />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Term Length vs Performance" subtitle="Do longer-serving presidents perform better?">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                <div className="font-serif text-xl font-bold text-emerald-700">{stats.multiTermAvg.toFixed(1)}</div>
                <div className="text-[10px] uppercase tracking-wider text-emerald-600 font-sans mt-1">Multi-Term Avg</div>
                <div className="text-[10px] text-emerald-500 font-sans">{stats.multiTerm.length} presidents</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-blue-50 border border-blue-200">
                <div className="font-serif text-xl font-bold text-blue-700">{stats.singleTermAvg.toFixed(1)}</div>
                <div className="text-[10px] uppercase tracking-wider text-blue-600 font-sans mt-1">Single-Term Avg</div>
                <div className="text-[10px] text-blue-500 font-sans">{stats.singleTerm.length} presidents</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-gray-50 border border-gray-200">
                <div className="font-serif text-xl font-bold text-gray-700">{stats.shortTerm.length}</div>
                <div className="text-[10px] uppercase tracking-wider text-gray-500 font-sans mt-1">Died in Office</div>
                <div className="text-[10px] text-gray-400 font-sans">&le; 1 year served</div>
              </div>
            </div>
            <div className="text-xs font-sans text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
              Presidents who served multiple terms averaged <strong className="text-presidential-blue">{(stats.multiTermAvg - stats.singleTermAvg).toFixed(1)} points higher</strong> than single-term presidents.
              This suggests that electoral validation correlates with historical performance, though causation is complex — better presidents are more likely to win re-election.
            </div>
          </SectionCard>
        </div>

        {/* Row 6: Achievement Impact + VP Pipeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SectionCard title="Achievement Impact Analysis" subtitle={`Breakdown of ${stats.allAchievements.length} key achievements across all presidents`}>
            <div className="flex items-center gap-8">
              <DonutChart
                size={140}
                segments={[
                  { value: stats.impactCounts.positive, color: '#059669' },
                  { value: stats.impactCounts.mixed, color: '#d97706' },
                  { value: stats.impactCounts.negative, color: '#dc2626' },
                ]}
              />
              <div className="flex-1 space-y-4">
                {[
                  { label: 'Positive Impact', count: stats.impactCounts.positive, color: '#059669', pct: ((stats.impactCounts.positive / stats.allAchievements.length) * 100).toFixed(0) },
                  { label: 'Mixed Impact', count: stats.impactCounts.mixed, color: '#d97706', pct: ((stats.impactCounts.mixed / stats.allAchievements.length) * 100).toFixed(0) },
                  { label: 'Negative Impact', count: stats.impactCounts.negative, color: '#dc2626', pct: ((stats.impactCounts.negative / stats.allAchievements.length) * 100).toFixed(0) },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-sm shrink-0" style={{ backgroundColor: item.color }} />
                    <div className="flex-1">
                      <div className="text-sm font-sans font-medium text-gray-700">{item.label}</div>
                      <div className="text-[10px] text-gray-400 font-sans">{item.count} events ({item.pct}%)</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>

          <SectionCard title="VP-to-President Pipeline" subtitle={`${stats.vpToPres.length} of ${stats.uniquePresidents.length} unique presidents previously served as Vice President`}>
            <div className="mb-4">
              <div className="flex items-end gap-1 mb-2">
                <span className="font-serif text-3xl font-bold text-presidential-blue">
                  {((stats.vpToPres.length / stats.uniquePresidents.length) * 100).toFixed(0)}%
                </span>
                <span className="text-xs font-sans text-gray-400 mb-1">of presidents were former VPs</span>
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
                const scoreColor = p.score >= 80 ? 'text-emerald-600' : p.score >= 60 ? 'text-blue-600' : p.score >= 40 ? 'text-amber-600' : p.score != null ? 'text-red-600' : 'text-gray-400';
                return (
                  <Link
                    key={p.id}
                    to={`/president/${p.id}`}
                    className="flex items-center justify-between py-1.5 px-2 -mx-2 rounded hover:bg-presidential-parchment/50 transition-colors no-underline"
                  >
                    <span className="text-xs font-sans text-gray-700">{p.fullName}</span>
                    <span className={`text-xs font-mono font-bold ${scoreColor}`}>{p.score ?? 'N/A'}</span>
                  </Link>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Row 7: Score Distribution Histogram */}
        <SectionCard title="Score Distribution" subtitle="How presidential scores are distributed across the 0-100 range">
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
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[10px] font-mono text-gray-500">{count > 0 ? count : ''}</span>
                    <div className="w-full rounded-t" style={{ height: `${Math.max(hPct, 2)}%`, backgroundColor: color, minHeight: count > 0 ? 8 : 2, opacity: count > 0 ? 1 : 0.2 }} />
                    <span className="text-[9px] font-mono text-gray-400">{i * 10}–{i * 10 + 9}</span>
                  </div>
                );
              });
            })()}
          </div>
        </SectionCard>

        {/* Row 8: Fun Comparative Stats */}
        <SectionCard title="Presidential Records &amp; Superlatives" subtitle="Notable extremes and records across all administrations">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(() => {
              const scored = stats.scored;
              const longestTerm = presidentsData
                .map(p => ({ ...p, years: (p.term.end === 'Incumbent' ? 2026 : parseInt(p.term.end)) - parseInt(p.term.start) }))
                .sort((a, b) => b.years - a.years)[0];
              const shortestTerm = presidentsData
                .map(p => ({ ...p, years: (p.term.end === 'Incumbent' ? 2026 : parseInt(p.term.end)) - parseInt(p.term.start) }))
                .sort((a, b) => a.years - b.years)[0];
              const mostAchievements = presidentsData
                .map(p => ({ ...p, achCount: (p.keyAchievements || []).length }))
                .sort((a, b) => b.achCount - a.achCount)[0];
              const mostControversies = presidentsData
                .map(p => ({ ...p, contCount: (p.controversies || []).length }))
                .sort((a, b) => b.contCount - a.contCount)[0];
              const bestLeader = stats.bestByDimension.leadership;
              const bestCharacter = stats.bestByDimension.character;
              const bestFP = stats.bestByDimension.foreignPolicy;
              const bestDP = stats.bestByDimension.domesticPolicy;
              const bestLegacy = stats.bestByDimension.legacy;

              const highest = stats.top10[0];
              const lowest = stats.bottom10[0];
              const records = [
                { title: 'Highest Overall Score', value: `${highest?.score ?? '—'}`, name: highest?.fullName, id: highest?.id },
                { title: 'Lowest Overall Score', value: `${lowest?.score ?? '—'}`, name: lowest?.fullName, id: lowest?.id },
                { title: 'Best Leadership', value: `${bestLeader.score}`, name: bestLeader.president.fullName, id: bestLeader.president.id },
                { title: 'Best Character', value: `${bestCharacter.score}`, name: bestCharacter.president.fullName, id: bestCharacter.president.id },
                { title: 'Best Foreign Policy', value: `${bestFP.score}`, name: bestFP.president.fullName, id: bestFP.president.id },
                { title: 'Best Domestic Policy', value: `${bestDP.score}`, name: bestDP.president.fullName, id: bestDP.president.id },
                { title: 'Strongest Legacy', value: `${bestLegacy.score}`, name: bestLegacy.president.fullName, id: bestLegacy.president.id },
                { title: 'Longest Term', value: `${longestTerm.years} yrs`, name: longestTerm.fullName, id: longestTerm.id },
                { title: 'Shortest Term', value: `${shortestTerm.years} yr`, name: shortestTerm.fullName, id: shortestTerm.id },
                { title: 'Most Achievements', value: `${mostAchievements.achCount}`, name: mostAchievements.fullName, id: mostAchievements.id },
                { title: 'Most Controversies', value: `${mostControversies.contCount}`, name: mostControversies.fullName, id: mostControversies.id },
                { title: 'VP to President', value: `${stats.vpToPres.length}`, name: 'out of ' + stats.uniquePresidents.length },
              ];
              return records.map((rec, i) => (
                <Link
                  key={i}
                  to={rec.id ? `/president/${rec.id}` : '#'}
                  className="bg-presidential-parchment/50 border border-presidential-blue/5 rounded-lg p-4 hover:shadow-editorial transition-all no-underline group"
                >
                  <div className="text-[10px] uppercase tracking-widest text-gray-400 font-sans">{rec.title}</div>
                  <div className="font-serif text-xl font-bold text-presidential-blue mt-1 group-hover:text-presidential-crimson transition-colors">{rec.value}</div>
                  <div className="text-xs font-sans text-gray-500 mt-0.5">{rec.name}</div>
                </Link>
              ));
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
        </div>
      </footer>
    </div>
  );
}
