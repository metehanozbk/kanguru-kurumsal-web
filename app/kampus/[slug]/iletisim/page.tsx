import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OnKayitFormu } from "@/components/form/OnKayitFormu";
import { Placeholder } from "@/components/ui/Placeholder";
import { kademeBySlug } from "@/lib/data/kademeler";
import { KAMPUSLER, kampusBySlug } from "@/lib/data/kampusler";
import { KURUM } from "@/lib/data/kurum";

export function generateStaticParams() {
  return KAMPUSLER.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/kampus/[slug]/iletisim">): Promise<Metadata> {
  const { slug } = await params;
  const kampus = kampusBySlug(slug);
  return kampus ? { title: `İletişim ve Ön Kayıt — ${kampus.ad}` } : {};
}

export default async function KampusIletisim({ params }: PageProps<"/kampus/[slug]/iletisim">) {
  const { slug } = await params;
  const kampus = kampusBySlug(slug);
  if (!kampus) notFound();

  const kademeAdlari = kampus.kademeSluglari
    .map((s) => kademeBySlug(s)?.ad)
    .filter((a) => a !== undefined);

  // Kampüs kendi e-postasını taşımıyorsa slug'ın şehir kısmından türetiliyor.
  const eposta = kampus.eposta ?? `${kampus.slug.split("-").slice(1).join("-")}@kanguruokullari.k12.tr`;

  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-content grid-cols-2 items-stretch gap-5 px-8 py-[88px]">
        <div className="kart rounded-2xl px-9 pt-[38px] pb-10">
          <h2 className="mb-[22px] text-2xl font-extrabold tracking-[-.01em]">İletişim ve Ulaşım</h2>
          <div className="grid gap-4 text-[14.5px] leading-[1.6] text-muted">
            <span>
              <strong className="text-ink">Adres:</strong> {kampus.adres} — {kampus.sehir}
            </span>
            <span>
              <strong className="text-ink">Telefon:</strong>{" "}
              <a href={KURUM.telefonHref} className="hover:text-brand">
                {kampus.telefon}
              </a>
            </span>
            <span>
              <strong className="text-ink">E-posta:</strong>{" "}
              <a href={`mailto:${eposta}`} className="break-all hover:text-brand">
                {eposta}
              </a>
            </span>
          </div>
          <Placeholder
            not="harita — kampüs konumu"
            className="mt-6 h-[180px] rounded-xl border border-line"
          />
        </div>

        <OnKayitFormu kademeAdlari={kademeAdlari} />
      </div>
    </section>
  );
}
