import express from 'express';
import ShortUrl from '../models/ShortUrl.js';
import { customAlphabet } from 'nanoid';

const router = express.Router();
const BASE = process.env.BASE_URL || 'http://localhost:3000';
const LEN = Number(process.env.SHORT_CODE_LENGTH || 7);
const nano = customAlphabet('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', LEN);

function isValidUrl(u) {
  try {
    new URL(u);
    return true;
  } catch { return false; }
}

// Create short URL
router.post('/shorten', async (req, res) => {
  try {
    const { url, customCode, expireAt, createdBy } = req.body || {};
    if (!url || !isValidUrl(url)) return res.status(400).json({ error: 'valid url required' });

    let code = customCode?.trim() || nano();

    // ensure uniqueness
    const exists = await ShortUrl.findOne({ code });
    if (exists) return res.status(409).json({ error: 'code already exists' });

    const doc = await ShortUrl.create({
      code,
      url: url.trim(),
      expireAt: expireAt ? new Date(expireAt) : null,
      createdBy: createdBy || null
    });

    res.status(201).json({ shortUrl: `${BASE}/${doc.code}`, code: doc.code, expireAt: doc.expireAt });
  } catch (e) {
    console.error(e); res.status(500).json({ error: 'failed' });
  }
});

// List recent short urls (for admin/users)
router.get('/shorten', async (req, res) => {
  const list = await ShortUrl.find().sort({ createdAt: -1 }).limit(200);
  res.json(list);
});

export default router;
