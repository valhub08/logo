import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Image to Public URL',
  description: 'Upload your local images and get a public URL instantly.',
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
