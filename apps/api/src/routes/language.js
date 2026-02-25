import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/', (req, res) => {
  if (req.baseUrl.endsWith('translations')) return res.json({ data: {} });
  return res.json({ data: [] });
});

export const languageRouter = router;
