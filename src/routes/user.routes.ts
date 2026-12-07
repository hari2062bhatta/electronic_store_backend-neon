import express from "express"
import { creataUser, viewUser } from "../controller/user.controller.js";
const userRouter=express.Router();

userRouter.post("/create",creataUser)
userRouter.get("/view",viewUser)
export default userRouter;