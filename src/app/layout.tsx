import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOL — Head Clearing Freshness | Sol-ui-Nun",
  description:
    "Experience the essence of nature, captured in a bottle. Sol-ui-Nun — a botanical-tech revelation in every sip. Awaken your mind with pure, cryogenic freshness.",
  keywords: ["Sol-ui-Nun", "botanical", "freshness", "premium drink", "banana milk"],
  openGraph: {
    title: "SOL — Head Clearing Freshness",
    description: "The essence of nature, captured in a bottle.",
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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
