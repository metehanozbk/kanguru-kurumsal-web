import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "./generated/prisma/client";

/**
 * Uygulama genelinde tek Prisma istemcisi.
 *
 * Prisma 7'de Rust motoru kaldırıldı; istemci bir driver adapter olmadan
 * başlatılamaz. Bağlantı havuzu `pg` tarafından yönetilir.
 *
 * `globalThis` üzerinde saklanmasının sebebi Next.js dev sunucusunun her sıcak
 * yeniden yüklemede modülleri baştan değerlendirmesi — aksi hâlde her kayıtta
 * yeni bir havuz açılır ve Postgres bağlantı sınırına takılır.
 */

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error(
      "DATABASE_URL tanımlı değil. .env.example dosyasını .env olarak kopyalayıp doldurun.",
    );
  }

  return new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });
}

const globalForPrisma = globalThis as unknown as {
  prisma?: ReturnType<typeof createPrismaClient>;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
