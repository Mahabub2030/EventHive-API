import { Router } from "express";

import * as eventController from "./event.controller";

const eventRouter = Router();

eventRouter.get("/", eventController.getEvents);
eventRouter.get("/:id", eventController.getEvent);
eventRouter.post(
  "/",
  // authorizedRoles,
  // requireRole("organizer"),
  eventController.createEvent,
);

// role and ownership are checked in the service, after the 404 check
eventRouter.patch("/:id", eventController.updateEvent);
eventRouter.delete("/:id", eventController.deleteEvent);

export default eventRouter;
