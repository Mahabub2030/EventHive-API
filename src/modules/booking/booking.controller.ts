import type { Request, Response } from "express";
import { idParamSchema, parse } from "../../utils/validation";
import * as bookingService from "./booking.service";
import { createBookingSchema } from "./booking.validation";
import { sendResponse } from "../../utils/send-response";
import { getUser } from "../../middleware/auth.middleware";

export async function createBooking(
  req: Request,
  res: Response,
): Promise<void> {
  const input = parse(createBookingSchema, req.body ?? {});
  const booking = await bookingService.createBooking(input, getUser(req));
  sendResponse(res, 201, "Tickets booked successfully", booking);
}

export async function getMyBookings(
  req: Request,
  res: Response,
): Promise<void> {
  const bookings = await bookingService.getMyBookings(getUser(req));
  sendResponse(res, 200, "Bookings retrieved successfully", bookings);
}

export async function cancelBooking(
  req: Request,
  res: Response,
): Promise<void> {
  const { id } = parse(idParamSchema, req.params);
  const booking = await bookingService.cancelBooking(id, getUser(req));
  sendResponse(res, 200, "Booking cancelled successfully", booking);
}
