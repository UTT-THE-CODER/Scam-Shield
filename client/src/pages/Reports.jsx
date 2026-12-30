import { useEffect, useState } from 'react';
import { useLang } from '../hooks/useLang';
import api from '../services/api';

const CATEGORIES = ['bank', 'otp', 'job', 'prize', 'link', 'other'];

export default function Reports() {
  const { lang, t } = useLang();
  const [reports, setReports] = useState(null);
  const [category, setCategory] = useState('bank');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const load = () => api.get('/reports').then((r) => setReports(r.data.reports)).catch(() => setMessage('report.fail'));
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post('/reports', { category, description, language: lang });
      setDescription('');
      setMessage('report.sent');
      await load();
    } catch (err) {
      const status = err.response?.status;
      setMessage(status === 429 ? 'error.limit' : status === 400 ? 'report.desc' : 'report.fail');
    }
    setBusy(false);
  }

  const field = 'mt-1 w-full rounded-lg bg-white p-3 text-slate-900';
  return (
    <div className="space-y-8">
      <form onSubmit={submit} className="space-y-3">
        <h1 className="text-2xl font-bold">{t('report.title')}</h1>
        <p className="text-sm text-slate-300">{t('report.note')}</p>
        <label className="block">{t('report.category')}
          <select className={field} value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{t(`cat.${c}`)}</option>)}
          </select>
        </label>
        <label className="block">{t('report.desc')}
          <textarea className={field} rows="4" required minLength="20" maxLength="500"
            value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <button disabled={busy} className="rounded-lg bg-safe px-6 py-3 font-semibold text-navy disabled:opacity-50">{t('report.send')}</button>
        {message && <p role="status">{t(message)}</p>}
      </form>
      {reports?.length === 0 && <p>{t('report.empty')}</p>}
      <ul className="space-y-4">
        {reports?.map((r) => (
          <li key={r.id} className="border-t border-white/15 pt-4">
            <p className="flex justify-between text-sm text-slate-300">
              <strong>{t(`cat.${r.category}`)}</strong>
              <time>{new Date(r.created_at).toLocaleDateString(lang)}</time>
            </p>
            <p lang={r.language} className="mt-1 break-words">{r.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
