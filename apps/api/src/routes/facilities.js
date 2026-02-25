import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/', (req, res) => res.json({ data: { parking: false, wudu: true, wheelchairAccessible: false } }));

export const facilitiesRouter = router;
