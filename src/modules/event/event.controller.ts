import type { Request, Response } from "express";

import { sendResponse } from "../../utils/send-response";
import { idParamSchema, parse } from "../../utils/validation";
import * as eventService from "./event.service";
import {
  createEventSchema,
  listEventsSchema,
  updateEventSchema,
} from "./event.validation";
import type { ParamsDictionary } from "express-serve-static-core";
import type { ParsedQs } from "qs";
import type { AuthUser } from "../auth/auth.interface";

export async function createEvent(req: Request, res: Response): Promise<void> {
  const input = parse(createEventSchema, req.body ?? {});
  const event = await eventService.createEvent(input, getUser(req));
  sendResponse(res, 201, "Event created successfully", event);
}

export async function getEvents(req: Request, res: Response): Promise<void> {
  const { search } = parse(listEventsSchema, req.query);
  const events = await eventService.getEvents(search);
  sendResponse(res, 200, "Events retrieved successfully", events);
}

export async function getEvent(req: Request, res: Response): Promise<void> {
  const { id } = parse(idParamSchema, req.params);
  const event = await eventService.getEvent(id);
  sendResponse(res, 200, "Event retrieved successfully", event);
}

export async function updateEvent(req: Request, res: Response): Promise<void> {
  const { id } = parse(idParamSchema, req.params);
  const changes = parse(updateEventSchema, req.body ?? {});
  const event = await eventService.updateEvent(id, changes, getUser(req));
  sendResponse(res, 200, "Event updated successfully", event);
}

export async function deleteEvent(req: Request, res: Response): Promise<void> {
  const { id } = parse(idParamSchema, req.params);
  await eventService.deleteEvent(id, getUser(req));
  sendResponse(res, 200, "Event deleted successfully", null);
}
function getUser(
  req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>,
): AuthUser {
  throw new Error("Function not implemented.");
}
