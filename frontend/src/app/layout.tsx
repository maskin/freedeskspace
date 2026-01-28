import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { TenantProvider } from '@/components/tenant/tenant-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FreeDeskSpace - Multi-tenant Asset Booking Platform',
  description: 'Book desks, parking spaces, storage, and ghost kitchens',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <Providers>
          <TenantProvider>{children}</TenantProvider>
        </Providers>
      </body>
    </html>
  );
}
