import mysql from "mysql2/promise";

let pool;
export function getDb() {
  const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, DB_SSL } =
    process.env;
  if (!DB_HOST)
    throw Object.assign(new Error("Database not configured"), { status: 503 });
  pool ??= mysql.createPool({
    host: DB_HOST,
    port: Number(DB_PORT) || 3306,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    ssl: DB_SSL === "true" ? { minVersion: "TLSv1.2" } : undefined,
    connectionLimit: 3,
    charset: "utf8mb4",
  });
  return pool;
}
