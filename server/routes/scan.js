import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { scanMessage, scanUrl } from '../services/detectionEngine.js';

import { explain } from '../services/aiExplanation.js';
import { recommendations } from '../services/advice.js';

const router = Router();
router.use(rateLimit({ windowMs: 60_000, limit: 30, standardHeaders: true, legacyHeaders: false }));

const fail = (res, error) => res.status(400).json({ success: false, error });

async function respond(req, res, content, scan) {
  const language = req.body.language === 'hi' ? 'hi' : 'en';
  const ai = await explain(content, scan, language);
  res.json({ success: true, ...scan, ...ai, recommendations: recommendations(scan.flagIds, language), language });
}

router.post('/message', async (req, res) => {
  const message = req.body?.message;
  if (typeof message !== 'string' || !message.trim() || message.length > 5000)
    return fail(res, 'Enter a message of up to 5000 characters.');
  await respond(req, res, message, scanMessage(message));
});

router.post('/url', async (req, res) => {
  const url = req.body?.url;
  const scan = typeof url === 'string' ? scanUrl(url) : null;
  if (!scan) return fail(res, 'Enter a valid http or https web address.');
  await respond(req, res, url, scan);
});

export default router;
