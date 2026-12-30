import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, Info } from 'lucide-react';
import { useLang } from '../hooks/useLang';

const COLORS = { Low: '#7dd3fc', Medium: '#fbbf24', High: '#ff6b6b' };

export default function Result() {
  const { lang, t } = useLang();
  const { state } = useLocation();
  if (!state?.result) {
    return <p>{t('result.empty')} <Link to="/message" className="underline">{t('nav.message')}</Link></p>;
  }
  const { result: r, type } = state;
  const color = COLORS[r.riskLevel];
  const Icon = r.riskLevel === 'Low' ? Info : ShieldAlert;

  return (
    <div className="space-y-8">
      <section className="rounded-xl border-2 p-5" style={{ borderColor: color }}>
        <h1 className="flex items-center gap-3 text-3xl font-bold" style={{ color }}>
          <Icon className="h-8 w-8" aria-hidden="true" /> {t(`level.${r.riskLevel}`)}
        </h1>
        <p className="mt-3">{t('result.score')}: <strong>{r.riskScore}/100</strong></p>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
          <div className="h-full" style={{ width: `${r.riskScore}%`, background: color }} />
        </div>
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
      {r.language !== lang && <p role="status" className="text-amber-300">{t('result.lang')}</p>}
      <section lang={r.language}>
        <h2 className="text-xl font-semibold">{t('result.why')}</h2>
        <p className="mt-2 whitespace-pre-line leading-relaxed">{r.explanation}</p>
      </section>
      <section lang={r.language}>
        <h2 className="text-xl font-semibold">{t('result.do')}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">{r.recommendations.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <Link to={`/${type}`} className="inline-block rounded-lg border border-safe px-5 py-3">{t('result.again')}</Link>
    </div>
  );
}
