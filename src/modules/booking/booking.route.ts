import { Router } from "express";

import * as bookingController from "./booking.controller";

const bookingRouter = Router();

bookingRouter.post("/", bookingController.createBooking);
bookingRouter.get("/", bookingController.getMyBookings);
bookingRouter.patch("/:id/cancel", bookingController.cancelBooking);

export default bookingRouter;
