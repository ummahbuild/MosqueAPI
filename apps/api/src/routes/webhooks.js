import { Router } from 'express';

const router = Router();

router.post('/register', (req, res) => res.status(201).json({ data: { id: 'wh-1', url: req.body?.url } }));
router.delete('/:webhookId', (req, res) => res.status(204).send());

export const webhooksRouter = router;
