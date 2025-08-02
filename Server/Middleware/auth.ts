import { NextFunction, Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
import jwt from "jsonwebtoken";

declare module "express-serve-static-core" {
  interface Request {
    user?: { email: string; name: string } | JwtPayload;
  }
}

export const isAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.header("Authorization");
    
  try {
    if (!token) {
      res.status(401).send({ message: "Access Denied" });
    } else {
      const verified = jwt.verify(token, String(process.env.SECRET_KEY));
      req.user = verified as { email: string; name: string };
      next();
    }
  } catch (err) {
    res.status(400).send({ message: "Invalid Token" });
  }
};
