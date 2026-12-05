import { Router } from "express";
import { authController } from "./auth.controller";

const authRouter = Router();

authRouter.post("/signup", authController.register);
authRouter.post("/login", authController.login);
authRouter.get("/user/:id", authController.getUser);

export default authRouter;
