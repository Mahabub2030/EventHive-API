import { AppError } from "../../utils/AppError";
import { withTransaction } from "../../utils/transaction.repository";
import type { AuthUser } from "../auth/auth.interface";

import * as bookingRepository from "../booking/booking.repository";
import * as eventRepository from "./event.repository";
import type { Event } from "./event.types";
import type { CreateEventInput, UpdateEventInput } from "./event.validation";

// 404 comes first, then 403
function assertCanManage(
  event: Event | undefined,
  user: AuthUser,
): asserts event is Event {
  if (!event) {
    throw new AppError(404, "Event not found");
  }
  if (user.role !== "organizer" || event.organizer_id !== user.id) {
    throw new AppError(403, "You can only manage your own events");
  }
}

export function createEvent(
  input: CreateEventInput,
  user: AuthUser,
): Promise<Event> {
  return eventRepository.create(input, user.id);
}

export function getEvents(search?: string): Promise<Event[]> {
  return eventRepository.findAll(search);
}

export async function getEvent(id: number) {
  const event = await eventRepository.findById(id);
  if (!event) {
    throw new AppError(404, "Event not found");
  }

  const organizer = await eventRepository.findOrganizer(event.organizer_id);
  const { created_at, updated_at, ...details } = event;

  return { ...details, organizer, created_at, updated_at };
}

export function updateEvent(
  id: number,
  changes: UpdateEventInput,
  user: AuthUser,
): Promise<Event> {
  return withTransaction(async (client) => {
    const event = await eventRepository.findByIdForUpdate(id, client);
    assertCanManage(event, user);

    let availableSeats = event.available_seats;

    if (changes.total_seats !== undefined) {
      const sold = await bookingRepository.countSoldTickets(id, client);
      availableSeats = changes.total_seats - sold;

      if (availableSeats < 0) {
        throw new AppError(
          400,
          `Total seats cannot be lower than the ${sold} tickets already sold`,
        );
      }
    }

    return eventRepository.update(id, changes, availableSeats, client);
  });
}

export function deleteEvent(id: number, user: AuthUser): Promise<void> {
  return withTransaction(async (client) => {
    const event = await eventRepository.findByIdForUpdate(id, client);
    assertCanManage(event, user);

    if ((await bookingRepository.countSoldTickets(id, client)) > 0) {
      throw new AppError(
        400,
        "Cannot delete an event that has confirmed bookings",
      );
    }

    await eventRepository.remove(id, client);
  });
}
