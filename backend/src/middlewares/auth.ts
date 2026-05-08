import type { NextFunction, Request, Response } from "express";
import { clerkClient, getAuth } from "@clerk/express";

// Middleware to check userId and hasPremiumPlan
export const auth = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { userId, has } = getAuth(req);

    if (!userId) {
      res.status(401).json({ success: false, message: "Unauthorized" });
      return;
    }

    const hasPremiumPlan = has({ plan: "premium" });
    const user = await clerkClient.users.getUser(userId!);

    if (hasPremiumPlan && user.privateMetadata.free_usage) {
      req.free_usage = user.privateMetadata.free_usage as number;
    } else {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: { free_usage: 0 },
      });
      req.free_usage = 0;
    }

    req.plan = hasPremiumPlan ? "premium" : "free";
    next();
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
};
