import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";

export const metadata: Metadata = {
  metadataBase: new URL("https://partnerhub.local"),
  title: {
    default: "PartnerHub",
    template: "%s | PartnerHub",
  },
  description:
    "Премиальный SEO-агрегатор партнёрских программ: гемблинг, беттинг, крипта, нутра, форекс, кейсы, обучение и отзывы.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <div className="relative min-h-screen overflow-x-hidden">
          <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[320px] w-[560px] -translate-x-1/2 rounded-full bg-[#f59d1a]/4 blur-2xl" />
            <div className="absolute left-[-4%] top-[40%] h-[180px] w-[180px] rounded-full bg-[#f59d1a]/3 blur-2xl" />
            <div className="absolute bottom-[-32px] right-[-12px] h-[200px] w-[200px] rounded-full bg-[#f59d1a]/4 blur-2xl" />
          </div>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
