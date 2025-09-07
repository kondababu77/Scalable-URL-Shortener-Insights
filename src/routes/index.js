import express from 'express';
import shortenRouter from './shorten.js';
import redirectRouter from './redirect.js';
import analyticsRouter from './analytics.js';

const router = express.Router();

router.use('/api', shortenRouter);
router.use('/api/analytics', analyticsRouter);
router.use('/', redirectRouter);

export default router;
