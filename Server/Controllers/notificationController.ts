import { NextFunction, Request, Response } from "express";
import { Prisma, PrismaClient } from "@prisma/client";

const prismaClient = new PrismaClient();

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId;

    const notifications = await prismaClient.notification.findMany({
      where: {
        userId: Number(userId),
      },
      include: {
        user: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const notificationsCount = await prismaClient.notification.count({
      where: {
        userId: Number(userId),
        isRead:false
      },
    });
    res.status(200).send({
      success: true,
      notifications,
      notificationsCount
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const readNotification = async (req: Request, res: Response) => {
  try {
    const id = req.body.id;
    const read = req.body.read;

    const notifications = await prismaClient.notification.update({
      where: {
        id: Number(id),
      },
      data: {
        isRead: Boolean(read),
      },
    });
    res.status(200).send({
      success: true,
      notifications,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};
