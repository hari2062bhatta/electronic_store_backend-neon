import express from "express"
import dotenv from "dotenv"
import { prisma } from "./src/lib/prisma.js"
import userRouter from "./src/routes/user.routes.js"
import globalErrorHandling from "./src/middleware/globalErrorHandling.js"
import cors from 'cors'
import cookie_parser from "cookie-parser"
dotenv.config()
const App=express()

App.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
App.use(cookie_parser())
App.use(express.json())
App.use("/api/user",userRouter)

App.use(globalErrorHandling)


App.listen(process.env.PORT,()=>{
    console.log("server has started and working  ")
})