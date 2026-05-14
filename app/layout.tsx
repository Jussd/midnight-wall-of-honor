import type { Metadata } from "next";
import "./globals.css";
import SessionProvider from "./components/SessionProvider";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Midnight Wall of Honor",
  description: "Celebrating the finest crypto art and memes from our community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>{children}</SessionProvider>
        <Footer />
      </body>
    </html>
  );
}