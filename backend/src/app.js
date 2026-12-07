import express from "express"
import cors from "cors"
import "dotenv/config"
import cookieParser from "cookie-parser"

const app = express()

app.use(cookieParser())

app.use(cors({
    origin : process.env.CORS_ORIGIN ,
    credentials : true
}))

app.use(express.json(
    { limit : "15kb" }
))

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ShopSphere API is running"
  })
})

import productRoutes from "../src/routes/product.routes.js"
import categoryRoutes from "../src/routes/category.routes.js"
import userRoutes from "../src/routes/user.routes.js"
import { errorMiddleware } from "./middlewares/error.middleware.js"
import orderRoutes from "../src/routes/order.routes.js"


app.use('/api/products',productRoutes)
app.use('/api/categories',categoryRoutes)
app.use('/api/users', userRoutes)
app.use('/api/orders', orderRoutes)


app.use(errorMiddleware)

export {app}