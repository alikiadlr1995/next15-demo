import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";

export const metadata: Metadata = {
  title: "Next 15 Demo ",
  description: "Layout + Template + Dynamic Routes + Streaming + Pagination + Middleware + More Dynamic Modes",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Header />
        <main className="container-rtl my-6">{children}</main>
        <footer className="border-t py-6 text-sm text-gray-500 container-rtl">
        Footer
        </footer>
      </body>
    </html>
  );
}
