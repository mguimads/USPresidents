import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import presidentsData from '../data/presidents.json';

const PARTY_THEMES = {
  'Independent': { text: 'text-gray-600', border: 'border-gray-400', bg: 'bg-gray-50', badge: 'bg-gray-100 text-gray-800' },
  'Federalist': { text: 'text-emerald-700', border: 'border-emerald-500', bg: 'bg-emerald-50', badge: 'bg-emerald-100 text-emerald-800' },
  'Democratic-Republican': { text: 'text-amber-700', border: 'border-amber-500', bg: 'bg-amber-50', badge: 'bg-amber-100 text-amber-800' },
  'Whig': { text: 'text-purple-700', border: 'border-purple-500', bg: 'bg-purple-50', badge: 'bg-purple-100 text-purple-800' },
  'Democrat': { text: 'text-blue-700', border: 'border-blue-500', bg: 'bg-blue-50', badge: 'bg-blue-100 text-blue-800' },
  'Republican': { text: 'text-red-700', border: 'border-red-500', bg: 'bg-red-50', badge: 'bg-red-100 text-red-800' },
  'National Union': { text: 'text-teal-700', border: 'border-teal-500', bg: 'bg-teal-50', badge: 'bg-teal-100 text-teal-800' }
};

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParty, setSelectedParty] = useState('All');
  const [selectedEra, setSelectedEra] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filterOptions = useMemo(() => {
    const parties = ['All', ...new Set(presidentsData.map(p => p.party))];
    const eras = ['All', ...new Set(presidentsData.map(p => p.era))];
    const ratings = ['All', ...new Set(presidentsData.map(p => p.consensusRating))];
    return { parties, eras, ratings };
  }, []);

  const filteredPresidents = useMemo(() => {
    return presidentsData.filter((president) => {
      const matchesSearch =
        president.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        president.nickname.toLowerCase().includes(searchQuery.toLowerCase()) ||
        president.legacySummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (president.keyAchievements || president.achievements || []).some(ach => ach.title.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesParty = selectedParty === 'All' || president.party === selectedParty;
      const matchesEra = selectedEra === 'All' || president.era === selectedEra;
      const matchesRating = selectedRating === 'All' || president.consensusRating === selectedRating;

      return matchesSearch && matchesParty && matchesEra && matchesRating;
    });
  }, [searchQuery, selectedParty, selectedEra, selectedRating]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedParty('All');
    setSelectedEra('All');
    setSelectedRating('All');
  };

  return (
    <div className="min-h-screen bg-presidential-parchment text-presidential-charcoal antialiased flex flex-col">
      <header className="border-b border-presidential-blue/10 bg-white px-6 py-8 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-presidential-crimson">Volume I</span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-presidential-blue mt-1">
              The American Presidency
            </h1>
            <p className="text-sm font-sans text-gray-500 mt-2 italic">An Interactive Encyclopedic Reference</p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/analytics"
              className="inline-flex items-center gap-2 px-4 py-2 bg-presidential-crimson text-white text-xs font-sans font-semibold uppercase tracking-wider rounded hover:bg-presidential-crimson/90 transition-colors no-underline shadow-editorial"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Analytics
            </Link>
            <span className="text-xs font-mono text-gray-400 hidden md:block">
              {presidentsData.length} records
            </span>
          </div>
        </div>
      </header>

      {/* Stats bar */}
      <div className="bg-white/60 border-b border-presidential-blue/5 px-6 py-3 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-6 justify-center text-center">
          {[
            { label: 'Presidents', value: new Set(presidentsData.map(p => p.fullName)).size },
            { label: 'Parties', value: new Set(presidentsData.map(p => p.party)).size },
            { label: 'Years Covered', value: `${presidentsData[0].term.start}–Present` },
            { label: 'Historical Eras', value: new Set(presidentsData.map(p => p.era)).size },
          ].map(stat => (
            <div key={stat.label} className="px-3">
              <div className="font-serif font-bold text-presidential-blue text-lg">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-400 font-sans">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto p-4 md:p-8 gap-8">
        <button
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
          className="md:hidden w-full py-3 bg-presidential-blue text-white font-sans text-sm font-medium rounded shadow"
        >
          {isMobileFilterOpen ? 'Close Engine Filters' : 'Open Engine Filters'}
        </button>

        <aside className={`${isMobileFilterOpen ? 'block' : 'hidden'} md:block w-full md:w-64 shrink-0 space-y-6 transition-all duration-300`}>
          <div className="bg-white p-6 border border-presidential-blue/10 rounded-lg shadow-editorial sticky top-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <h2 className="font-serif font-bold text-lg text-presidential-blue">Filter Engine</h2>
              <button
                onClick={resetFilters}
                className="text-xs font-sans text-presidential-crimson hover:underline"
              >
                Clear All
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Political Party</label>
              <div className="flex flex-wrap gap-1.5">
                {filterOptions.parties.map(party => (
                  <button
                    key={party}
                    onClick={() => setSelectedParty(party)}
                    className={`px-2.5 py-1 text-xs font-sans border transition-all ${
                      selectedParty === party
                        ? 'bg-presidential-blue text-white border-presidential-blue'
                        : 'bg-transparent border-gray-200 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    {party}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Historical Era</label>
              <div className="flex flex-col gap-1">
                {filterOptions.eras.map(era => (
                  <button
                    key={era}
                    onClick={() => setSelectedEra(era)}
                    className={`text-left px-2 py-1.5 text-xs font-sans transition-all rounded ${
                      selectedEra === era
                        ? 'bg-presidential-parchment font-semibold text-presidential-blue'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {era}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Historical Rating</label>
              <select
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
                className="w-full border border-gray-200 p-2 text-xs bg-white font-sans text-gray-700 rounded focus:outline-none focus:border-presidential-blue"
              >
                {filterOptions.ratings.map(rating => (
                  <option key={rating} value={rating}>{rating}</option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        <main className="flex-1 space-y-6">
          <div className="relative shadow-editorial">
            <input
              type="text"
              placeholder="Search by name, legacy keywords, or key historical achievements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border border-presidential-blue/10 bg-white px-5 py-4 pl-12 font-sans text-sm tracking-wide focus:outline-none focus:border-presidential-blue/40 placeholder-gray-400"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="text-xs font-sans text-gray-500 tracking-wide">
            Showing <span className="font-bold text-presidential-blue">{filteredPresidents.length}</span> administrations matching criteria
          </div>

          {filteredPresidents.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredPresidents.map((president) => {
                const theme = PARTY_THEMES[president.party] || PARTY_THEMES['Independent'];
                const scoreColor = president.score >= 80 ? 'text-emerald-600' : president.score >= 60 ? 'text-blue-600' : president.score >= 40 ? 'text-amber-600' : president.score != null ? 'text-red-600' : 'text-gray-400';
                return (
                  <Link
                    to={`/president/${president.id}`}
                    key={president.id}
                    className={`bg-white border-t-4 ${theme.border} border-x border-b border-presidential-blue/5 rounded-b shadow-editorial hover:shadow-editorial-hover transition-all duration-300 flex flex-col justify-between group cursor-pointer p-6 no-underline text-inherit`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-xs text-gray-400">No. {president.number}</span>
                        <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded ${theme.badge}`}>
                          {president.party}
                        </span>
                      </div>

                      <div className="flex gap-4">
                        {president.portraitUrl && (
                          <div className="shrink-0 w-16 h-20 rounded overflow-hidden bg-gray-100">
                            <img
                              src={president.portraitUrl}
                              alt={president.fullName}
                              className="w-full h-full object-cover object-top"
                              loading="lazy"
                              onError={(e) => { e.target.parentElement.style.display = 'none'; }}
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-serif font-bold text-xl text-presidential-blue group-hover:text-presidential-crimson transition-colors">
                            {president.fullName}
                          </h3>
                          <p className="text-xs font-sans italic text-gray-400 mt-0.5">&ldquo;{president.nickname}&rdquo;</p>

                          <div className="text-xs font-sans font-medium text-gray-600 mt-2 bg-presidential-parchment px-2.5 py-1 rounded inline-block">
                            {president.term.start} – {president.term.end}
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-gray-600 mt-4 leading-relaxed font-sans line-clamp-3">
                        {president.legacySummary}
                      </p>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mt-6 flex items-center justify-between">
                      <span className="text-[11px] font-sans text-gray-400">
                        Era: <strong className="text-gray-600 font-medium">{president.era}</strong>
                      </span>
                      <div className="flex items-center gap-3">
                        {president.score != null && (
                          <span className={`text-[11px] font-mono font-bold ${scoreColor}`}>
                            {president.score}/100
                          </span>
                        )}
                        <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-presidential-crimson">
                          {president.consensusRating}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 text-[10px] uppercase tracking-widest font-sans text-presidential-blue/50 group-hover:text-presidential-crimson transition-colors text-center">
                      View Full Profile &rarr;
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-dashed border-gray-200 text-center py-16 px-4 rounded-lg shadow-editorial">
              <p className="font-serif text-lg text-presidential-blue font-medium">No administrations match your parameters.</p>
              <p className="text-xs font-sans text-gray-400 mt-1 max-w-md mx-auto">
                Try loosening your system search queries or filters to explore alternative foundational history eras.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 px-4 py-2 bg-presidential-blue text-white text-xs font-sans tracking-wide hover:bg-presidential-blue-light transition-all rounded"
              >
                Reset Engine Parameters
              </button>
            </div>
          )}
        </main>
      </div>

      <footer className="border-t border-presidential-blue/10 bg-white px-6 py-6 md:px-12 mt-auto">
        <div className="max-w-7xl mx-auto text-center text-xs font-sans text-gray-400">
          <p>The American Presidency &mdash; An Interactive Encyclopedic Reference</p>
          <p className="mt-1">Click on any president card to view their full profile, evaluation, and historical analysis.</p>
        </div>
      </footer>
    </div>
  );
}
