import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Canoa Store',
  description: 'E-commerce moderno, acessível e rápido.',
  metadataBase: new URL('https://canoastore.example.com')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-white text-zinc-900 antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
