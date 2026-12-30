import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OYIN Creative Studio | Creativity that connects",
  description:
    "Creative storytelling, digital experiences and strategic content for brands ready to stand out. Led by Oyindamola Ajuwon in Nigeria.",
  openGraph: {
    title: "OYIN Creative Studio",
    description: "Creativity that connects. Content that converts.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
