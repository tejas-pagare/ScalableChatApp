import type { Request, Response } from "express";
import prisma from "../config/db.config.js";
import  jwt from "jsonwebtoken";
 interface LoginBody {
  name: string;
  email: string;
  oauthId: string;
  provider: string;
  image: string;
    
 }
class AuthController {
    static async login(req:Request, res:Response) {
        try {
            const body : LoginBody  = req.body;
            let findUser = await prisma.user.findUnique({
                where: {
                    email: body.email
                }
            })
            if(!findUser){
                findUser = await prisma.user.create({
                    data:req.body
                })
            }
            /**
             * pls fix the jwt.sign not a function error
             * 
             */
            
            const token = jwt.sign({ email: body.email ,name: body.name,id: findUser.id}, process.env.JWT_SECRET as string, { expiresIn: '7d' });
            // why is the Bearer needed here? - it is a convention to indicate that the token is a bearer token

            return res.status(200).json({ 
                message: "Login successful",
                user :{
                    ...findUser,
                    token : `Bearer ${token}`
                } 
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}

export default AuthController;