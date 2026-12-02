import { z } from "zod";

export const bookingIdParamSchema = z
  .object({
    id: z
      .string()
      .trim()
      .regex(/^\d+$/, "Booking ID must be a positive integer")
      .transform((val) => Number(val))
      .refine((num) => Number.isSafeInteger(num) && num > 0, {
        message: "Booking ID must be a valid positive integer",
      }),
  })
  .strict();

export const createBookingSchema = z
  .object({
    event_id: z
      .number()
      .int("event_id must be an integer")
      .positive("event_id must be a positive integer"),
    tickets_booked: z
      .number()
      .int("tickets_booked must be an integer")
      .positive("tickets_booked must be at least 1"),
  })
  .strict();

export type BookingIdParam = z.infer<typeof bookingIdParamSchema>;
export type CreateBookingInput = z.infer<typeof createBookingSchema>;
