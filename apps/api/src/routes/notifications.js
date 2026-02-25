import { Router } from 'express';

const router = Router({ mergeParams: true });

router.post('/', (req, res) => res.status(201).json({ subscribed: true }));
router.delete('/', (req, res) => res.status(204).send());
router.get('/', (req, res) => res.json({ data: [] }));

export const notificationsRouter = router;
