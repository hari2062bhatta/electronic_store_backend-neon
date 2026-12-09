import express from "express"
import { creataUser, loginUser, logout, profile, refreshToken, viewUser } from "../controller/user.controller.js";
import authMiddleware from "../middleware/authMiddlewares.js";

const userRouter=express.Router();

userRouter.post("/create",creataUser)
userRouter.post("/login",loginUser)
userRouter.post("/refreshtoken",refreshToken)
userRouter.get("/view", viewUser)
userRouter.get("/profile",authMiddleware,profile)
userRouter.post("/logout",authMiddleware,logout)
export default userRouter;