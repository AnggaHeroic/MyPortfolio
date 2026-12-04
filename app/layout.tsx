import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import RevealObserver from "@/components/ui/RevealObserver";
import { siteMeta } from "@/data/site";
import "./globals.css";
import "./styles/theme.css";
import "./styles/hero.css";

// Satu font untuk seluruh website: Montserrat. Hanya bobot yang dipakai yang dimuat.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: siteMeta.title,
  description: siteMeta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Pasang tema sebelum halaman tampil supaya tidak berkedip: pilihan tersimpan, kalau belum ada pakai dark. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `var t;try{t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t==="light"?"light":"dark"`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <Navbar />
        {children}
        <Footer />
        <BackToTop />
        <RevealObserver />
      </body>
    </html>
  );
}
