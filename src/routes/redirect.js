import express from 'express';
import ShortUrl from '../models/ShortUrl.js';
import Click from '../models/Click.js';
import useragent from 'useragent';

const router = express.Router();

// Redirect and log click
router.get('/:code', async (req, res) => {
  try {
    const code = req.params.code;
    const doc = await ShortUrl.findOne({ code });
    if (!doc) return res.status(404).send('Not found');

    // If expired (expireAt set and in past)
    if (doc.expireAt && new Date() > doc.expireAt) {
      return res.status(410).send('Link expired');
    }

    // Log click (non-blocking)
    const ua = req.headers['user-agent'] || '';
    const agent = useragent.parse(ua);
    const click = new Click({
      code,
      ip: req.ip || req.headers['x-forwarded-for'] || null,
      referrer: req.get('Referrer') || req.get('Referer') || null,
      ua: `${agent.toAgent()} | ${agent.os.toString()}`
    });
    click.save().catch(console.error);

    // Redirect
    let url = doc.url;
    // add UTM param to preserve source? (optional)
    return res.redirect(302, url);
  } catch (e) {
    console.error(e); res.status(500).send('error');
  }
});

export default router;
