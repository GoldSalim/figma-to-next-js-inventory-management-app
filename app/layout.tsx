import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Inventory Dashboard",
  description: "Dashboard App",
};

export default function RootLayout({
  children,
  sidebar, 
}: Readonly<{
  children: React.ReactNode;
  sidebar: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#eaecf0]">
        <div className="flex min-h-screen relative">
          {/* Parallel Route Slot (@sidebar):
            This renders app/@sidebar/default.tsx 
          */}
          {sidebar}
          
          {/* Main Content:
            ml-24 ensures space for the 6rem (96px) wide sidebar.
          */}
          <main className="flex-1 ml-24 min-h-screen w-full overflow-x-hidden">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}