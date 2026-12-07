import type {Request,Response, NextFunction } from "express";
import appError from "../utils/appError.js";


const globalErrorHandling=(error:Error,req:Request,res:Response,next:NextFunction)=>{

    const statusCode= error instanceof appError  ? error.statusCode : 500 
    res.status(statusCode).json({
        success:false,
        message:error.message || "internal server error "
    })

}

export default globalErrorHandling;