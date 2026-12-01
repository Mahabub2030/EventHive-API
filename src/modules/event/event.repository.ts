import { pool } from "../../config/db";
import type { Db } from "../../utils/transaction.repository";
import type { Event, Organizer } from "./event.types";
import type { CreateEventInput, UpdateEventInput } from "./event.validation";

const COLUMNS = `id, title, description, category, date, location, total_seats,
  available_seats, price, organizer_id, created_at, updated_at`;

// column names used in UPDATE come only from this list, never from the request
const UPDATABLE = [
  "title",
  "description",
  "category",
  "date",
  "location",
  "total_seats",
  "price",
] as const;

export async function create(
  input: CreateEventInput,
  organizerId: number,
): Promise<Event> {
  const result = await pool.query<Event>(
    `INSERT INTO events
       (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
     VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
     RETURNING ${COLUMNS}`,
    [
      input.title,
      input.description,
      input.category,
      input.date,
      input.location,
      input.total_seats,
      input.price,
      organizerId,
    ],
  );
  return result.rows[0]!;
}

export async function findAll(search?: string): Promise<Event[]> {
  if (!search) {
    const result = await pool.query<Event>(
      `SELECT ${COLUMNS} FROM events ORDER BY created_at DESC, id DESC`,
    );
    return result.rows;
  }

  // treat % and _ typed by the user as normal characters
  const pattern = `%${search.replace(/[\\%_]/g, "\\$&")}%`;

  const result = await pool.query<Event>(
    `SELECT ${COLUMNS} FROM events
     WHERE title ILIKE $1 OR description ILIKE $1
     ORDER BY created_at DESC, id DESC`,
    [pattern],
  );
  return result.rows;
}

export async function findById(
  id: number,
  db: Db = pool,
): Promise<Event | undefined> {
  const result = await db.query<Event>(
    `SELECT ${COLUMNS} FROM events WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

// locks the row until the transaction ends, so two requests cannot take the same seats
export async function findByIdForUpdate(
  id: number,
  db: Db,
): Promise<Event | undefined> {
  const result = await db.query<Event>(
    `SELECT ${COLUMNS} FROM events WHERE id = $1 FOR UPDATE`,
    [id],
  );
  return result.rows[0];
}

export async function findOrganizer(
  userId: number,
): Promise<Organizer | undefined> {
  const result = await pool.query<Organizer>(
    "SELECT id, name, email FROM users WHERE id = $1",
    [userId],
  );
  return result.rows[0];
}

export async function update(
  id: number,
  changes: UpdateEventInput,
  availableSeats: number,
  db: Db,
): Promise<Event> {
  const sets: string[] = [];
  const values: unknown[] = [];

  for (const column of UPDATABLE) {
    if (changes[column] !== undefined) {
      values.push(changes[column]);
      sets.push(`${column} = $${values.length}`);
    }
  }

  values.push(availableSeats);
  sets.push(`available_seats = $${values.length}`);

  values.push(id);

  const result = await db.query<Event>(
    `UPDATE events SET ${sets.join(", ")}, updated_at = NOW()
     WHERE id = $${values.length}
     RETURNING ${COLUMNS}`,
    values,
  );
  return result.rows[0]!;
}

export async function changeAvailableSeats(
  id: number,
  difference: number,
  db: Db,
): Promise<void> {
  await db.query(
    "UPDATE events SET available_seats = available_seats + $1, updated_at = NOW() WHERE id = $2",
    [difference, id],
  );
}

export async function remove(id: number, db: Db): Promise<void> {
  await db.query("DELETE FROM events WHERE id = $1", [id]);
}
