import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { getDb } from '../config/db.js';
import { redact } from '../utils/redact.js';

export const CATEGORIES = ['bank', 'otp', 'job', 'prize', 'link', 'other'];

export function cleanReport({ category, description, language } = {}) {
  if (!CATEGORIES.includes(category) || typeof description !== 'string') return null;
  const text = redact(description.replace(/<[^>]*>/g, '').replace(/\p{Cc}+/gu, ' ')).trim();
  if (text.length < 20 || text.length > 500) return null;
  return { category, description: text, language: language === 'hi' ? 'hi' : 'en' };
}

const router = Router();
const limit = rateLimit({ windowMs: 10 * 60_000, limit: 5, standardHeaders: true, legacyHeaders: false });

router.get('/', async (req, res) => {
  const [reports] = await getDb().query(
    'SELECT id, category, description, language, created_at FROM scam_reports ORDER BY id DESC LIMIT 20');
  res.json({ success: true, reports });
});

router.post('/', limit, async (req, res) => {
  const report = cleanReport(req.body);
  if (!report) return res.status(400).json({ success: false, error: 'Choose a category and write 20 to 500 characters.' });
  await getDb().execute('INSERT INTO scam_reports (category, description, language) VALUES (?, ?, ?)',
    [report.category, report.description, report.language]);
  res.status(201).json({ success: true });
});

export default router;
