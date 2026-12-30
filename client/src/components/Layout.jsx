import { Link, NavLink, Outlet } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useLang } from '../hooks/useLang';

export default function Layout() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-5">
      <header className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4">
        <Link to="/" className="mr-auto flex items-center gap-2 text-lg font-bold">
          <ShieldCheck className="text-safe" aria-hidden="true" /> ScamShield
        </Link>
        <button className="rounded-md border border-white/30 px-3 py-1" onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}>
          {lang === 'en' ? 'हिंदी' : 'English'}
        </button>
        <nav className="flex w-full flex-wrap gap-x-5 gap-y-1 sm:order-first sm:w-auto">
          {[['/message', 'nav.message'], ['/url', 'nav.url'], ['/reports', 'nav.reports'], ['/tips', 'nav.tips']].map(([to, key]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'text-safe underline underline-offset-4' : '')}>
              {t(key)}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="flex-1 py-8"><Outlet /></main>
      <footer className="border-t border-white/15 py-5 text-sm text-slate-300">{t('about')}</footer>
    </div>
  );
}
