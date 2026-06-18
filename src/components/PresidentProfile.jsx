import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import presidentsData from '../data/presidents.json';

const PARTY_COLORS = {
  'Independent': { accent: '#6b7280', bg: '#f9fafb', ring: 'ring-gray-300' },
  'Federalist': { accent: '#059669', bg: '#ecfdf5', ring: 'ring-emerald-300' },
  'Democratic-Republican': { accent: '#d97706', bg: '#fffbeb', ring: 'ring-amber-300' },
  'Whig': { accent: '#7c3aed', bg: '#f5f3ff', ring: 'ring-purple-300' },
  'Democrat': { accent: '#2563eb', bg: '#eff6ff', ring: 'ring-blue-300' },
  'Republican': { accent: '#dc2626', bg: '#fef2f2', ring: 'ring-red-300' },
  'National Union': { accent: '#0d9488', bg: '#f0fdfa', ring: 'ring-teal-300' },
};

const RATING_LABELS = {
  'Great': { color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
  'Near Great': { color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
  'Above Average': { color: 'text-sky-700', bg: 'bg-sky-50 border-sky-200' },
  'Average': { color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
  'Below Average': { color: 'text-orange-700', bg: 'bg-orange-50 border-orange-200' },
  'Poor': { color: 'text-red-700', bg: 'bg-red-50 border-red-200' },
  'Too Early': { color: 'text-gray-500', bg: 'bg-gray-50 border-gray-200' },
};

function ScoreRing({ score, size = 120, strokeWidth = 8 }) {
  if (score === null || score === undefined) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div
          className="rounded-full border-4 border-dashed border-gray-300 flex items-center justify-center"
          style={{ width: size, height: size }}
        >
          <span className="text-gray-400 font-serif text-sm">TBD</span>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-gray-400 font-sans">Too Early</span>
      </div>
    );
  }

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#059669' : score >= 60 ? '#2563eb' : score >= 40 ? '#d97706' : '#dc2626';

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke="#e5e7eb" strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke={color} strokeWidth={strokeWidth}
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-serif text-2xl font-bold" style={{ color }}>{score}</span>
        </div>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-gray-400 font-sans">Overall Score</span>
    </div>
  );
}

function MiniBar({ label, value, maxValue = 100 }) {
  if (value === null || value === undefined) return null;
  const pct = (value / maxValue) * 100;
  const color = value >= 75 ? 'bg-emerald-500' : value >= 50 ? 'bg-blue-500' : value >= 30 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-sans text-gray-500 w-28 shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all duration-700 ease-out`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-mono text-gray-600 w-8 text-right">{value}</span>
    </div>
  );
}

function ImpactBadge({ impact }) {
  const styles = {
    positive: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    negative: 'bg-red-50 text-red-700 border-red-200',
    mixed: 'bg-amber-50 text-amber-700 border-amber-200',
  };
  return (
    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${styles[impact] || styles.mixed}`}>
      {impact}
    </span>
  );
}

