import type { Metadata } from 'next';
import '@/app/globals.css';
import { AdminThemeProvider } from '@/components/AdminThemeContext';
import AdminLayoutClient from '@/components/AdminLayoutClient';

export const metadata: Metadata = {
  title: 'Stitch Logic / Admin Architecture',
  description: 'High-performance admin architecture and global controls',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminThemeProvider>
      <AdminLayoutClient>{children}</AdminLayoutClient>
    </AdminThemeProvider>
  );
}
