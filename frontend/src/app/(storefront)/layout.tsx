import React from 'react';
import { AnnouncementBar } from '@/features/storefront/AnnouncementBar';
import { Navbar } from '@/features/storefront/Navbar';
import { Footer } from '@/features/storefront/Footer';

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
