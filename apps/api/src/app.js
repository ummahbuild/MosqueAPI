import express from 'express';
import cors from 'cors';
import { router } from './routes/index.js';
import { sendError } from './lib/errors.js';

const app = express();
app.use(cors());
app.use(express.json());

// Invalid JSON body → 400
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return sendError(res, 400, 'bad_request', 'Invalid JSON body');
  }
  next(err);
});

app.get('/health', (_, res) => res.json({ status: 'ok', service: 'mosque-api' }));
app.get('/openapi.json', (_, res) => {
  import('./openapi/spec.js').then(({ spec }) => res.json(spec)).catch(() => res.status(404).send('OpenAPI spec not found'));
});

app.use('/api', router);

export default app;
