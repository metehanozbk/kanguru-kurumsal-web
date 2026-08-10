/**
 * Görsel yer tutucu.
 *
 * Gerçek fotoğraflar gelene kadar tasarımdaki çizgili alanı ve altındaki
 * ölçü notunu korur — böylece hangi boyutta görsel beklendiği ekranda görünür
 * kalır. Fotoğraflar geldiğinde bu bileşen `next/image` ile değiştirilecek.
 */
export function Placeholder({
  not,
  className = "",
}: {
  not?: string;
  className?: string;
}) {
  return (
    <span className={`ph flex items-end p-3.5 ${className}`}>
      {not && <span className="font-mono text-[11px] text-faint">{not}</span>}
    </span>
  );
}
