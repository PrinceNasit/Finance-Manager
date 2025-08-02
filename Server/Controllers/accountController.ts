import { NextFunction, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prismaClient = new PrismaClient();
export const addAccount = async (req: Request, res: Response) => {
    try {
        const data = req.body;
        const newAccount = await prismaClient.account.create({
            data,
        });
        res.status(201).json({newAccount,success:true,message:"Account created successfully"});
    } catch (error:any) {
        console.log(error);
        res.status(409).json({ message: error.message });
    }
}

export const getAccounts = async (req: Request, res: Response) => {
    try {
        const userId = Number(req.query.userId);
        const accounts = await prismaClient.account.findMany({
            where: { userId }
        });
        res.status(200).json({accounts,success:true});
    } catch (error:any) {
        console.log(error);
        res.status(409).json({ message: error.message });
    }
}