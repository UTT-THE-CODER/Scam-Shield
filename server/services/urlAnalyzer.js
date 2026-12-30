// Pattern checks only. This module never opens or resolves a URL.
const SHORTENERS = ['bit.ly','tinyurl.com','t.co','goo.gl','is.gd','cutt.ly','rb.gy','ow.ly','shorturl.at','tiny.cc'];
const BRANDS = {
  sbi: ['sbi.co.in','onlinesbi.sbi','sbi.bank.in'],
  hdfc: ['hdfcbank.com','hdfc.bank.in'],
  icici: ['icicibank.com','icici.bank.in'],
  paytm: ['paytm.com'],
  phonepe: ['phonepe.com'],
  amazon: ['amazon.in','amazon.com'],
  flipkart: ['flipkart.com'],
  paypal: ['paypal.com'],
  google: ['google.com','google.co.in'],
  indiapost: ['indiapost.gov.in'],
};
const KEYWORDS = /(login|verify|kyc|update|secure|reward|free|claim|unblock)/i;

export function parseUrl(input) {
  const raw = String(input).trim();
  if (!raw || raw.length > 2048 || /\s/.test(raw)) return null;
  const scheme = raw.match(/^([a-z][a-z0-9+.-]*):(?!\d)/i)?.[1]?.toLowerCase();
  if (scheme && scheme !== 'http' && scheme !== 'https') return null;
  try {
    const url = new URL(scheme ? raw : `http://${raw}`);
    return url.hostname.includes('.') || url.hostname.startsWith('[') ? url : null;
  } catch {
    return null;
  }
}

export function analyzeUrl(input) {
  const url = parseUrl(input);
  if (!url) return null;
  const host = url.hostname.replace(/\.$/, '');
  const labels = host.split('.');
  const size = ['co','com','gov','org','net','ac','bank'].includes(labels.at(-2)) ? 3 : 2;
  const domain = labels.slice(-size).join('.');
  const reasons = [];

  if (/^\d+(\.\d+){3}$/.test(host) || host.startsWith('[')) reasons.push('ip_address');
  else {
    if (SHORTENERS.includes(domain)) reasons.push('shortener');
    if (labels.length - size >= 3) reasons.push('many_subdomains');
    if ((host.match(/-/g) || []).length >= 3) reasons.push('many_hyphens');
    if (labels.some((l) => l.startsWith('xn--'))) reasons.push('encoded_characters');
    const tokens = host.split(/[.-]/).map((t) => t.replace(/0/g, 'o').replace(/1/g, 'l'));
    const imitates = Object.entries(BRANDS).some(([brand, official]) =>
      !official.includes(domain) && !/\.(gov|bank)\.in$/.test(host) &&
      tokens.some((t) => (brand.length < 5 ? t === brand : t.includes(brand))));
    if (imitates) reasons.push('brand_lookalike');
  }
  if (url.username || url.password) reasons.push('hidden_destination');
  // A keyword alone is too weak, so it only counts beside another sign.
  if (reasons.length && KEYWORDS.test(host + url.pathname)) reasons.push('phishing_keyword');

  return { suspicious: reasons.length > 0, reasons };
}
