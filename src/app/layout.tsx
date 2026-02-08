import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soberclear | Control Your Drinking in 48 Hours",
  description: "Help for business owners and professionals to control drinking without AA, willpower, or rehab. 92% success rate. First Principles Thinking method.",
  keywords: "alcohol control, stop drinking, business owners, professionals, first principles, soberclear",
  openGraph: {
    title: "Soberclear | Control Your Drinking in 48 Hours",
    description: "92% of our clients take back control of their drinking. No AA. No willpower. No rehab.",
    type: "website",
    url: "https://soberclear.com",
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
