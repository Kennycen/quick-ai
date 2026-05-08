declare namespace Express {
  interface Request {
    free_usage?: number;
    plan?: "premium" | "free";
    auth: () => { userId: string };
  }
}
