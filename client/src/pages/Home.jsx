import { Landmark, KeyRound, Gift, Briefcase, Smartphone, PhoneCall, Ban } from 'lucide-react';
import { useLang } from '../hooks/useLang';
import Checker from './Checker';

const Mark = ({ children }) => (
  <mark className="rounded bg-danger/20 px-1 text-inherit underline decoration-danger decoration-2 underline-offset-4">{children}</mark>
);

export default function Home() {
  const { t } = useLang();
  const types = t('types.list').split(', ');
  const icons = [Landmark, KeyRound, Gift, Briefcase, Smartphone];
  return (
    <div className="space-y-20">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl sm:leading-tight">{t('tag')}</h1>
          <p className="mt-5 max-w-lg text-lg text-slate-300">{t('intro')}</p>
          <figure className="mt-8 max-w-md rounded-2xl rounded-bl-none border border-danger/40 bg-danger/5 p-5">
            <figcaption className="mb-2 text-sm text-slate-300">{t('sample.label')}</figcaption>
            <p className="leading-loose"><Mark>{t('sample.a')}</Mark> <Mark>{t('sample.b')}</Mark> <Mark>{t('sample.c')}</Mark></p>
          </figure>
        </div>
        <div className="panel shadow-2xl shadow-black/40"><Checker type="message" /></div>
      </section>
      <section>
        <h2 className="text-2xl font-bold">{t('how.title')}</h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n} className="panel">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-safe font-bold text-navy">{n}</span>
              <p className="mt-4">{t(`how.${n}`)}</p>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2 className="text-2xl font-bold">{t('types.title')}</h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {types.map((name, i) => {
            const Icon = icons[i] ?? Ban;
            return <li key={name} className="flex items-center gap-3 rounded-full border border-line px-5 py-3"><Icon className="h-5 w-5 text-danger" aria-hidden="true" />{name}</li>;
          })}
        </ul>
      </section>
      <Tips />
    </div>
  );
}

export function Tips() {
  const { t } = useLang();
  const icons = [KeyRound, Landmark, Smartphone, PhoneCall];
  return (
    <section>
      <h2 className="text-2xl font-bold">{t('nav.tips')}</h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {icons.map((Icon, i) => (
          <li key={i} className="panel flex items-start gap-4">
            <Icon className="h-6 w-6 shrink-0 text-safe" aria-hidden="true" />{t(`tips.${i + 1}`)}
          </li>
        ))}
      </ul>
    </section>
  );
}
