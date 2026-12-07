import Router from "express"
import { 
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
    getMyOrderById,
    cancelMyOrder,
    getOrderById,
    getOrderAnalytics
} from "../controllers/order.controller.js"
import { authMiddleware } from "../middlewares/auth.middleware.js"
import { adminMiddleware } from "../middlewares/admin.middleware.js"

const router = Router()

router.route('/').post(authMiddleware, createOrder)
router.route('/my-orders').get(authMiddleware, getMyOrders)
router.route('/').get(authMiddleware, adminMiddleware, getAllOrders)
router.route('/admin/analytics').get(authMiddleware, adminMiddleware, getOrderAnalytics)
router.route('/:orderId/status').patch(authMiddleware, adminMiddleware, updateOrderStatus)
router.route('/:orderId').get(authMiddleware, getMyOrderById)
router.route("/:orderId/cancel").patch(authMiddleware,cancelMyOrder)
router.route('/admin/:orderId').get(authMiddleware, adminMiddleware, getOrderById)
export default router