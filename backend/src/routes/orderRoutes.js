const router = require('express').Router();
const { protect } = require('../middleware/authMiddleware');
const controller = require('../controllers/orderController');
router.use(protect);
router.route('/').get(controller.getOrders).post(controller.createOrder);
router.get('/:id', controller.getOrder);
router.patch('/:id/status', controller.updateOrderStatus);

module.exports = router;
