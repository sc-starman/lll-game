import type { Metadata } from 'next';
import './globals.css';
import './styles.css';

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
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body className="min-h-screen bg-gradient-to-b from-[#0b1021] via-[#080c18] to-[#05070f] text-slate-50 font-display antialiased">
        {children}
      </body>
    </html>
  );
}
