import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// For this MVP with in-memory storage, we don't strictly need a DB connection,
// but we keep the structure for compatibility and future scalability.
// We'll make it robust so it doesn't crash if DATABASE_URL is missing for MVP.

let db: any;
let pool: any;

if (process.env.DATABASE_URL) {
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
  db = drizzle(pool, { schema });
} else {
  // Mock DB for in-memory only mode
  db = {
    select: () => ({ from: () => [] }),
    insert: () => ({ values: () => ({ returning: () => [] }) }),
  };
}

export { db, pool };
