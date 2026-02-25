import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/', (req, res) => res.json({ data: { emergencyContact: null, procedures: [] } }));
router.post('/', (req, res) => {
  return res.status(201).json({ data: req.body });
});

export const emergencyRouter = router;
