/**
 * Category Routes
 * Defines all category endpoints
 * @module routes/categoryRoutes
 */

const express = require('express');
const categoryController = require('../controllers/categoryController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validate } = require('../middlewares/validationMiddleware');
const {
  createCategorySchema,
  updateCategorySchema
} = require('../validators/categoryValidator');
const { ROLES } = require('../constants/roleConstants');

const router = express.Router();

// Public routes
router.get('/active', categoryController.getActiveCategories);
router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);

// Admin routes
router.post(
  '/',
  authenticate,
  authorize(ROLES.ADMIN),
  validate(createCategorySchema),
  categoryController.createCategory
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  validate(updateCategorySchema),
  categoryController.updateCategory
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  categoryController.deleteCategory
);

module.exports = router;