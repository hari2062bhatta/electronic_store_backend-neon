import type { Request, RequestHandler, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { type IUser } from "../types/user.types.js";
import appError from "../utils/appError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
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
  res.status(201).json({
    success: true,
    message: "user created successfully",
    data: { fullName, email, contact, address, role },
  });
}

export async function viewUser(req: Request, res: Response) {
  const response = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      fullName: true,
      address: true,
      role: true,
    },
  });
  res.status(200).json({ success: true, data: response });
}

interface ILogin {
  email: string;
  password: string;
}
export async function loginUser(req: Request<{}, {}, ILogin>, res: Response) {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new appError("user not found ", 401);
  }
  const validatePassword = await bcrypt.compareSync(password, user.password);
  if (validatePassword) {
    let access_secret = process.env.ACCESS_SECRET;
    let refresh_secret = process.env.REFRESH_SECRET;
    if (!access_secret || !refresh_secret) {
      throw new appError("secret key not avilable", 500);
    }

    const access_token = jwt.sign(
      { id: user.id, role: user.role },
      access_secret,
      { expiresIn: "1m" },
    );
    const refresh_token = jwt.sign(
      { id: user.id, role: user.role },
      refresh_secret,
      { expiresIn: "7d" },
    );

    res.cookie("access_token", access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 1000,
      sameSite: "lax",
      path: "/",
    });
    res.cookie("refresh_token", refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
      path: "/api/user/refreshtoken",
    });
    return res
      .status(201)
      .json({ success: true, message: "user login successfully" });
  }
  throw new appError("invalid credentials", 401);
}

export async function refreshToken(req: Request, res: Response) {
  const refresh_token = req.cookies?.refresh_token;

  if (!process.env.REFRESH_SECRET || !process.env.ACCESS_SECRET) {
    throw new appError("server misconfiguration", 500);
  }

  if (!refresh_token) {
    throw new appError("token missing", 401);
  }

  let verify_refresh_token: { id: number; role: string };
  try {
    verify_refresh_token = jwt.verify(
      refresh_token,
      process.env.REFRESH_SECRET,
    ) as { id: number; role: string };
  } catch {
    throw new appError("token expired", 401);
  }

  const id = verify_refresh_token.id;
  const role = verify_refresh_token.role;

  const new_token = jwt.sign({ id, role }, process.env.ACCESS_SECRET, {
    expiresIn: "1m",
  });

  res.cookie("access_token", new_token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge:  60 * 1000,
  });

  return res.status(200).json({ success: true, message: "token refreshed" });
}

export async function profile(req: Request, res: Response) {
  try {
    const response = await prisma.user.findUnique({
      where: { id: Number(req.user?.id)},
      select: {
        id: true,
        fullName: true,
        email: true,
        contact:true
      },
    });
    return res.status(200).json({ success: true, data: response });
  } catch (err) {
    console.log(err);
    throw new appError(`{${err}`, 500);
  }
}


export async function logout(req: Request, res: Response) {

  res.clearCookie("access_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  res.clearCookie("refresh_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/user/refreshtoken",
  });

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
}

