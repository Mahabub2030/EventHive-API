import type { AuthUser } from "../auth/auth.interface";
import type { Booking } from "./booking.interface";
import type { CreateBookingInput } from "./booking.validation";

const createBooking = async (
  input: CreateBookingInput,
  user: AuthUser,
): Promise<Booking> => {
  throw new Error("Not implemented");
};
