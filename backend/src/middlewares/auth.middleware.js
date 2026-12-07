import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js"; 
import { AsyncHandler } from "../middlewares/AsyncHandler.middleware.js";
import { ApiError } from "../utils/ApiError.js";

export const authMiddleware = AsyncHandler(async (req, res, next) => {
    
    const token = req.cookies?.accessToken

    if (!token) {
        throw new ApiError(401, "Unauthorized request: No token provided")
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findById(decodedToken.userId).select("-passwordHash")

    if (!user) {
        throw new ApiError(401, "Invalid token: User no longer exists")
    }

    req.user = user
    next()
})