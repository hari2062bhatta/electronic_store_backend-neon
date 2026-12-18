import express from "express"
import { createOrder } from "../controller/payment.controllers.js"
import authMiddleware from "../middleware/authMiddlewares.js"

const paymentRouter=express.Router()

paymentRouter.post("/createorder",authMiddleware, createOrder)

export default paymentRouter