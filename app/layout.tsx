import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "أيمن الدرسي | مطور برمجيات متكامل (Full-Stack)",
  description:
    "معرض أعمالي في تطوير تطبيقات الويب والموبايل والمنصات والمتاجر الإلكترونية المتكاملة باستخدام Next.js و React Native و Node.js و PostgreSQL و Vendure.",
  icons: {
    icon: "/My%20favorite%20icon.png",
    shortcut: "/My%20favorite%20icon.png",
    apple: "/My%20favorite%20icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${ibmPlexSansArabic.className} ${ibmPlexSansArabic.variable} ${inter.variable} bg-black-100 text-white antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
