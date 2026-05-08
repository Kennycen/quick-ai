import express from "express";
import cors from "cors";
import "dotenv/config";
import connectCloudinary from "./config/cloudinary.js";
import { checkDBConnection } from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import userRouter from "./routes/user.routes.js";
import aiRouter from "./routes/ai.routes.js";
import { apiAuth } from "./middlewares/apiAuth.js";

const app = express();

await connectCloudinary();
await checkDBConnection();

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Backend is LIVE!!");
});

app.use("/api/user", apiAuth, userRouter);
app.use("/api/ai", apiAuth, aiRouter);

app.listen(PORT, () => {
  console.log(`Backend is running on ${PORT}`);
});
