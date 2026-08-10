import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Stitch Logic',
  description: 'Massive all-in-one digital platform',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
