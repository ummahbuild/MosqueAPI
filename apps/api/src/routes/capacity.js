import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/', (req, res) => res.json({ data: { totalCapacity: 0, mainHall: 0, womensArea: 0 } }));
router.post('/', (req, res) => res.status(201).json({ data: req.body }));

export const capacityRouter = router;
