const router = require('express').Router();
const { protect } = require('../middleware/authMiddleware');
const controller = require('../controllers/productController');
router.use(protect);
router.route('/').get(controller.getProducts).post(controller.createProduct);
router.post('/sync', controller.syncProducts);
router.route('/:id').get(controller.getProduct).put(controller.updateProduct);
router.patch('/:id/stock', controller.updateStock);
module.exports = router;
