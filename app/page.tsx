/**
 * GEÇİCİ — Adım 1 doğrulama sayfası.
 *
 * Tasarım tokenlarının, Montserrat'ın ve Türkçe karakterlerin doğru
 * çalıştığını gözle görmek için duruyor. Adım 4'te gerçek Anasayfa
 * (ManşetSlider, Kademeler, Haberler…) bunun yerine geçecek.
 */

const renkler = [
  { ad: "Ana marka", kod: "#BC0D69", sinif: "bg-brand", beyazMetin: true },
  { ad: "Turuncu", kod: "#FD4F01", sinif: "bg-orange", beyazMetin: true },
  { ad: "Sarı", kod: "#fcbd0b", sinif: "bg-yellow", beyazMetin: false },
  { ad: "Camgöbeği", kod: "#25c9d2", sinif: "bg-cyan", beyazMetin: false },
  { ad: "Lacivert", kod: "#2553e6", sinif: "bg-navy", beyazMetin: true },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-content px-8 py-16">
      <p className="text-sm font-semibold tracking-widest text-brand uppercase">
        Adım 1 · Tasarım sistemi temeli
      </p>
      <h1 className="mt-3 text-4xl font-extrabold text-ink">
        Kanguru Okulları
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        Bu sayfa geçicidir. Amacı Montserrat&apos;ın, renk tokenlarının ve
        Türkçe karakterlerin doğrulanması: şğüşıöç İIĞÜŞÖÇ — çiğdem, ışık,
        öğrenci, Şükrü.
      </p>

      {/* Ağırlık ekseni — 400'den 800'e */}
      <section className="mt-12 rounded-lg border border-line bg-card p-8">
        <h2 className="text-xs font-bold tracking-widest text-muted uppercase">
          Tipografi ağırlıkları
        </h2>
        <div className="mt-4 space-y-1">
          <p className="text-2xl font-normal">400 · Öğrencilerimizin ışığı</p>
          <p className="text-2xl font-medium">500 · Öğrencilerimizin ışığı</p>
          <p className="text-2xl font-semibold">600 · Öğrencilerimizin ışığı</p>
          <p className="text-2xl font-bold">700 · Öğrencilerimizin ışığı</p>
          <p className="text-2xl font-extrabold">800 · Öğrencilerimizin ışığı</p>
        </div>
      </section>

      {/* Renk tokenları */}
      <section className="mt-8">
        <h2 className="text-xs font-bold tracking-widest text-muted uppercase">
          Renk tokenları
        </h2>
        <div className="mt-4 grid grid-cols-5 gap-4">
          {renkler.map((renk) => (
            <div
              key={renk.kod}
              className="overflow-hidden rounded-lg border border-line bg-card"
            >
              <div
                className={`${renk.sinif} flex h-24 items-end p-3 ${
                  renk.beyazMetin ? "text-white" : "text-ink"
                }`}
              >
                <span className="text-xs font-semibold">{renk.kod}</span>
              </div>
              <p className="border-t border-line p-3 text-sm font-medium">
                {renk.ad}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">
          Sarı zemin üzerinde koyu metin kullanılıyor — beyaz metin yasak,
          kontrast yetersiz.
        </p>
      </section>

      {/* Kenarlık, hover ve yer tutucu */}
      <section className="mt-8 grid grid-cols-3 gap-6">
        <div className="rounded-lg border border-line bg-card p-6 transition-colors hover:border-brand">
          <h3 className="font-bold">Kart · hover kenarlığı</h3>
          <p className="mt-2 text-sm text-muted">
            Üzerine gelin: kenarlık magentaya döner. Gölge yok, ayrım
            kenarlıkla.
          </p>
        </div>
        <div className="rounded-lg border border-line bg-card p-6">
          <h3 className="font-bold">Bağlantı hover</h3>
          <p className="mt-2 text-sm text-muted">
            <a href="#" className="font-semibold underline">
              Bu bağlantının
            </a>{" "}
            üzerine gelin — turuncuya döner.
          </p>
        </div>
        <div className="ph aspect-[4/3] rounded-lg" />
      </section>
    </main>
  );
}
