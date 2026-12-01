import type { Pool, PoolClient } from "pg";
import { pool } from "../config/db";

// anything that can run a query: the pool itself or a client inside a transaction
export type Db = Pool | PoolClient;

export async function withTransaction<T>(
  work: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
