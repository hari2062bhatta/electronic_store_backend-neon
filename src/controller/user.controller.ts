import type { Request, RequestHandler, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { type IUser } from "../types/user.types.js";
import appError from "../utils/appError.js";
import bcrypt from "bcrypt";
export async function creataUser(req: Request<{}, {}, IUser>, res: Response) {
  const { fullName, email, password, contact, address, role } = req.body;

  const isUser = await prisma.user.findUnique({ where: { email } });
  if (isUser) {
    throw new appError("user already exist", 409);
  }
  const hashPassword = await bcrypt.hashSync(password, 10);
  const response = await prisma.user.create({
    data: {
      fullName,
      email,
      password: hashPassword,
      contact,
      address,
      role,
    },
  });
  res
    .status(201)
    .json({
      success: true,
      message: "user created successfully",
      data: { fullName, email, contact, address, role },
    });
}

export async function viewUser(req:Request,res:Response){

    const response=await prisma.user.findMany({select:{
        email:true,
        fullName:true,
        address:true,
        role:true
    }});
    res.status(200).json({success:true,data:response})
    
}
