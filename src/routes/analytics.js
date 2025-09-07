import express from 'express';
import Click from '../models/Click.js';
import ShortUrl from '../models/ShortUrl.js';

const router = express.Router();

// Basic analytics summary for a code
router.get('/:code', async (req, res) => {
  try {
    const code = req.params.code;
    const url = await ShortUrl.findOne({ code });
    if (!url) return res.status(404).json({ error: 'not found' });

    const total = await Click.countDocuments({ code });
    const recent = await Click.find({ code }).sort({ timestamp: -1 }).limit(50);

    // simple aggregation example: clicks per day
    const agg = await Click.aggregate([
      { $match: { code: code } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    res.json({ code, url: url.url, total, recent, byDay: agg });
  } catch (e) {
    console.error(e); res.status(500).json({ error: 'failed' });
  }
});

// Raw clicks (paginated)
router.get('/:code/clicks', async (req, res) => {
  const { page = 1, limit = 50 } = req.query;
  const skip = (page - 1) * limit;
  const clicks = await Click.find({ code: req.params.code }).sort({ timestamp: -1 }).skip(skip).limit(Number(limit));
  res.json(clicks);
});

export default router;
