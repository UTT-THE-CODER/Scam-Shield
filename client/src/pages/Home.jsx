import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { getHealth } from '../services/api';

export default function Home() {
  const [status, setStatus] = useState('Checking the server…');

  useEffect(() => {
    getHealth()
      .then(() => setStatus('Server connected'))
      .catch(() => setStatus('Server unreachable. Start it on port 5000.'));
  }, []);

  return (
    <main className="mx-auto max-w-xl px-5 py-16">
      <ShieldCheck className="h-12 w-12 text-safe" aria-hidden="true" />
      <h1 className="mt-4 text-4xl font-bold">ScamShield</h1>
      <p className="mt-2 text-lg">Think Before You Click. Stay Safe Online.</p>
      <p className="mt-8" role="status">{status}</p>
    </main>
  );
}
