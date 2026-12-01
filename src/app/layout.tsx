import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sileo";

export const metadata: Metadata = {
  title: "tmpfiles — Share files with a cleaner interface",
  description: "Temporary files, direct links — tmpfiles.org. Guest upload, no account, no API key.",
  keywords: ["file sharing", "tmpfiles", "file uploader"],
  icons: { icon: "/favicon.svg", apple: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<Toaster position="top-right" theme="system" /></body></html>;
}
