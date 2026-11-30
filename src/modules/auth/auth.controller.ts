import type { RequestHandler } from "express";
import { authService } from "./auth.service";

import { sendResponse } from "../../utils/send-response";

// Example: status.NOT_FOUND -> 404, status.OK -> 200

const register: RequestHandler = async (req, res, next) => {
  try {
    const result = await authService.register(req.body);

    res.send({
     message:"User Registered Successfully",
    })
  } catch (error) {
    console.log(error);
  }
};

const login: RequestHandler = async (req, res, next) => {};

export const authController = { register, login };
