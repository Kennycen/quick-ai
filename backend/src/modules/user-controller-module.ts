import type { Request, Response } from "express";
import sql from "../config/db.js";
import type { Creation } from "../types/creation.js";

export const getUserCreations = async (req: Request, res: Response) => {
  try {
    const { userId } = req.auth();
    const creations =
      await sql`SELECT * FROM creations WHERE user_id = ${userId} ORDER BY created_at DESC`;
    res.status(200).json({ success: true, creations });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
};

export const getPublishCreation = async (req: Request, res: Response) => {
  try {
    const creations =
      await sql`SELECT * FROM creations WHERE publish = true ORDER BY created_at DESC`;
    res.status(200).json({ success: true, creations });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
};

export const toggleLikeCreation = async (req: Request, res: Response) => {
    try {
        const { userId } = req.auth();
        const { id } = req.body;

        const [creation] =
          (await sql`SELECT * FROM creations WHERE id = ${id}`) as Creation[];

        if (!creation) {
            return res.status(404).json({success: false, message: "Creation not found"});
        }

        const userIdStr = userId.toString();
        const isLiked = creation.likes.includes(userIdStr);

        const updatedLikes: string[] = isLiked
          ? creation.likes.filter((user) => user !== userIdStr)
          : [...creation.likes, userIdStr];

        const message = isLiked ? "Creation Unliked" : "Creation Liked";
        const formattedArray = `{${updatedLikes.join(",")}}`;

        await sql`UPDATE creations SET likes = ${formattedArray}::text[] WHERE id = ${id}`;

        res.status(200).json({ success: true, message });
    } catch (error) {
        res
          .status(500)
          .json({ success: false, message: (error as Error).message });
    }
};
