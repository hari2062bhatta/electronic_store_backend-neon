import type { Response,Request } from "express"
import {prisma} from "../lib/prisma.js"
interface Cart{
    productId:number,
    qty:number,
    price :number
   
}
interface CreateOrderTypes{
    cart:Cart[]
}
export const createOrder = async (
  req: Request<{}, {}, CreateOrderTypes>,
  res: Response
) => {
  const cart = req.body.cart;
   console.log(cart)
 try{
   const response = await prisma.order.create({
    data: {
      userId: Number(req.user?.id),
      items: {
        create: cart.map((item) => ({
          productId: item.productId,
          price: item.price,
          qty: item.qty
        }))
      }
    },
    include: {
      items: true
    }
  });

  res.status(201).json({
    success:true,
    message: "Order created successfully",
    order: response
  });

 }
 catch(err){
  console.log(err)

 }
};



export const createPayment=async(req:Request,res:Response)=>{

  

    
}