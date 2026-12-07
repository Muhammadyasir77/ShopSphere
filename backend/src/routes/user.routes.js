import Router from "express"
import {loginUser, registerUser, getCurrentUser,logoutUser, getAllUsers} from "../controllers/user.controller.js"
import { authMiddleware } from "../middlewares/auth.middleware.js"
import {adminMiddleware} from "../middlewares/admin.middleware.js"
const router = Router()

router.route('/register').post(registerUser)
router.route('/login').post(loginUser)
router.route('/current-user').get(authMiddleware, getCurrentUser)
router.route('/logout').post(authMiddleware, logoutUser)
router.route('/').get(authMiddleware, adminMiddleware, getAllUsers)


export default router