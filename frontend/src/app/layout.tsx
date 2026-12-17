import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { ToastContainer } from '@/components/ui/ToastContainer';

export const metadata: Metadata = {
  title: 'NatureCart | Traditional Natural Products from India',
  description:
    'Shop pure Udangudi Karupatti, Manakakand, Nattu Sarkarai, Sukku Powder, Wild Honey and organic herbal essentials.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-cream text-ink antialiased selection:bg-mint selection:text-forest">
        <StoreProvider>
          {children}
          <ToastContainer />
        </StoreProvider>
      </body>
    </html>
  );
}
