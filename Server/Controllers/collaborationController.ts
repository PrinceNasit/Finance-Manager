import { NextFunction, Request, Response } from "express";
import nodemailer from "nodemailer";
import { PrismaClient } from "@prisma/client";
import { changeAccountBalance } from "./transactionController";
import { currencyData } from "../currencyData";
import axios from "axios";

const prismaClient = new PrismaClient();

const transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: Number(process.env.MAILTRAP_PORT),
  auth: {
    user: process.env.MAILTRAP_AUTH_USER,
    pass: process.env.MAILTRAP_AUTH_PASSWORD
  }
});

export const addCollaboration = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const response = await prismaClient.family.create({ data });

    await prismaClient.familyMember.create({
      data: {
        userId: data.createdBy,
        familyId: response.id,
        status: "approved",
        role: "admin",
      },
    });
    res.status(200).send({
      success: true,
      message: "Group Created Successfully.",
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const getCollaboration = async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId;
    const userFamilyIds = await prismaClient.familyMember.findMany({
      where: {
        userId: Number(userId),
        status: "approved",
      },
      select: {
        familyId: true,
      },
    });
    const familyIds = userFamilyIds.map((fm) => fm.familyId);
    const collaborations = await prismaClient.family.findMany({
      where: {
        id: { in: familyIds },
      },
      include: {
        created_by: true,
      },
    });

    res.status(200).send({
      success: true,
      collaborations,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const getAvailableUsers = async (req: Request, res: Response) => {
  try {
    const usersWithoutFamily = await prismaClient.user.findMany({
      where: {
        AND: [
          {
            familyMembers: {
              none: {},
            },
          },
          {
            familiesCreated: {
              none: {},
            },
          },
        ],
      },
    });

    res.status(200).send({
      success: true,
      users: usersWithoutFamily,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const addMembers = async (req: Request, res: Response) => {
  try {
    const userIds = req.body.userIds;
    const familyId = req.body.familyId;
    const family = await prismaClient.family.findUnique({
      where: { id: Number(familyId) },
      include: { created_by: true },
    });

    if (!family) {
      res.status(404).json({ success: false, message: "Family not found" });
      return;
    }

    const users = await prismaClient.user.findMany({
      where: { id: { in: userIds } },
      select: { id: true, email: true },
    });

    await Promise.all(
      users.map(async (user) => {
        const inviteLink = `${process.env.CLIENT_URL}/invite?userId=${user.id}&familyId=${familyId}`;

        await prismaClient.familyMember.create({
          data: {
            userId: user.id,
            familyId: Number(familyId),
            role: "member",
          },
        });

        await sendInviteEmail(user.email, family, inviteLink);
      })
    );
    res.status(200).send({
      success: true,
      message: "Invite Link has been Sent to Users.",
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const getCollaborationById = async (req: Request, res: Response) => {
  try {
    const familyId = req.query.familyId;
    const userId = req.query.userId;
    const collaboration = await prismaClient.family.findFirst({
      where: {
        id: Number(familyId),
      },
      include: {
        created_by: true,
      },
    });
    const member = await prismaClient.familyMember.findFirst({
      where: {
        familyId: Number(familyId),
        userId: Number(userId),
      },
      select: {
        status: true,
      },
    });
    const familyMembers = await prismaClient.familyMember.findMany({
      where: {
        familyId: Number(familyId),
        status: "approved",
        role: "member",
      },
    });
    if (!member) {
      res
        .status(200)
        .send({ message: "Member not found", status: "not found", success:true });
      return;
    }
    res.status(200).send({
      success: true,
      collaboration: { ...collaboration, members: familyMembers.length },
      status: member?.status,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const responseInvite = async (req: Request, res: Response) => {
  try {
    const { familyId, userId, accept } = req.body;
    const status = accept === true ? "approved" : "rejected";
    const response = await prismaClient.familyMember.updateMany({
      where: {
        familyId: Number(familyId),
        userId: Number(userId),
      },
      data: {
        status,
      },
    });
    if (status === "rejected") {
      await prismaClient.familyMember.deleteMany({
        where: {
          familyId: Number(familyId),
          userId: Number(userId),
        },
      });
    }
    const family = await prismaClient.family.findUnique({ where: { id: Number(familyId) } });
    const user = await prismaClient.user.findUnique({ where: { id: Number(userId) } });

    if (!family || !user) {
     res.status(404).json({ success: false, message: "Family or user not found." });
     return;
    }
   
    const notificationMessage = `${user.name} has ${status==="approved"?"accepted":"rejected"} the invitation to join ${family.name}.`;

    const notification = await prismaClient.notification.create({
      data: {
        userId: family.createdBy, 
        message: notificationMessage,
        type: status === "approved" ? "success" : "warning",
        isRead: false,
      },
    });

    res.status(200).send({
      success: true,
      message: "Invite status updated..",
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const getFamilyGroupMembers = async (req: Request, res: Response) => {
  try {
    const familyId = req.query.familyId;
    const familyMembers = await prismaClient.familyMember.findMany({
      where: {
        familyId: Number(familyId),
        status: "approved",
        role: "member",
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
    res.status(200).send({
      success: true,
      familyMembers,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const addUserThreshold = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const response = await prismaClient.expenseLimit.create({
      data,
    });
    res.status(200).send({
      success: true,
      message: "Threshold Added Successfully.",
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const getUserThresholds = async (req: Request, res: Response) => {
  try {
    const { userId, familyId } = req.query;
    const thresholds = await prismaClient.expenseLimit.findMany({
      where: {
        userId: Number(userId),
        familyId: Number(familyId),
      },
      include: {
        user: { select: { id: true, name: true } },
        family: { select: { id: true, name: true } },
      },
    });
    res.status(200).send({
      success: true,
      thresholds,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const getApprovalRequests = async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId;

    const requests = await prismaClient.expenseRequest.findMany({
      where: {
        OR: [{ ApproverId: Number(userId) }, { userId: Number(userId) }],
      },
      include: {
        transaction: {
          select: { category: true, amount: true },
        },
        user: {
          select: { id: true, name: true },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    // Count the number of pending requests for the user
    const pendingCount = await prismaClient.expenseRequest.aggregate({
      _count: {
        id: true,
      },
      where: {
        ApproverId: Number(userId),
        status: "pending",
      },
    });
    res.status(200).send({
      success: true,
      pendingRequestCount: pendingCount._count.id,
      requests,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const responseRequests = async (req: Request, res: Response) => {
  try {
    const { requestId, userId, accept, reason, category, amount } = req.body;
    const status = accept === true ? "approved" : "rejected";
    if (status === "approved") {
      const request = await prismaClient.expenseRequest.findUnique({
        where: {
          id: Number(requestId),
        },
        include: {
          transaction: true,
        },
      });
      // const currencyRateData = currencyData;
      const currencyRateData = await axios.get(
        `https://v6.exchangerate-api.com/v6/${process.env.CURRENCY_CONVERTER_API_KEY}/latest/${request?.transaction.currency}`
      );
      await changeAccountBalance(
        Number(request?.transaction?.accountId),
        String(request?.transaction.currency),
        String(request?.transaction.type),
        amount,
        currencyRateData.data
      );
    }
    const response = await prismaClient.expenseRequest.updateMany({
      where: {
        id: Number(requestId),
      },
      data: {
        status,
        reason,
      },
    });
    const thisUser = await prismaClient.user.findFirst({
      where: {
        id: Number(userId),
      },
    });
    let body =
      status === "approved"
        ? getApprovalEmail(String(thisUser?.name), category, amount)
        : getRejectionEmail(String(thisUser?.name), category, amount, reason);
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: thisUser?.email,
      subject: `Transaction Request ${status}!`,
      html: body,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).send({
      success: true,
      message: `Request ${status} successfully..`,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

const sendInviteEmail = async (
  email: string,
  family: any,
  inviteLink: string
) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: `You're invited to join the ${family.name} group!`,
    html: `
      <h2>Join the Family Group: ${family.name}</h2>
      <p><strong>Created by:</strong> ${family.created_by.name} (${family.created_by.email})</p>
      <p>Click the button below to accept the invitation:</p>
      <a href="${inviteLink}" style="display: inline-block; background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Accept Invitation</a>
      <p>If the button doesn't work, you can use this link: <br> <a href="${inviteLink}">${inviteLink}</a></p>
      <p>The link will expire in 7 days.</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export const getApprovalEmail = (
  userName: string,
  category: string,
  amount: number
) => `
  <html>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #2D89FF;">Transaction Approved ✅</h2>
      <p>Dear ${userName},</p>
      <p>We are pleased to inform you that your request for the following transaction has been <b style="color: green;">APPROVED</b>:</p>
      
      <div style="background: #F3F4F6; padding: 10px; border-radius: 5px; width: fit-content;">
        <p><b>Category:</b> ${category}</p>
        <p><b>Amount:</b> $${amount}</p>
      </div>

      <p>You may now proceed as necessary. If you have any questions, feel free to reach out.</p>

      <p>Best regards,</p>
      <p><b>Your Finance Team</b></p>
    </body>
  </html>
`;
export const getRejectionEmail = (
  userName: string,
  category: string,
  amount: number,
  reason: string
) => `
  <html>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #FF3B30;">Transaction Rejected ❌</h2>
      <p>Dear ${userName},</p>
      <p>We regret to inform you that your request for the following transaction has been <b style="color: red;">REJECTED</b>:</p>
      
      <div style="background: #F3F4F6; padding: 10px; border-radius: 5px; width: fit-content;">
        <p><b>Category:</b> ${category}</p>
        <p><b>Amount:</b> $${amount}</p>
      </div>

      <p><b>Reason:</b> ${reason || "No specific reason provided."}</p>

      <p>If you have any questions or would like to discuss this further, please contact us.</p>

      <p>Best regards,</p>
      <p><b>Your Finance Team</b></p>
    </body>
  </html>
`;
