import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/', (req, res) => {
  if (req.baseUrl.endsWith('financial-reports')) return res.json({ data: [] });
  if (req.baseUrl.endsWith('donation-info')) return res.json({ data: { methods: [], onlineLink: null } });
  return res.json({ data: [] });
});
router.post('/', (req, res) => res.status(201).json({ data: { id: 'donation-1', amount: req.body?.amount } }));

export const donationsRouter = router;
