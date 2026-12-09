import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import NavigationLoader from '@/components/NavigationLoader';
import { ToastContainer } from '@/components/UIFeedback';
import { ThemeProvider } from '@/components/ThemeProvider';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'Stitch Logic | Modern Commerce & Hardware Engine',
  description: 'Next-generation modern e-commerce hub, computing hardware, and enterprise platform.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full scroll-smooth dark ${jakarta.variable}`} suppressHydrationWarning>
      <body
        className={`${jakarta.className} h-full antialiased bg-white text-zinc-900 dark:bg-[#0A0A0A] dark:text-white selection:bg-[#263EF6] selection:text-white transition-colors duration-200`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <NavigationLoader />
          {children}
          <ToastContainer />
        </ThemeProvider>
      </body>
    </html>
  );
}
