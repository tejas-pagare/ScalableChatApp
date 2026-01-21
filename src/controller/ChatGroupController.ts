import type { Request, Response } from "express";
import prisma from "../config/db.config.js";

class ChatGroupController {
    static async createGroup(req:Request, res:Response) {
        const { title,passcode } = req.body;
        const {user} = req;

        try {
            
            await prisma.chatGroup.create({
                data:{
                    title,
                    passcode,
                    user_id: user!.id as number
                }
            });
            return  res.status(201).json({message:"Group created successfully"});
        } catch (error) {
            return res.status(500).json({message:"Internal Server Error"});
        }
    }

    static async getAllGroups(req:Request, res:Response) {
        const user = req.user;
        try {
            const groups = await prisma.chatGroup.findMany({
                where:{
                    user_id: user?.id
                }
            });
            console.log("Fetched Groups from DB:", groups);
            return res.status(200).json({
                data : groups,
                message: "Groups fetched successfully"
            });
        } catch (error) {
            return res.status(500).json({message:"Internal Server Error"});
        }
    }

    static async deleteGroup(req:Request, res:Response) {
        const {id} = req.params;
        const {user} = req;

        try {
            await prisma.chatGroup.deleteMany({
                where:{
                    id: id as string,
                    user_id: user?.id
                }
            });
            return res.status(200).json({message:"Group deleted successfully"});
        } catch (error) {
            return res.status(500).json({message:"Internal Server Error"});
        }
    }

    static async updateGroup(req:Request, res:Response) {
        const {id} = req.params;
        const body = req.body;
        const {user} = req;

        try {
            await prisma.chatGroup.updateMany({
                where:{
                    id: id[0],
                    user_id: user?.id
                },
                data:body
            });
            return res.status(200).json({message:"Group updated successfully"});
        } catch (error) {
            return res.status(500).json({message:"Internal Server Error"});
        }
    }

    static async getGroupById(req:Request, res:Response) {
        const {id} = req.params;
        const {user} = req;

        try {
            const group = await prisma.chatGroup.findFirst({
                where:{
                    id: id[0],
                    user_id: user?.id
                }
            });
            return res.status(200).json({
                data : group,
                message: "Group fetched successfully"
            });
        } catch (error) {
            return res.status(500).json({message:"Internal Server Error"});
        }
    }
}

export default ChatGroupController;