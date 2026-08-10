import { defineConfig } from "prisma/config";

/**
 * Prisma 7 yapılandırması.
 *
 * İki davranış değişikliğini karşılar:
 *
 * 1. Bağlantı dizesi artık schema.prisma içinde tanımlanmaz. Buradaki
 *    `datasource` yalnızca CLI komutlarını (migrate, db push, introspect)
 *    ilgilendirir; uygulamanın çalışma zamanı bağlantısı lib/db.ts içindeki
 *    driver adapter'dan geçer.
 *
 * 2. Prisma artık `.env` dosyasını kendiliğinden okumaz. Node 22'nin yerleşik
 *    `process.loadEnvFile` fonksiyonuyla yüklüyoruz — ek bağımlılık gerekmiyor.
 */

try {
  process.loadEnvFile(".env");
} catch {
  // .env henüz yoksa sorun değil: `prisma generate` veritabanı bağlantısı
  // istemez. Bağlantı gerektiren komutlar aşağıdaki kontrolde uyarı verir.
}

const url = process.env.DATABASE_URL;

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  // Tanımsızken `datasource` hiç eklenmiyor; böylece generate çalışmaya devam
  // eder, migrate ise eksik yapılandırmayı kendi net hatasıyla bildirir.
  ...(url ? { datasource: { url } } : {}),
});
