import { pool } from "../../config/db";
import type { Db } from "../../utils/transaction.repository";
import type { Booking, BookingWithEventRow } from "./booking.types";

const COLUMNS =
  "id, event_id, attendee_id, tickets_booked, total_price, status, created_at, updated_at";

export async function create(
  eventId: number,
  attendeeId: number,
  tickets: number,
  price: string,
  db: Db,
): Promise<Booking> {
  // multiply inside PostgreSQL to avoid JavaScript decimal rounding problems
  const result = await db.query<Booking>(
    `INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price)
     VALUES ($1, $2, $3::integer, $3::integer * $4::numeric)
     RETURNING ${COLUMNS}`,
    [eventId, attendeeId, tickets, price],
  );
  return result.rows[0]!;
}

export async function findById(
  id: number,
  db: Db = pool,
): Promise<Booking | undefined> {
  const result = await db.query<Booking>(
    `SELECT ${COLUMNS} FROM bookings WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function findByAttendee(
  attendeeId: number,
): Promise<BookingWithEventRow[]> {
  const result = await pool.query<BookingWithEventRow>(
    `SELECT b.id, b.tickets_booked, b.total_price, b.status, b.created_at,
            e.id AS event_id, e.title AS event_title,
            e.date AS event_date, e.location AS event_location
     FROM bookings b
     JOIN events e ON e.id = b.event_id
     WHERE b.attendee_id = $1
     ORDER BY b.created_at DESC, b.id DESC`,
    [attendeeId],
  );
  return result.rows;
}

export async function markCancelled(id: number, db: Db): Promise<Booking> {
  const result = await db.query<Booking>(
    `UPDATE bookings SET status = 'cancelled', updated_at = NOW()
     WHERE id = $1
     RETURNING ${COLUMNS}`,
    [id],
  );
  return result.rows[0]!;
}

export async function countSoldTickets(
  eventId: number,
  db: Db,
): Promise<number> {
  const result = await db.query<{ sold: string }>(
    `SELECT COALESCE(SUM(tickets_booked), 0) AS sold
     FROM bookings
     WHERE event_id = $1 AND status = 'confirmed'`,
    [eventId],
  );
  return Number(result.rows[0]!.sold);
}
