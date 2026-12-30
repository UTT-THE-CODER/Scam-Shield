import { Link, NavLink, Outlet } from 'react-router-dom';
import { ShieldCheck, Languages } from 'lucide-react';
import { useLang } from '../hooks/useLang';

const LINKS = [['/message', 'nav.message'], ['/url', 'nav.url'], ['/reports', 'nav.reports'], ['/tips', 'nav.tips']];

export default function Layout() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5">
      <header className="flex flex-wrap items-center gap-3 border-b border-line py-4">
        <Link to="/" className="mr-auto flex items-center gap-2 text-xl font-extrabold">
          <ShieldCheck className="h-7 w-7 text-safe" aria-hidden="true" /> ScamShield
        </Link>
        <nav className="order-last flex w-full flex-wrap gap-1 md:order-none md:w-auto">
          {LINKS.map(([to, key]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-safe/15 text-safe' : 'text-slate-300 hover:bg-white/5'}`}>
              {t(key)}
            </NavLink>
          ))}
        </nav>
        <button className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm" onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}>
          <Languages className="h-4 w-4" aria-hidden="true" /> {lang === 'en' ? 'हिंदी' : 'English'}
        </button>
      </header>
      <main className="flex-1 py-10 md:py-14"><Outlet /></main>
      <footer className="border-t border-line py-6 text-sm text-slate-400">{t('about')}</footer>
    </div>
  );
}
