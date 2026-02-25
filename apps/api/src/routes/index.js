import { Router } from 'express';
import { mosquesRouter } from './mosques.js';
import { imamsRouter } from './imams.js';
import { webhooksRouter } from './webhooks.js';
import { analyticsRouter } from './analytics.js';

const router = Router();

router.use('/mosques', mosquesRouter);
router.use('/imams', imamsRouter);
router.use('/webhooks', webhooksRouter);
router.use('/users', Router().get('/:userId/subscriptions', (req, res) => res.json({ subscriptions: [] })));
router.use('/analytics', Router().get('/regional', (req, res) => res.json({ data: [] })));

export { router };
