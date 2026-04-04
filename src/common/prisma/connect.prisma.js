import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./generated/client.ts";
import { DATABASE_URL } from "../constant/app.constant.js";

const url = new URL(DATABASE_URL);

const adapter = new PrismaMariaDb({
  host: url.hostname,
  user: url.username,
  password: url.password,
  database: url.pathname.substring(1),
  port: url.port, // code mẫu trong docs không có port (Lưu ý phải thêm port)
  connectionLimit: 5,
});
const prisma = new PrismaClient({ adapter });

try {
  await prisma.$queryRaw`SELECT 1+1 AS result`; // SELECT 1 + 1 AS RESULT
  console.log("[PRISMA] Connection has been established successfully!");
} catch (error) {
  console.log("[PRISMA] Unable to connect to the database!");
}

export { prisma };
