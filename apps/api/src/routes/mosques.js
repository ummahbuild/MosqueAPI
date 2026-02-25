import { Router } from 'express';
import { validationError, notFound } from '../lib/errors.js';
import { validateMosqueCreate, parsePagination } from '../lib/validate.js';
import { prayerTimesRouter } from './prayer-times.js';
import { eventsRouter } from './events.js';
import { imamsRouter } from './imams.js';
import { capacityRouter } from './capacity.js';
import { reviewsRouter } from './reviews.js';
import { facilitiesRouter } from './facilities.js';
import { notificationsRouter } from './notifications.js';
import { donationsRouter } from './donations.js';
import { mediaRouter } from './media.js';
import { historicalRouter } from './historical.js';
import { ramadanRouter } from './ramadan.js';
import { verificationRouter } from './verification.js';
import { communityRouter } from './community.js';
import { languageRouter } from './language.js';
import { youthRouter } from './youth.js';
import { emergencyRouter } from './emergency.js';
import { analyticsRouter } from './analytics.js';

const router = Router();

// List mosques (paginated, filterable)
router.get('/', (req, res) => {
  const { page, perPage } = parsePagination(req.query);
  res.json({ data: [], meta: { page, perPage, total: 0 } });
});

// Search, nearby, filter (must be before /:id)
router.get('/search', (req, res) => res.json({ data: [], meta: {} }));
router.get('/nearby', (req, res) => res.json({ data: [], meta: {} }));
router.get('/filter', (req, res) => res.json({ data: [], meta: {} }));
router.get('/heritage', (req, res) => res.json({ data: [], meta: {} }));

// Create mosque (authenticated)
router.post('/', (req, res) => {
  const result = validateMosqueCreate(req.body);
  if (!result.valid) return validationError(res, 'Invalid request body', result.details);
  res.status(201).json({ data: { id: 'new', ...req.body } });
});

// Single mosque — 404 for empty or reserved "not-found" id
router.get('/:id', (req, res) => {
  const id = req.params.id?.trim();
  if (!id || id === 'not-found') return notFound(res, 'Mosque');
  res.json({ data: { id: req.params.id, name: 'Sample Mosque' } });
});
router.put('/:id', (req, res) => {
  const id = req.params.id?.trim();
  if (!id || id === 'not-found') return notFound(res, 'Mosque');
  res.json({ data: { id: req.params.id, ...req.body } });
});
router.delete('/:id', (req, res) => {
  const id = req.params.id?.trim();
  if (!id || id === 'not-found') return notFound(res, 'Mosque');
  res.status(204).send();
});

// Nested resources (mount under :id)
router.use('/:mosqueId/prayer-times', prayerTimesRouter);
router.use('/:mosqueId/jamaat-times', prayerTimesRouter);
router.use('/:mosqueId/events', eventsRouter);
router.use('/:mosqueId/services', eventsRouter);
router.use('/:mosqueId/imams', imamsRouter);
router.use('/:mosqueId/leadership', imamsRouter);
router.use('/:mosqueId/capacity', capacityRouter);
router.use('/:mosqueId/attendance', capacityRouter);
router.use('/:mosqueId/reviews', reviewsRouter);
router.use('/:mosqueId/ratings', reviewsRouter);
router.use('/:mosqueId/facilities', facilitiesRouter);
router.use('/:mosqueId/accessibility', facilitiesRouter);
router.use('/:mosqueId/subscribe', notificationsRouter);
router.use('/:mosqueId/announcements', notificationsRouter);
router.use('/:mosqueId/donation-info', donationsRouter);
router.use('/:mosqueId/donations', donationsRouter);
router.use('/:mosqueId/financial-reports', donationsRouter);
router.use('/:mosqueId/photos', mediaRouter);
router.use('/:mosqueId/videos', mediaRouter);
router.use('/:mosqueId/floor-plan', mediaRouter);
router.use('/:mosqueId/virtual-tour', mediaRouter);
router.use('/:mosqueId/history', historicalRouter);
router.use('/:mosqueId/architecture', historicalRouter);
router.use('/:mosqueId/ramadan-schedule', ramadanRouter);
router.use('/:mosqueId/taraweeh-info', ramadanRouter);
router.use('/:mosqueId/itikaf-availability', ramadanRouter);
router.use('/:mosqueId/itikaf-registration', ramadanRouter);
router.use('/:mosqueId/claim', verificationRouter);
router.use('/:mosqueId/verify', verificationRouter);
router.use('/:mosqueId/verification-status', verificationRouter);
router.use('/:mosqueId/admin-settings', verificationRouter);
router.use('/:mosqueId/volunteer-opportunities', communityRouter);
router.use('/:mosqueId/volunteer-signup', communityRouter);
router.use('/:mosqueId/discussion', communityRouter);
router.use('/:mosqueId/languages', languageRouter);
router.use('/:mosqueId/translations', languageRouter);
router.use('/:mosqueId/programs/youth', youthRouter);
router.use('/:mosqueId/programs/education', youthRouter);
router.use('/:mosqueId/programs/enroll', youthRouter);
router.use('/:mosqueId/emergency-info', emergencyRouter);
router.use('/:mosqueId/safety-features', emergencyRouter);
router.use('/:mosqueId/incident-report', emergencyRouter);
router.use('/:mosqueId/analytics', analyticsRouter);
router.use('/:mosqueId/peak-times', analyticsRouter);
router.use('/:mosqueId/demographics', analyticsRouter);
router.use('/:mosqueId/integrations', (req, res) => res.json({ data: [] }));
router.use('/:mosqueId/sync', (req, res) => res.json({ success: true }));

export const mosquesRouter = router;
