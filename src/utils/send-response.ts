import type { Response } from "express";

export interface FieldError {
  field: string;
  message: string;
}

export function sendResponse(
  res: Response,
  statusCode: number,
  message: string,
  success: boolean,
  data: unknown,
  errors?: FieldError[],
): void {
  const payload: {
    success: boolean;
    message: string;
    data: unknown;
    errors?: FieldError[];
  } = {
    success,
    message,
    data,
  };

  if (errors !== undefined) {
    payload.errors = errors;
  }

  res.status(statusCode).json(payload);
}
