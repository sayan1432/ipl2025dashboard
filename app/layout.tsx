import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'IPL 2025 Dashboard',
  description: 'Interactive IPL 2025 Full Dataset Dashboard - Orange Cap, Purple Cap, Points Table, Auction Stats, and Match Schedule',
  keywords: 'IPL, Cricket, Dashboard, 2025, Statistics',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-gray-50">
        <div className="min-h-screen">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
