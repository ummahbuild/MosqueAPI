import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/', (req, res) => res.json({ data: { trends: [], peakTimes: [] } }));

export const analyticsRouter = router;
