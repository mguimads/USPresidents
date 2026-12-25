import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import surveys from '../../sources/surveys.json';

function Card({ title, children }) {
  return (
    <section className="bg-white border border-presidential-blue/10 rounded-lg p-6 shadow-editorial">
      <h2 className="font-serif text-lg font-bold text-presidential-blue border-b border-gray-100 pb-3 mb-4">{title}</h2>
      <div className="font-sans text-sm text-gray-700 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function Sources() {
  useEffect(() => { document.title = 'Sources and method — The American Presidency'; return () => { document.title = 'The American Presidency'; }; }, []);
  const { apsa2024: a, cspan2021: c } = surveys;
  return (
    <div className="min-h-screen bg-presidential-parchment text-presidential-charcoal antialiased">
      <nav className="bg-white border-b border-presidential-blue/10 px-4 md:px-8 py-3 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto"><Link to="/" className="text-presidential-blue hover:text-presidential-crimson font-sans text-sm font-medium">&larr; Back to Encyclopedia</Link></div>
      </nav>
      <main className="max-w-4xl mx-auto px-4 md:px-8 py-10 space-y-6">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-presidential-blue">Sources and method</h1>
        <Card title="Ratings">
          <p><strong>{a.title}</strong> ({a.authors}). {a.responses} expert responses, {a.fielded}. Scale: {a.scale}. {a.note}</p>
          <p><strong>{c.title}</strong>. {c.responses} historians and observers. Scale: {c.scale}. {c.note} {c.categoryNote}</p>
          <p>The two surveys asked different people different questions, so this site shows them side by side and never averages them. They measure expert opinion, not fact.</p>
        </Card>
        <Card title="Quotations">
          <p>Every quotation carries its occasion and date. “Sourced” means it is traced to a dated speech, letter or document. “Reported by others” means someone else wrote it down later. “Slogan or motto” means it is not from a speech of theirs. They were checked against Wikiquote, including its lists of misattributed lines.</p>
        </Card>
        <Card title="Biographical facts">
          <p>Dates of birth and death and terms of office were compared with Wikipedia for every president. The summaries, events and evaluations were reviewed and the errors found were corrected; they are written for this site and do not carry a source line by line. The “positive”, “mixed” and “negative” labels on events are this site’s own judgement.</p>
        </Card>
        <Card title="Portraits">
          <p>Portraits are loaded from Wikimedia Commons, where each file’s page gives its author and licence.</p>
        </Card>
      </main>
    </div>
  );
}
