import { Link } from 'react-router-dom';
import { useLang } from '../hooks/useLang';

const Mark = ({ children }) => (
  <mark className="rounded bg-danger/20 px-1 text-inherit underline decoration-danger decoration-2 underline-offset-4">{children}</mark>
);

export default function Home() {
  const { t } = useLang();
  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-3xl font-bold leading-snug sm:text-5xl sm:leading-tight">{t('tag')}</h1>
        <p className="mt-4 max-w-xl text-lg text-slate-300">{t('intro')}</p>
        <figure className="mt-6 max-w-md rounded-2xl rounded-bl-none bg-white/10 p-4">
          <figcaption className="mb-2 text-sm text-slate-300">{t('sample.label')}</figcaption>
          <p className="leading-loose"><Mark>{t('sample.a')}</Mark> <Mark>{t('sample.b')}</Mark> <Mark>{t('sample.c')}</Mark></p>
        </figure>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/message" className="rounded-lg bg-safe px-5 py-3 font-semibold text-navy">{t('nav.message')}</Link>
          <Link to="/url" className="rounded-lg border border-safe px-5 py-3 font-semibold">{t('nav.url')}</Link>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold">{t('how.title')}</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">{[1, 2, 3].map((n) => <li key={n}>{t(`how.${n}`)}</li>)}</ol>
      </section>
      <section>
        <h2 className="text-xl font-semibold">{t('types.title')}</h2>
        <p className="mt-3">{t('types.list')}</p>
      </section>
      <Tips />
    </div>
  );
}

export function Tips() {
  const { t } = useLang();
  return (
    <section>
      <h2 className="text-xl font-semibold">{t('nav.tips')}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">{[1, 2, 3, 4].map((n) => <li key={n}>{t(`tips.${n}`)}</li>)}</ul>
    </section>
  );
}
