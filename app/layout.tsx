import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Prince Favour Obieze | Full Stack Developer",
  description: "Full Stack Web Developer & Software Developer Portfolio - Specializing in modern web technologies and scalable software solutions.",
  keywords: ["web developer", "software developer", "full stack", "react", "nextjs", "nodejs", "portfolio"],
  authors: [{ name: "Prince Favour Obieze" }],
  openGraph: {
    title: "Prince Favour Obieze | Full Stack Developer",
    description: "Full Stack Web Developer & Software Developer Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
