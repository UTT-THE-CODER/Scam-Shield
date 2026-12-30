export default function Highlighted({ text, matches }) {
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const sorted = [...matches].sort((a, b) => b.length - a.length).map(escape);
  // With a capturing group, split() puts the matched phrases at odd positions.
  const parts = text.normalize('NFC').split(new RegExp(`(${sorted.join('|')})`));
  return (
    <p className="panel mt-3 whitespace-pre-wrap break-words leading-loose">
      {parts.map((part, i) => (i % 2 ? <mark key={i} className="rounded bg-danger/25 px-1 text-white underline decoration-danger decoration-2 underline-offset-4">{part}</mark> : part))}
    </p>
  );
}
