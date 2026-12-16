import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import NavContent from "@/components/shared/nav";
import FooterContent from "@/components/shared/footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dmSans",
});

export const metadata: Metadata = {
  title: "Stocko",
  description:
    "Stop losing money to expired stock and unexpected stockouts. Stocko helps independent pharmacies, cosmetics stores, and mini marts in USA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NavContent />
        {children}
        <FooterContent />
      </body>
    </html>
  );
}
