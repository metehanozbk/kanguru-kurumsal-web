import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

/**
 * Montserrat variable font olduğu için `weight` verilmiyor — tam eksen (100–900)
 * geliyor, tasarımın kullandığı 400–800 aralığı bunun içinde.
 *
 * `latin-ext` zorunlu: Türkçe karakterler (ş, ğ, İ, ı, ö, ü, ç) o alt kümede.
 */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kanguru Okulları",
    template: "%s | Kanguru Okulları",
  },
  description:
    "Kanguru Okulları — okul öncesinden liseye, Türkiye genelindeki kampüsleriyle çocukların potansiyelini ortaya çıkaran eğitim kurumu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
