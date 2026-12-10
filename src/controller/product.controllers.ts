import {prisma} from "../lib/prisma.js"
import type   {NextFunction, Request,Response} from "express"
import appError from "../utils/appError.js"

interface IAddProduct{
    product_name:string,
    price:string,
    stock?:string,
    discount?:string
    category:string,
    description:string,
    brand:string

    
}
export async function  addProduct(req:Request<{},{},IAddProduct>,res:Response){
const {product_name,brand,stock,category,description,price,discount}=req.body
 
      try{
       const response = await prisma.product.create({
  data: {
    product_name,
    brand,
    category,
    discreption:description,
    price: Number(price),
    stock: Number(stock),
    discount: Number(discount),
    img: req.file?.path??null
  }
});
   res.status(201).json({success:true,message:"product added successfully"})


      }
      catch(err){
   throw new appError(`${err}`,500)

      }

}

export async function viewProduct(req:Request,res:Response,next:NextFunction){

   try{
      const response=await prisma.product.findMany()
      res.status(200).json({success:true,data:response})

   }
   catch(err){
         throw new appError("internal server error ",500)
   }


}

