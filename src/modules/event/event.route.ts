import { Router } from "express";

import * as eventController from "./event.controller";
import { authenticate, requireRole } from "../../middleware/auth.middleware";

const eventRouter = Router();

eventRouter.get("/", eventController.getEvents);
eventRouter.get("/:id", eventController.getEvent);
eventRouter.post(
  "/",
  authenticate,
  requireRole("organizer"),
  eventController.createEvent,
);

// role and ownership are checked in the service, after the 404 check
eventRouter.patch(
  "/:id",
  authenticate,
  requireRole("organizer"),
  eventController.updateEvent,
);
eventRouter.delete(
  "/:id",
  authenticate,
  requireRole("organizer"),
  eventController.deleteEvent,
);

export default eventRouter;
