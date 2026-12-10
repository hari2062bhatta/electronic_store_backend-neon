import express from "express"
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddlewares.js";
import { addProduct, viewProduct } from "../controller/product.controllers.js";

const productRouter=express.Router();
 productRouter.post("/create",upload.single("image"),addProduct)
 productRouter.get("/view",viewProduct)

export default productRouter;