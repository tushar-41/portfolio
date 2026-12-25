import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// In development the client is kept across hot reloads to reuse connections.
// After `prisma generate` PrismaClient is a new class, so a client built from
// the old schema fails this check and is replaced without a server restart.
const cached = globalThis.prisma;

const prisma =
  cached instanceof PrismaClient
    ? cached
    : new PrismaClient({
        adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
        log: ["error"],
      });

if (process.env.NODE_ENV !== "production") {
  if (cached && cached !== prisma) cached.$disconnect().catch(() => {});
  globalThis.prisma = prisma;
}

export default prisma;
