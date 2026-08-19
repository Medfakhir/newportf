import type { Metadata } from "next";
import { inter, spaceGrotesk } from "./fonts";
import SmoothScroll from "@/components/smooth-scroll";
import ScrollProgress from "@/components/scroll-progress";
import "./globals.css";

export const metadata: Metadata = {
  title: "Med | Full-Stack Developer",
  description:
    "Med, a full-stack web developer from Morocco building fast, high-converting websites, web apps and custom digital solutions.",
  keywords: [
    "Med",
    "full-stack developer",
    "Next.js developer",
    "web developer Morocco",
    "React developer",
  ],
  openGraph: {
    title: "Med | Full-Stack Developer",
    description:
      "Full-stack web developer building fast, high-converting websites and web apps.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-foreground">
        <SmoothScroll>
          <ScrollProgress />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}