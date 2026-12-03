import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth';
import { amenities, detail, near, postReview, reviews, reviewStatus, rooms, search, shelves } from '../controllers/hotelControllers';

const router = Router();

router.get('/', search);
router.get('/shelves', shelves);
// Before '/:id', so "near" is not read as a hotel id
router.get('/near', near);
router.get('/amenities', amenities);
router.get('/:id', detail);
router.get('/:id/rooms', rooms);
router.get('/:id/reviews', reviews);
router.get('/:id/review-status', requireAuth, requireRole('guest'), reviewStatus);
router.post('/:id/reviews', requireAuth, requireRole('guest'), postReview);

export default router;