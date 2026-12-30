import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, Info } from 'lucide-react';
import { useLang } from '../hooks/useLang';
import Highlighted from '../components/Highlighted';
import { lastInput } from '../services/lastInput';

const COLORS = { Low: '#7dd3fc', Medium: '#fbbf24', High: '#ff6b6b' };

export default function Result() {
  const { lang, t } = useLang();
  const { state } = useLocation();
  const [copied, setCopied] = useState(false);
  if (!state?.result) {
    return <p>{t('result.empty')} <Link to="/message" className="underline">{t('nav.message')}</Link></p>;
  }
  const { result: r, type } = state;
  const color = COLORS[r.riskLevel];
  const Icon = r.riskLevel === 'Low' ? Info : ShieldAlert;

  async function share() {
    // Shares the verdict and advice only, never the original message.
    const text = [`ScamShield: ${t(`level.${r.riskLevel}`)} (${r.riskScore}/100)`, ...r.recommendations].join('\n');
    try {
      if (navigator.share) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); setCopied(true); }
    } catch { /* the person closed the share sheet or blocked the clipboard */ }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-xl border-2 p-5" style={{ borderColor: color }}>
        <h1 className="flex items-center gap-3 text-3xl font-bold" style={{ color }}>
          <Icon className="h-8 w-8" aria-hidden="true" /> {t(`level.${r.riskLevel}`)}
        </h1>
        <div className="mt-4 flex h-32 w-32 items-center justify-center rounded-full" style={{ background: `conic-gradient(${color} ${r.riskScore}%, #23406b 0)` }}>
          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-navy">
            <strong className="text-3xl">{r.riskScore}</strong><span className="text-xs text-slate-300">/100</span>
          </div>
        </div>
        <p className="mt-2 text-sm">{t('result.score')}</p>
        <p className="mt-3 text-sm text-slate-300">{t('result.limit')}</p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">{t('result.flags')}</h2>
        {r.flagIds.length ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {r.flagIds.map((id) => <li key={id} className="rounded-md bg-white/10 px-3 py-1">{t(`flag.${id}`)}</li>)}
          </ul>
        ) : <p className="mt-2">{t('result.none')}</p>}
      </section>
      {type === 'message' && r.matches?.length > 0 && lastInput.text && (
        <section>
          <h2 className="text-xl font-semibold">{t('result.message')}</h2>
          <Highlighted text={lastInput.text} matches={r.matches} />
        </section>
      )}
      {r.language !== lang && <p role="status" className="text-amber-300">{t('result.lang')}</p>}
      <section lang={r.language}>
        <h2 className="text-xl font-semibold">{t('result.why')}</h2>
        <p className="mt-2 whitespace-pre-line leading-relaxed">{r.explanation}</p>
      </section>
      <section lang={r.language}>
        <h2 className="text-xl font-semibold">{t('result.do')}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">{r.recommendations.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <div className="flex flex-wrap gap-3">
        <button onClick={share} className="btn">{t(copied ? 'result.copied' : 'result.share')}</button>
        <Link to={`/${type}`} className="rounded-xl border border-safe px-6 py-3">{t('result.again')}</Link>
      </div>
    </div>
  );
}
