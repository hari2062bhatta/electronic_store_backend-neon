import { prisma } from "../lib/prisma.js";
import type { Request, Response } from "express-serve-static-core";
import appError from "../utils/appError.js";

export const addCart = async (
  req: Request<{ product_id: string }>,
  res: Response,
) => {
  if (!req.user?.id) {
    throw new appError("Please login first", 401);
  }

  const product_id = Number(req.params.product_id);

  if (!Number.isInteger(product_id) || product_id <= 0) {
    throw new appError("Invalid product ID", 400);
  }

  // Check whether product exists
  const product = await prisma.product.findUnique({
    where: { id: product_id },
  });

  if (!product) {
    throw new appError("Product not found", 404);
  }

  // Check whether product is already in this user's cart
  const isAlready = await prisma.cart.findUnique({
    where: {
      userId_p_id: {
        userId: Number(req.user.id),
        p_id: product_id,
      },
    },
  });

  if (isAlready) {
    throw new appError("Product already added to cart", 409);
  }

  const newCart = await prisma.cart.create({
    data: {
      userId: Number(req.user.id),
      p_id: product_id,
    },
  });

  res.status(201).json({
    success: true,
    data: newCart,
  });
};



export const updateCart = async (
  req: Request<{ id: string; type:"increment"|"decrement"}>,
  res: Response
) => {
  const { id, type } = req.params;

  if (!req.user?.id) {
    throw new appError("Please login first", 401);
  }

  const cartId = Number(id);

  if (!Number.isInteger(cartId) || cartId <= 0 ||
      (type !== "increment" && type !== "decrement")) {
    throw new appError("Invalid request", 400);
  }

  // Find cart belonging to logged-in user
  const findCart = await prisma.cart.findFirst({
    where: {
      id:cartId,
      userId: Number(req?.user?.id)
    }
  });

  if (!findCart) {
    throw new appError("Cart not found", 404);
  }

  if (type === "increment") {

    const product = await prisma.product.findUnique({
      where: {
        id: findCart.p_id,
      }
    });

    if (!product || findCart.qty >= product.stock) {
      throw new appError("Maximum available stock reached", 400);
    }

    const response = await prisma.cart.update({
      where: { id: cartId },
      data: {
        qty: { increment: 1 }
      }
    });

    return res.status(200).json({
      success: true,
      message: "Product quantity increased",
      data: response
    });
  }

  if (type === "decrement") {

    if (findCart.qty <= 1) {
      throw new appError("Cannot decrease quantity below 1", 400);
    }

    const response = await prisma.cart.update({
      where: { id: cartId,userId:Number(req.user.id) },
      data: {
        qty: { decrement: 1 }
      }
    });

    return res.status(200).json({
      success: true,
      message: "Product quantity decreased",
      data: response
    });
  }
};



export const removeCart = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  if (!req.user?.id) {
    throw new appError("Please login first", 401);
  }

  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new appError("Invalid cart ID", 400);
  }

  const findCart = await prisma.cart.findFirst({
    where: {
      id,
      userId: Number(req.user.id)
    }
  });

  if (!findCart) {
    throw new appError("Cart not found", 404);
  }

  await prisma.cart.delete({
    where: { id ,userId:Number(req.user?.id)}
  });

  return res.status(200).json({
    success: true,
    message: "Cart removed successfully"
  });
};


export const viewCart=async(req:Request,res:Response)=>{

    const response=await prisma.cart.findMany({where:{userId:Number(req.user?.id)},include:{product:true}})
    res.status(200).json({success:true,data:response})
}