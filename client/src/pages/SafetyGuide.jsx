import { useState } from 'react';
import { PhoneCall, ExternalLink } from 'lucide-react';
import { useLang } from '../hooks/useLang';
import { Tips } from './Home';

const ANSWERS = ['scam', 'safe', 'scam'];

export default function SafetyGuide() {
  const { t } = useLang();
  const [picked, setPicked] = useState({});

  return (
    <div className="space-y-12">
      <section className="rounded-2xl border border-danger/60 bg-danger/10 p-6">
        <h1 className="text-2xl font-bold">{t('guide.urgent')}</h1>
        <ol className="mt-4 list-decimal space-y-2 pl-5">{[1, 2, 3, 4].map((n) => <li key={n}>{t(`guide.s${n}`)}</li>)}</ol>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href="tel:1930" className="btn flex items-center gap-2"><PhoneCall className="h-5 w-5" aria-hidden="true" />{t('guide.call')}</a>
          <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl border border-line px-6 py-3">
            {t('guide.online')} <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold">{t('guide.types')}</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">{[1, 2, 3, 4].map((n) => <li key={n} className="panel">{t(`guide.t${n}`)}</li>)}</ul>
      </section>
      <section>
        <h2 className="text-2xl font-bold">{t('quiz.title')}</h2>
        <ul className="mt-5 space-y-4">
          {ANSWERS.map((answer, i) => (
            <li key={i} className="panel">
              <p>{t(`quiz.q${i + 1}`)}</p>
              <div className="mt-3 flex gap-2">
                {['scam', 'safe'].map((choice) => (
                  <button key={choice} aria-pressed={picked[i] === choice} onClick={() => setPicked({ ...picked, [i]: choice })}
                    className="cursor-pointer rounded-full border border-line px-4 py-2 aria-pressed:border-safe aria-pressed:bg-safe/15">
                    {t(`quiz.${choice}`)}
                  </button>
                ))}
              </div>
              <p role="status" className={`mt-3 ${picked[i] === answer ? 'text-safe' : 'text-amber-300'}`}>
                {picked[i] && `${t(picked[i] === answer ? 'quiz.right' : 'quiz.wrong')} ${t(`quiz.a${i + 1}`)}`}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <Tips />
    </div>
  );
}
