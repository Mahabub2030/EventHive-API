import { AppError } from "../../utils/AppError";
import { withTransaction } from "../../utils/transaction.repository";
import type { AuthUser } from "../auth/auth.interface";

import * as eventRepository from "../event/event.repository";
import * as bookingRepository from "./booking.repository";
import type { Booking } from "./booking.types";
import type { CreateBookingInput } from "./booking.validation";

export function createBooking(
  input: CreateBookingInput,
  user: AuthUser,
): Promise<Booking> {
  return withTransaction(async (client) => {
    const event = await eventRepository.findByIdForUpdate(
      input.event_id,
      client,
    );

    if (!event) {
      throw new AppError(404, "Event not found");
    }
    if (event.organizer_id === user.id) {
      throw new AppError(403, "You cannot book your own event");
    }
    if (event.date.getTime() <= Date.now()) {
      throw new AppError(400, "This event has already passed");
    }
    if (event.available_seats < input.tickets_booked) {
      throw new AppError(400, "Insufficient available seats for this event");
    }

    await eventRepository.changeAvailableSeats(
      event.id,
      -input.tickets_booked,
      client,
    );

    return bookingRepository.create(
      event.id,
      user.id,
      input.tickets_booked,
      event.price,
      client,
    );
  });
}

export async function getMyBookings(user: AuthUser) {
  const rows = await bookingRepository.findByAttendee(user.id);

  return rows.map((row) => ({
    id: row.id,
    event: {
      id: row.event_id,
      title: row.event_title,
      date: row.event_date,
      location: row.event_location,
    },
    tickets_booked: row.tickets_booked,
    total_price: row.total_price,
    status: row.status,
    created_at: row.created_at,
  }));
}

export function cancelBooking(id: number, user: AuthUser): Promise<Booking> {
  return withTransaction(async (client) => {
    const found = await bookingRepository.findById(id, client);

    if (!found) {
      throw new AppError(404, "Booking not found");
    }
    if (found.attendee_id !== user.id) {
      throw new AppError(403, "You can only cancel your own bookings");
    }

    // lock the event, then read the booking again in case it changed while we waited
    const event = await eventRepository.findByIdForUpdate(
      found.event_id,
      client,
    );
    const booking = await bookingRepository.findById(id, client);

    if (!event || !booking) {
      throw new AppError(404, "Booking not found");
    }
    if (booking.status === "cancelled") {
      throw new AppError(409, "Booking is already cancelled");
    }
    if (event.date.getTime() <= Date.now()) {
      throw new AppError(
        400,
        "Cannot cancel a booking after the event has started",
      );
    }

    const cancelled = await bookingRepository.markCancelled(id, client);
    await eventRepository.changeAvailableSeats(
      event.id,
      booking.tickets_booked,
      client,
    );

    return cancelled;
  });
}
