import type { Metadata } from "next";
import "./globals.css";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
