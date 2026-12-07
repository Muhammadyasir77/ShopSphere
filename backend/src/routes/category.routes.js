import { Router } from "express";
import { createCategory, 
    readAllCategories, 
    readCategory, 
    deleteCategory,
    updateCategory
 } from "../controllers/category.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";

const router = Router()

router.route('/').get(readAllCategories)
router.route('/:category').get(readCategory)

router.route('/').post(authMiddleware, adminMiddleware, createCategory)
router.route('/:id').patch(authMiddleware, adminMiddleware, updateCategory)
router.route('/:id').delete(authMiddleware, adminMiddleware, deleteCategory)

export default router