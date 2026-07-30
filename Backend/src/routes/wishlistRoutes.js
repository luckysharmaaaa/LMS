/**
 * Wishlist Routes
 * Defines all wishlist endpoints
 * @module routes/wishlistRoutes
 */

const express = require('express');
const wishlistController = require('../controllers/wishlistController');
const { authenticate } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const { addToWishlistSchema } = require('../validators/wishlistValidator');

const router = express.Router();

// Protected routes
router.get('/', authenticate, wishlistController.getWishlist);

router.post(
  '/',
  authenticate,
  validate(addToWishlistSchema),
  wishlistController.addToWishlist
);

router.delete('/:courseId', authenticate, wishlistController.removeFromWishlist);

router.get(
  '/check/:courseId',
  authenticate,
  wishlistController.checkWishlist
);

module.exports = router;