export default function PresidentProfile() {
  const { id } = useParams();
  const president = presidentsData.find(p => p.id === Number(id));

  useEffect(() => {
    document.title = president
      ? `${president.fullName} — The American Presidency`
      : 'President Not Found';
    return () => { document.title = 'The American Presidency'; };
  }, [president]);

  if (!president) {
    return (
      <div className="min-h-screen bg-presidential-parchment flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-presidential-blue mb-4">President Not Found</h1>
          <Link to="/" className="text-presidential-crimson hover:underline font-sans text-sm">
            Return to the Encyclopedia
          </Link>
        </div>
      </div>
    );
  }

  const partyStyle = PARTY_COLORS[president.party] || PARTY_COLORS['Independent'];
  const ratingStyle = RATING_LABELS[president.consensusRating] || RATING_LABELS['Average'];
  const currentIndex = presidentsData.findIndex(p => p.id === president.id);
  const prevPresident = currentIndex > 0 ? presidentsData[currentIndex - 1] : null;
  const nextPresident = currentIndex < presidentsData.length - 1 ? presidentsData[currentIndex + 1] : null;
  const achievements = president.keyAchievements || president.achievements || [];

  return (
    <div className="min-h-screen bg-presidential-parchment text-presidential-charcoal antialiased">
      {/* Navigation bar */}
      <nav className="bg-white border-b border-presidential-blue/10 px-4 md:px-8 py-3 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-presidential-blue hover:text-presidential-crimson transition-colors font-sans text-sm font-medium group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Encyclopedia
          </Link>
          <div className="flex items-center gap-2">
            {prevPresident && (
              <Link
                to={`/president/${prevPresident.id}`}
                className="text-xs font-sans text-gray-400 hover:text-presidential-blue transition-colors flex items-center gap-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                {prevPresident.fullName}
              </Link>
            )}
            {prevPresident && nextPresident && <span className="text-gray-300">|</span>}
            {nextPresident && (
              <Link
                to={`/president/${nextPresident.id}`}
                className="text-xs font-sans text-gray-400 hover:text-presidential-blue transition-colors flex items-center gap-1"
              >
                {nextPresident.fullName}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero section */}
      <header
        className="relative px-4 md:px-8 py-10 md:py-16 overflow-hidden"
        style={{ borderBottom: `4px solid ${partyStyle.accent}` }}
      >
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${partyStyle.accent} 0, ${partyStyle.accent} 1px, transparent 0, transparent 50%)`,
          backgroundSize: '20px 20px',
        }} />
        <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-start gap-8">
          {/* Portrait */}
          <div className="shrink-0">
            <div className={`w-40 h-52 md:w-52 md:h-68 rounded-lg overflow-hidden shadow-editorial-hover ring-4 ${partyStyle.ring} bg-white`}>
              {president.portraitUrl ? (
                <img
                  src={president.portraitUrl}
                  alt={`Portrait of ${president.fullName}`}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div
                className="w-full h-full items-center justify-center bg-gradient-to-br from-presidential-blue to-presidential-blue-light"
                style={{ display: president.portraitUrl ? 'none' : 'flex' }}
              >
                <span className="text-white font-serif text-4xl font-bold">
                  {president.fullName.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            </div>
          </div>

          {/* Header info */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="font-mono text-xs text-gray-400">No. {president.number}</span>
              <span
                className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded"
                style={{ backgroundColor: partyStyle.bg, color: partyStyle.accent }}
              >
                {president.party}
              </span>
              <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded border ${ratingStyle.bg}`}>
                {president.consensusRating}
              </span>
            </div>

            <h1 className="font-serif text-3xl md:text-5xl font-bold text-presidential-blue leading-tight">
              {president.fullName}
            </h1>
            <p className="text-sm font-sans italic text-gray-400 mt-1">&ldquo;{president.nickname}&rdquo;</p>

            <div className="flex flex-wrap gap-4 mt-4 text-xs font-sans">
              <div className="bg-white/80 border border-presidential-blue/10 px-3 py-2 rounded shadow-sm">
                <span className="text-gray-400 block text-[10px] uppercase tracking-wider">Term</span>
                <span className="font-semibold text-presidential-blue">{president.term.start} – {president.term.end}</span>
              </div>
              {president.born && (
                <div className="bg-white/80 border border-presidential-blue/10 px-3 py-2 rounded shadow-sm">
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider">Born</span>
                  <span className="font-semibold text-presidential-blue">{president.born}</span>
                </div>
              )}
              {president.died && (
                <div className="bg-white/80 border border-presidential-blue/10 px-3 py-2 rounded shadow-sm">
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider">Died</span>
                  <span className="font-semibold text-presidential-blue">{president.died}</span>
                </div>
              )}
              {president.birthState && (
                <div className="bg-white/80 border border-presidential-blue/10 px-3 py-2 rounded shadow-sm">
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider">Home State</span>
                  <span className="font-semibold text-presidential-blue">{president.birthState}</span>
                </div>
              )}
            </div>

            {president.previousRole && (
              <p className="text-xs font-sans text-gray-500 mt-3">
                <span className="font-semibold text-gray-600">Before Presidency:</span> {president.previousRole}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Body content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quote */}
            {president.notableQuote && (
              <blockquote className="border-l-4 border-presidential-crimson bg-white p-6 rounded-r-lg shadow-editorial italic font-serif text-gray-700 leading-relaxed">
                &ldquo;{president.notableQuote}&rdquo;
                <cite className="block mt-2 text-xs font-sans not-italic text-gray-400">
                  &mdash; {president.fullName}
                </cite>
              </blockquote>
            )}

            {/* Legacy Summary */}
            <section className="bg-white border border-presidential-blue/10 rounded-lg p-6 shadow-editorial">
              <h2 className="font-serif text-lg font-bold text-presidential-blue border-b border-gray-100 pb-3 mb-4">
                Legacy Summary
              </h2>
              <p className="font-sans text-sm text-gray-700 leading-relaxed">{president.legacySummary}</p>
            </section>

            {/* Evaluation */}
            {president.evaluation && (
              <section className="bg-white border border-presidential-blue/10 rounded-lg p-6 shadow-editorial">
                <h2 className="font-serif text-lg font-bold text-presidential-blue border-b border-gray-100 pb-3 mb-4">
                  Historical Evaluation
                </h2>
                <p className="font-sans text-sm text-gray-700 leading-relaxed">{president.evaluation}</p>
              </section>
            )}

            {/* Key Achievements */}
            <section className="bg-white border border-presidential-blue/10 rounded-lg p-6 shadow-editorial">
              <h2 className="font-serif text-lg font-bold text-presidential-blue border-b border-gray-100 pb-3 mb-4">
                Key Achievements &amp; Events
              </h2>
              <div className="space-y-4">
                {achievements.map((ach, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-presidential-parchment flex items-center justify-center">
                      <span className="text-xs font-bold font-mono text-presidential-blue">{i + 1}</span>
                    </div>
                    <div className="flex-1 pb-4 border-b border-gray-50 last:border-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-sans text-sm font-semibold text-presidential-charcoal">{ach.title}</h3>
                        {ach.year && <span className="text-[10px] font-mono text-gray-400">{ach.year}</span>}
                        {ach.impact && <ImpactBadge impact={ach.impact} />}
                      </div>
                      {ach.description && (
                        <p className="text-xs font-sans text-gray-600 leading-relaxed">{ach.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Controversies */}
            {president.controversies && president.controversies.length > 0 && (
              <section className="bg-white border border-presidential-blue/10 rounded-lg p-6 shadow-editorial">
                <h2 className="font-serif text-lg font-bold text-presidential-blue border-b border-gray-100 pb-3 mb-4">
                  Controversies
                </h2>
                <ul className="space-y-2">
                  {president.controversies.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm font-sans text-gray-700">
                      <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-presidential-crimson" />
                      {c}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Score ring */}
            <div className="bg-white border border-presidential-blue/10 rounded-lg p-6 shadow-editorial flex flex-col items-center">
              <h2 className="font-serif text-sm font-bold text-presidential-blue mb-4 self-start">Performance Score</h2>
              <ScoreRing score={president.score} />
              {president.scoreBreakdown && (
                <div className="w-full mt-6 space-y-3">
                  <MiniBar label="Leadership" value={president.scoreBreakdown.leadership} />
                  <MiniBar label="Domestic Policy" value={president.scoreBreakdown.domesticPolicy} />
                  <MiniBar label="Foreign Policy" value={president.scoreBreakdown.foreignPolicy} />
                  <MiniBar label="Character" value={president.scoreBreakdown.character} />
                  <MiniBar label="Legacy" value={president.scoreBreakdown.legacy} />
                </div>
              )}
            </div>

            {/* Vice Presidents */}
            {president.vicePresidents && president.vicePresidents.length > 0 && (
              <div className="bg-white border border-presidential-blue/10 rounded-lg p-6 shadow-editorial">
                <h2 className="font-serif text-sm font-bold text-presidential-blue mb-3">Vice President{president.vicePresidents.length > 1 ? 's' : ''}</h2>
                <ul className="space-y-2">
                  {president.vicePresidents.map((vp, i) => (
                    <li key={i} className="text-sm font-sans text-gray-700 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-presidential-parchment flex items-center justify-center text-[10px] font-bold text-presidential-blue">
                        {i + 1}
                      </span>
                      {vp}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quick Facts */}
            <div className="bg-white border border-presidential-blue/10 rounded-lg p-6 shadow-editorial">
              <h2 className="font-serif text-sm font-bold text-presidential-blue mb-3">Quick Facts</h2>
              <dl className="space-y-3 text-xs font-sans">
                <div>
                  <dt className="text-gray-400 uppercase tracking-wider text-[10px]">Party</dt>
                  <dd className="text-gray-700 font-medium mt-0.5">{president.party}</dd>
                </div>
                <div>
                  <dt className="text-gray-400 uppercase tracking-wider text-[10px]">Era</dt>
                  <dd className="text-gray-700 font-medium mt-0.5">{president.era}</dd>
                </div>
                <div>
                  <dt className="text-gray-400 uppercase tracking-wider text-[10px]">Term</dt>
                  <dd className="text-gray-700 font-medium mt-0.5">{president.term.start} – {president.term.end}</dd>
                </div>
                {president.previousRole && (
                  <div>
                    <dt className="text-gray-400 uppercase tracking-wider text-[10px]">Prior Role</dt>
                    <dd className="text-gray-700 font-medium mt-0.5">{president.previousRole}</dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Fun Facts */}
            {president.funFacts && president.funFacts.length > 0 && (
              <div className="bg-white border border-presidential-blue/10 rounded-lg p-6 shadow-editorial">
                <h2 className="font-serif text-sm font-bold text-presidential-blue mb-3">Did You Know?</h2>
                <ul className="space-y-3">
                  {president.funFacts.map((fact, i) => (
                    <li key={i} className="text-xs font-sans text-gray-600 leading-relaxed pl-4 border-l-2 border-presidential-parchment">
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Timeline navigation */}
        <div className="mt-12 border-t border-presidential-blue/10 pt-8">
          <div className="flex justify-between items-center">
            {prevPresident ? (
              <Link
                to={`/president/${prevPresident.id}`}
                className="group flex items-center gap-3 bg-white border border-presidential-blue/10 rounded-lg px-5 py-4 shadow-editorial hover:shadow-editorial-hover transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-hover:text-presidential-blue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Previous</span>
                  <span className="text-sm font-serif font-semibold text-presidential-blue group-hover:text-presidential-crimson transition-colors">
                    {prevPresident.fullName}
                  </span>
                </div>
              </Link>
            ) : <div />}
            {nextPresident ? (
              <Link
                to={`/president/${nextPresident.id}`}
                className="group flex items-center gap-3 bg-white border border-presidential-blue/10 rounded-lg px-5 py-4 shadow-editorial hover:shadow-editorial-hover transition-all text-right"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Next</span>
                  <span className="text-sm font-serif font-semibold text-presidential-blue group-hover:text-presidential-crimson transition-colors">
                    {nextPresident.fullName}
                  </span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-hover:text-presidential-blue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-presidential-blue/10 bg-white px-4 md:px-8 py-6 mt-8">
        <div className="max-w-6xl mx-auto text-center">
          <Link to="/" className="text-xs font-sans text-presidential-blue hover:text-presidential-crimson transition-colors">
            &larr; Return to The American Presidency Encyclopedia
          </Link>
        </div>
      </footer>
    </div>
  );
}
