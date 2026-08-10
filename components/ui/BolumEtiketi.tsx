/** Bölüm üstündeki küçük büyük harfli marka etiketi (KURUMSAL, EĞİTİM…). */
export function BolumEtiketi({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span
      className={`block text-[11.5px] font-extrabold tracking-[.2em] text-brand uppercase ${className}`}
    >
      {children}
    </span>
  );
}
