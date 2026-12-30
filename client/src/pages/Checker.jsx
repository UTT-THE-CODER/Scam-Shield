import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { scan } from '../services/api';

export default function Checker({ type }) {
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const isUrl = type === 'url';
  const Field = isUrl ? 'input' : 'textarea';

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const result = await scan(type, value, lang);
      navigate('/result', { state: { result, type } });
    } catch (err) {
      const status = err.response?.status;
      setError(status === 429 ? 'error.limit' : status === 400 ? 'error.invalid' : 'error.network');
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="content" className="text-2xl font-bold">{t(`${type}.label`)}</label>
      <Field
        id="content" value={value} onChange={(e) => setValue(e.target.value)} required
        maxLength={isUrl ? 2048 : 5000} rows={isUrl ? undefined : 8}
        placeholder={isUrl ? 'https://example.com' : t('message.hint')}
        className="mt-4 w-full rounded-lg bg-white p-4 text-slate-900"
      />
      {isUrl && <p className="mt-2 text-sm">{t('url.note')}</p>}
      <p className="mt-2 text-sm text-slate-300">{t('privacy')}</p>
      {error && <p role="alert" className="mt-3 text-danger">{t(error)}</p>}
      <button disabled={busy || !value.trim()} className="mt-4 rounded-lg bg-safe px-6 py-3 font-semibold text-navy disabled:opacity-50">
        {t(busy ? 'checking' : 'check')}
      </button>
    </form>
  );
}
