import { BolumEtiketi } from "./BolumEtiketi";

/** İç sayfaların üst başlık bloğu — etiket + H1 + açıklama. */
export function SayfaBasligi({
  etiket,
  baslik,
  aciklama,
}: {
  etiket: string;
  baslik: string;
  aciklama?: string;
}) {
  return (
    <section className="border-b border-line bg-card">
      <div className="mx-auto max-w-content px-8 pt-20 pb-[72px]">
        <BolumEtiketi className="mb-5">{etiket}</BolumEtiketi>
        <h1 className="mb-[22px] max-w-[820px] text-[46px] leading-[1.12] font-extrabold tracking-[-.025em] text-balance">
          {baslik}
        </h1>
        {aciklama && (
          <p className="max-w-[760px] text-[16.5px] leading-[1.85] text-pretty text-muted">
            {aciklama}
          </p>
        )}
      </div>
    </section>
  );
}
