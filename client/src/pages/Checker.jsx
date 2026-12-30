import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { scan } from '../services/api';
import { lastInput } from '../services/lastInput';

export default function Checker({ type }) {
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const examples = [
    ['example.scam', 'URGENT: Your bank account will be blocked today. Share the OTP now at http://bit.ly/kyc-now'],
    ['example.hindi', 'आपका खाता बंद हो जाएगा। तुरंत OTP बताएं।'],
    ['example.safe', 'Your OTP for login is ready. Do not share your OTP with anyone.'],
  ];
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
      lastInput.text = value;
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
        className="field"
      />
      {!isUrl && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-300">{t('example.try')}</span>
          {examples.map(([key, text]) => (
            <button type="button" key={key} onClick={() => setValue(text)} className="cursor-pointer rounded-full border border-line px-3 py-1 hover:border-safe">{t(key)}</button>
          ))}
        </div>
      )}
      {isUrl && <p className="mt-2 text-sm">{t('url.note')}</p>}
      <p className="mt-2 text-sm text-slate-300">{t('privacy')}</p>
      {error && <p role="alert" className="mt-3 text-danger">{t(error)}</p>}
      <button disabled={busy || !value.trim()} className="btn mt-4 w-full">
        {t(busy ? 'checking' : 'check')}
      </button>
    </form>
  );
}
