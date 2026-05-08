import { getAuth } from "@clerk/express";
import type { NextFunction, Request, Response } from "express";

export const apiAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { userId } = getAuth(req);

  if (!userId) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  next();
};
