import { Router } from "express";
import { 
    createProduct,
    getProductById,
    getProducts,
    deleteProduct,
    updateProduct,
    getRelatedProducts,
    permanentDeleteProduct
 } from "../controllers/product.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = Router()

router.route('/').get(getProducts)
router.route('/:productId/related').get(getRelatedProducts)
router.route('/:productId').get(getProductById)

// admin routes only --> login + admin role required 
router.route('/').post(authMiddleware, adminMiddleware,upload.array("images", 2), createProduct)
router.route('/:productId').patch(authMiddleware, adminMiddleware,upload.array("images", 2), updateProduct)
router.route('/:productId').delete(authMiddleware, adminMiddleware, deleteProduct)
router.route('/:productId/permanent').delete(authMiddleware, adminMiddleware, permanentDeleteProduct)
export default router