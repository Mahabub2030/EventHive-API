import type { Request, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError";
import config from "../config";
import type { Role } from "../modules/auth/auth.interface";

export const authenticate: RequestHandler = (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header) {
    throw new AppError(401, "Authentication token is missing");
  }

  // both "Bearer <token>" and "<token>" are allowed
  const token = header.replace(/^Bearer\s+/i, "").trim();

  try {
    const payload = jwt.verify(token, config.jwt_secret, {
      algorithms: ["HS256"],
    });

    if (
      typeof payload === "string" ||
      typeof payload.id !== "number" ||
      typeof payload.role !== "string"
    ) {
      throw new Error("Unexpected token payload");
    }

    req.user = { id: payload.id, role: payload.role as Role };
  } catch {
    throw new AppError(401, "Invalid or expired token");
  }

  next();
};

export function requireRole(...roles: Role[]): RequestHandler {
  return (req, _res, next) => {
    if (!roles.includes(getUser(req).role)) {
      throw new AppError(
        403,
        "You do not have permission to perform this action",
      );
    }
    next();
  };
}

export function getUser(req: Request): AuthUser {
  if (!req.user) {
    throw new AppError(401, "Authentication required");
  }
  return req.user;
}
