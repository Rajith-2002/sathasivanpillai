import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { MotionProvider } from "@/components/MotionPrimitives";

export const metadata = {
  title: {
    default: "RM Sathasivan Pillai | Family Clothing Showroom, Kuzhithurai",
    template: "%s | RM Sathasivan Pillai",
  },
  description:
    "Silk sarees and kurtis, crisp shirts and veshtis, bright kidswear and complete wedding collections, all under one roof at RM Sathasivan Pillai, Main Road, near Kuzhithurai Bus Stop, Kanyakumari.",
  keywords: [
    "RM Sathasivan Pillai",
    "Kuzhithurai clothing showroom",
    "Kanchipuram silk sarees Kanyakumari",
    "family clothing store Kuzhithurai",
    "wedding silk sarees Tamil Nadu",
    "veshtis shirts kidswear Kuzhithurai",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#FAF5EC] text-[#171B32] antialiased selection:bg-[#85283F] selection:text-[#FAF5EC]">
        <MotionProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
