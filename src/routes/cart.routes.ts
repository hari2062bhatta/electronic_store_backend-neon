import express from "express"
import authMiddleware from "../middleware/authMiddlewares.js";
import { addCart, removeCart, updateCart, viewCart } from "../controller/cart.controllers.js";

const cartRouter=express.Router()

cartRouter.post("/addcart/:product_id",authMiddleware,addCart)
cartRouter.put("/update/:id/:type",authMiddleware,updateCart)
cartRouter.delete("/deletecart/:id",authMiddleware,removeCart)
cartRouter.get("/viewcart",authMiddleware,viewCart)



export default cartRouter;