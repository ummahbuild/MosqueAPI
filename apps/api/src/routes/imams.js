import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/', (req, res) => res.json({ data: [] }));
router.get('/:id', (req, res) => {
  if (!req.params.mosqueId) return res.json({ data: { id: req.params.id, name: 'Imam' } });
  res.json({ data: { id: req.params.id, mosqueId: req.params.mosqueId } });
});

export const imamsRouter = router;
