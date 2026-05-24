import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import CustomCursor from '@/components/CustomCursor';

export const metadata: Metadata = {
  title: 'HARITH — Garden & Pest Clinic',
  description:
    'Premium bio-derived garden and pest control solutions. Neem Gold, BioShield, HarithGrow — natural, effective, modern.',
  keywords: ['garden', 'pest control', 'organic', 'neem', 'fertilizer', 'Harith', 'bio solutions'],
  openGraph: {
    title: 'HARITH — Garden & Pest Clinic',
    description: 'Premium bio-derived garden and pest control solutions.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <CustomCursor />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}

