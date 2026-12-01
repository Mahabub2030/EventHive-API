import { z } from "zod";
import { MAX_INT } from "../../utils/validation";

const text = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const eventFields = {
  title: text("Title", 200),
  description: text("Description", 5000),
  category: text("Category", 100),
  date: z.union([z.iso.datetime({ offset: true, local: true }), z.iso.date()], {
    error: "Date must be a valid ISO 8601 date",
  }),
  location: text("Location", 255),
  total_seats: z.number().int().min(1, "Must be at least 1").max(MAX_INT),
  price: z.number().min(0, "Must be 0 or greater").max(99999999.99),
};

export const createEventSchema = z.object(eventFields);

export const updateEventSchema = z
  .object(eventFields)
  .partial()
  .refine(
    (body) => Object.keys(body).length > 0,
    "At least one field is required",
  );

export const listEventsSchema = z.object({
  search: z.string().optional(),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
