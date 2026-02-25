import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/', (req, res) => res.json({ data: { prayerTimes: [], jamaatTimes: {} } }));
router.post('/', (req, res) => res.status(201).json({ data: req.body }));

export const prayerTimesRouter = router;
