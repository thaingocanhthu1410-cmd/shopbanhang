import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Thiên Ân Sport - Đồ Thể Thao & Phụ Kiện Chính Hãng",
  description: "Thiên Ân Sport cung cấp giày thể thao, quần áo bóng đá và dụng cụ tập luyện chính hãng, uy tín hàng đầu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
