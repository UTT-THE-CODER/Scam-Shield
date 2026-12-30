import { RULES, URL_RULE, COMBO_RULE, stackedRule } from './rules.js';
import { analyzeUrl } from './urlAnalyzer.js';

const URL_IN_TEXT = /(?<![@\w.-])(https?:\/\/[^\s<>"']+|(?:[a-z0-9-]+\.)+(?:com|in|net|org|info|xyz|top|click|link|ly|co|me|cc|gd|gy|at|sbi)\b(?:\/[^\s<>"']*)?)/gi;

// Remove warnings such as "never share your OTP" so genuine alerts are not flagged.
const WARNINGS = [
  /\b(never|do not|don['’]t)\s+(share|send|tell|give|disclose|enter|forward)\b[^.!?;,\n]*/gi,
  /(OTP|ओटीपी|पिन|पासवर्ड)[^।.!?,\n]{0,30}(न बताएं|ना बताएं|मत बताएं|साझा न करें|शेयर न करें|mat batana|share na karein)/gi,
];

export function riskLevel(score) {
  return score >= 60 ? 'High' : score >= 30 ? 'Medium' : 'Low';
}

function result(matched, urlReasons) {
  const riskScore = Math.min(100, matched.reduce((sum, r) => sum + r.points, 0));
  return {
    riskScore,
    riskLevel: riskLevel(riskScore),
    detectedFlags: matched.map((r) => r.label),
    flagIds: matched.map((r) => r.id),
    urlReasons: [...new Set(urlReasons)],
  };
}

export function scanMessage(message) {
  const text = WARNINGS.reduce((t, w) => t.replace(w, ' '), message.normalize('NFC'));
  const matched = RULES.filter((r) => r.patterns.some((p) => p.test(text)));

  const links = (message.match(URL_IN_TEXT) || []).map((u) => analyzeUrl(u.replace(/[.,!?)।]+$/, '')));
  const bad = links.filter((l) => l?.suspicious);
  if (bad.length) matched.push(URL_RULE);
  const stacked = stackedRule(Math.max(0, ...bad.map((l) => l.reasons.length)));
  if (stacked) matched.push(stacked);

  const has = (id) => matched.some((r) => r.id === id);
  if (has('urgency') && (has('otp') || has('password_pin'))) matched.push(COMBO_RULE);

  // The exact phrases that triggered rules, so the app can highlight them.
  const phrases = matched.flatMap((r) => (r.patterns || []).map((p) => text.match(p)?.[0])).filter(Boolean);
  const badUrls = (message.match(URL_IN_TEXT) || [])
    .map((u) => u.replace(/[.,!?)।]+$/, ''))
    .filter((u) => analyzeUrl(u)?.suspicious);

  return { ...result(matched, bad.flatMap((l) => l.reasons)), matches: [...new Set([...phrases, ...badUrls])] };
}

export function scanUrl(input) {
  const analysis = analyzeUrl(input);
  if (!analysis) return null;
  const matched = analysis.suspicious ? [URL_RULE] : [];
  const stacked = stackedRule(analysis.reasons.length);
  if (stacked) matched.push(stacked);
  if (/\.apk$/i.test(input.trim().split(/[?#]/)[0])) matched.push(RULES.find((r) => r.id === 'apk'));
  return result(matched, analysis.reasons);
}
