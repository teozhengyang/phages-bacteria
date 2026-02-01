import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bacteria-Phages Detector',
  description: 'Predict phages that affect bacteria based on characteristics',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}