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
bookingRouter.get("/", bookingController.getMyBookings);
bookingRouter.patch("/:id/cancel", bookingController.cancelBooking);

export default bookingRouter;
