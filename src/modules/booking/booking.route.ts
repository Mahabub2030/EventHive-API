import { Router } from "express";

import * as bookingController from "./booking.controller";
import { authenticate, requireRole } from "../../middleware/auth.middleware";

const bookingRouter = Router();

bookingRouter.post(
  "/",
  authenticate,
  requireRole("organizer"),
  bookingController.createBooking,
);
bookingRouter.get(
  "/",
  authenticate,
  requireRole("organizer"),
  bookingController.getMyBookings,
);
// need implement getBookingById in booking.controller.ts and booking.service.ts
// bookingRouter.get(
//   "/:id",
//   authenticate,
//   requireRole("organizer"),
//   bookingController.getBookingById,
// );
bookingRouter.patch(
  "/:id/cancel",
  authenticate,
  requireRole("organizer"),
  bookingController.cancelBooking,
);

export default bookingRouter;
