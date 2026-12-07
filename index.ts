import express from "express"
import dotenv from "dotenv"
import { prisma } from "./src/lib/prisma.js"
dotenv.config()
const App=express()
App.post("/create",async(req,res)=>{
   const {fullName, email,password,contact,address,role}=req.body
      try{
        const response=await prisma.user.create({data:{
           fullName:"hari",
           email:"hari@gmail.com",
           password:"12345",
           contact:"90572098",
           address:"chitwan",
           role:"User"
        }})
            console.log(response)
            res.status(201).json({success:true,message:response})
    }
    catch(err){
        console.log(err)

    }

})
App.listen(process.env.PORT,()=>{
    console.log("server has started and working  ")
})