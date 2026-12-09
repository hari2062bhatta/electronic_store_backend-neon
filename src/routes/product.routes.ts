import express from "express"
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddlewares.js";
import { addProduct } from "../controller/product.controllers.js";

const productRouter=express.Router();
 productRouter.post("/create",upload.single("image"),addProduct)

export default productRouter;