import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lucky10 - Lottery App',
  description: 'A decentralized lottery application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-[#0b1021] via-[#080c18] to-[#05070f] text-slate-50">
        {children}
      </body>
    </html>
  );
}
