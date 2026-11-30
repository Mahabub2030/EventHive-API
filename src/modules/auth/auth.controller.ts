import type { RequestHandler } from "express";
import { authService } from "./auth.service";

// Example: status.NOT_FOUND -> 404, status.OK -> 200

const register: RequestHandler = async (req, res, next) => {
  try {
    const result = await authService.register(req.body);
    res.send({
      message: "User Registered Successfully",
      result,
    });
  } catch (error) {
    console.log(error);
  }
};
const login: RequestHandler = async (req, res, next) => {
  const { email, password } = req.body;
  const { user, token } = await authService.login(email, password);
  res.send({
    message: "User Logged in Successfully",
    data: {
      user,
      token,
    },
  });
};

export const authController = { register, login };
