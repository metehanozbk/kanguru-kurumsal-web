import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SabitAksiyonlar } from "@/components/layout/SabitAksiyonlar";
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
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Kanguru Okulları",
    images: [{ url: "/og-gorsel.jpg", width: 800, height: 500, alt: "Kanguru Okulları" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <SabitAksiyonlar />
      </body>
    </html>
  );
}
