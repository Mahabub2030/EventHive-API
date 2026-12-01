import type { NextFunction, Request, Response } from "express";

const createBooking = async (
  req: Request,
  res: Response,
  Next: NextFunction,
) => {
  try {
    const reult = await bookingService;
  } catch (error) {
    console.log(error);
  }
};
