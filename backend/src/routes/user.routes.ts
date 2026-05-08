import express from "express";
import { auth } from "../middlewares/auth.js";
import { getPublishCreation, getUserCreations, toggleLikeCreation } from "../modules/user-controller-module.js";

const userRouter = express.Router();

userRouter.get("/get-user-creations", auth, getUserCreations);
userRouter.get("/get-publish-creations", auth, getPublishCreation);
userRouter.post("/toggle-like-creation", auth, toggleLikeCreation);

export default userRouter;
