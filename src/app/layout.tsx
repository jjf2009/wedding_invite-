import type { Metadata } from "next";
import { wedding } from "@/config/wedding";
import "./globals.css";

export const metadata: Metadata = {
  title: `${wedding.couple.bride} & ${wedding.couple.groom} · A wedding invitation`,
  description: wedding.invitation.intro,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"),
  openGraph: {
    title: `${wedding.couple.bride} & ${wedding.couple.groom} · A wedding invitation`,
    description: wedding.invitation.intro,
    images: [wedding.hero.image],
    type: "website",
  },
  icons: {
    icon: wedding.hero.image,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
