import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/', (req, res) => res.json({ data: { yearFounded: null, architecturalStyle: null } }));

export const historicalRouter = router;
