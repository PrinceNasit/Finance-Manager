import { NextFunction, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prismaClient = new PrismaClient();

const transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: Number(process.env.MAILTRAP_PORT),
  auth: {
    user: process.env.MAILTRAP_AUTH_USER,
    pass: process.env.MAILTRAP_AUTH_PASSWORD
  }
});

const registerData = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(4),
});

const LoginData = z.object({
  email: z.string().email(),
  password: z.string().min(4),
});

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    registerData.parse(req.body);
    const { email, password, name } = req.body;
    const user = await prismaClient.user.findFirst({ where: { email } });
    if (user) {
      res.status(400).send({ message: "User already exists" });
    } else {
      const hashedPassword = await bcrypt.hash(
        password,
        Number(process.env.SALT)
      );
      const token = jwt.sign({ name, email }, String(process.env.SECRET_KEY), {
        expiresIn: "2d",
      });
      const link = `${process.env.CLIENT_URL}/verify?token=${token}`;
      const mailOptions = {
        from: "Logo Financial - finance@logo.com",
        to: email,
        subject: "Verification Link",
        text: `
          Hello,
      
          Thank you for registering with Logo Financial. To complete the registration process and verify your account, please follow the link below:
      
          Verify Account to Login:
          ${link}

      
          Best regards,
          Logo Financial Team
        `,
        html: `
          <p>Hello,</p>
          <p>Thank you for registering with <strong>Logo Financial</strong>. To complete the registration process and verify your account, click the link below:</p>
          <p><strong><a href="${link}" style="color: #007BFF;">Click here to verify your account</a></strong></p>
          <p>Best regards,</p>
          <p>The Logo Financial Team</p>
        `,
      };

      const info = await transporter.sendMail(mailOptions);
      const newUser = await prismaClient.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          isVerified: false,
        },
      });
      res.status(200).send({
        success: true,
        message: "Registration Successful. Please verify your email.",
        user: newUser,
        token
      });
    }
  } catch (err: any) {
    res.status(500).send({ message: err.message });
  }
};

export const Login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    LoginData.parse(req.body);
    const { email, password } = req.body;
    const user = await prismaClient.user.findFirst({ where: { email } });
    if (!user) {
      res.status(400).send({ message: "User not found!!" });
    } else {
      if (!user.isVerified) {
        res.status(400).send({
          message: "User not Verified...Please Verify with received Link!",
        });
      } else {
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          res.status(400).send({ message: "Invalid password" });
        } else {
          const token = jwt.sign(
            { name: user.name, email },
            String(process.env.SECRET_KEY),
            {
              expiresIn: "2d",
            }
          );
          res.status(200).send({
            success: true,
            user,
            token,
            message: "User Logged In Successfully",
          });
        }
      }
    }
  } catch (err: any) {
    res.status(500).send({ message: err.message });
  }
};

export const verifyUser = async (req: Request, res: Response) => {
  try {
    const token = req.query.token;
    const { name, email } = jwt.verify(
      String(token),
      String(process.env.SECRET_KEY)
    ) as { email: String; name: String };
    const user = await prismaClient.user.findFirst({
      where: { email: String(email) },
    });
    if (!user) {
      res.status(400).send({ message: "User not found!!!" });
    } else {
      if (user.isVerified) {
        res.status(400).send({
          message: "User already verified...Please Login to continue!",
          verified: true,
        });
      } else {
        await prismaClient.user.update({
          where: { email: String(email) },
          data: {
            isVerified: true,
          },
        });
        res.status(200).send({
          success: true,
          token,
          user: await prismaClient.user.findFirst({
            where: { email: String(email) },
          }),
          message: "User Verified Successfully!",
        });
      }
    }
  } catch (err: any) {
    res.status(500).send({ message: err.message });
  }
};

export const sendLinkAgain = async (req: Request, res: Response) => {
  try {
    const token = req.query.token;
    const { name, email } = jwt.verify(
      String(token),
      String(process.env.SECRET_KEY)
    ) as { email: String; name: String };
    const user = await prismaClient.user.findFirst({
      where: { email: String(email) },
    });
    if (!user) {
      res.status(400).send({ message: "User not found!!!" });
    } else {
      const link = `${process.env.CLIENT_URL}/verify?token=${token}`;
      const mailOptions = {
        from: "Logo Financial - finance@logo.com",
        to: String(email),
        subject: "Verification Link",
        text: `
          Hello,
      
          Thank you for registering with Logo Financial. To complete the registration process and verify your account, please follow the link below:
      
          Verify Account to Login:
          ${link}

      
          Best regards,
          Logo Financial Team
        `,
        html: `
          <p>Hello,</p>
          <p>Thank you for registering with <strong>Logo Financial</strong>. To complete the registration process and verify your account, click the link below:</p>
          <p><strong><a href="${link}" style="color: #007BFF;">Click here to verify your account</a></strong></p>
          <p>Best regards,</p>
          <p>The Logo Financial Team</p>
        `,
      };

      await transporter.sendMail(mailOptions);
      res.status(200).send({
        success: true,
        token,
        message: "Link Send to Registered Mail Id. Verify It!",
      });
    }
  } catch (err: any) {
    res.status(500).send({ message: err.message });
  }
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const email = req.user?.email;
    const user = await prismaClient.user.findFirst({
      where: { email: String(email) },
    });
    if (!user) {
      res.status(400).send({ message: "User not found!!!" });
    } else {
      res.status(200).send({
        success: true,
        user,
        message: "User Found Successfully!",
      });
    }
  } catch (err: any) {
    res.status(500).send({ message: err.message });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prismaClient.user.findMany({
      select: {
        id: true,
        name: true,
      },
    });
    res.status(200).send({
      success: true,
      users,
      message: "Users Found Successfully!",
    });
  } catch (err: any) {
    res.status(500).send({ message: err.message });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId;
    const user = await prismaClient.user.findFirst({
      where: { id: Number(userId) },
    });
    if (!user?.isVerified) {
      res.status(400).send({
        message: "User already verified...Please Login to continue!",
        verified: true,
      });
      return;
    } else {
      const token = jwt.sign(
        { name: user.name, email: user.email },
        String(process.env.SECRET_KEY),
        {
          expiresIn: "2d",
        }
      );
      res.status(200).send({
        success: true,
        token,
        user,
      });
    }
  } catch (err: any) {
    console.log(err);
    res.status(500).send({ message: err.message });
  }
};
