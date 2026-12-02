import type { Request, Response, NextFunction } from "express";

const ErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.log({ err });
  console.log("this form the error handler");
  let statusCode = err.statusCode ?? 500;
  let message = err.message || "Internal Server Error";
  let errDetails = err;

  if (err.code === "23505") {
    message = "please change your ISBN number";
  }

  res.status(statusCode).send({
    message,
    error: errDetails,
  });
};

export default ErrorHandler;
