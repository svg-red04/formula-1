import '@/styles/globals.css';
import type { Metadata } from 'next';
import NavBar from '@/components/NavBar';

export const metadata: Metadata = {
  title: 'F1 AI Hub',
  description: 'Formula 1 analysis with Gemini AI',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-white">
        <NavBar />
        <main className="p-4">{children}</main>
      </body>
    </html>
  );
}
