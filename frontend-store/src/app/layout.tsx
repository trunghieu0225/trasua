import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiveChatWidget } from "@/components/LiveChatWidget";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  title: {
    default: "Trà Sữa ĐÔ ĐÔ — Mochi Kéo Dài Đậm Vị",
    template: "%s | Trà Sữa ĐÔ ĐÔ",
  },
  description:
    "Thưởng thức Trà Sữa Mochi Kéo Dài độc quyền, Tiramisu Ovaltine và trà hoa quả tươi mát tại Trà Sữa ĐÔ ĐÔ. Giao nhanh 30 phút!",
  openGraph: {
    title: "Trà Sữa ĐÔ ĐÔ — Mochi Kéo Dài Đậm Vị",
    description: "Đặt trà sữa online chuẩn vị Đô Đô, thanh toán COD hoặc VietQR tiện lợi.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnam.variable}>
      <body className="flex min-h-screen flex-col antialiased">
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <LiveChatWidget />
        </StoreProvider>
      </body>
    </html>
  );
}
