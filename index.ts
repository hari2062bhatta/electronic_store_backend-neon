import express from "express"
import dotenv from "dotenv"
import { prisma } from "./src/lib/prisma.js"
import userRouter from "./src/routes/user.routes.js"
import globalErrorHandling from "./src/middleware/globalErrorHandling.js"
import cors from 'cors'
import cookie_parser from "cookie-parser"
import productRouter from "./src/routes/product.routes.js"
import cartRouter from "./src/routes/cart.routes.js"
import paymentRouter from "./src/routes/payment.routes.js"
dotenv.config()
const App=express()

App.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
App.use(cookie_parser())
App.use(express.json())
App.use("/api/user",userRouter)
App.use("/api/product",productRouter)
App.use("/api/cart",cartRouter)
App.use("/api/order",paymentRouter)
App.get("/test",(req,res)=>{
    res.send("test api ")
})

App.use(globalErrorHandling)


App.listen(process.env.PORT||5000,()=>{
    console.log("server has started and working  ")
})