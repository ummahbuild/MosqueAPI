import { Router } from 'express';

const router = Router({ mergeParams: true });

router.post('/', (req, res) => res.json({ data: { status: 'pending' } }));
router.get('/', (req, res) => res.json({ data: { status: 'unverified' } }));
router.put('/', (req, res) => res.json({ data: { updated: true } }));

export const verificationRouter = router;
