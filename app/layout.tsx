import './globals.css';
import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });

export const metadata: Metadata = {
  title: 'Goal-Based Investment Calculator | SIP Calculator',
  description: 'Plan your financial future with our Goal-Based Investment Calculator. Calculate required monthly SIP investments to achieve your financial goals with systematic investment planning.',
  keywords: 'SIP calculator, investment calculator, goal-based investment, financial planning, mutual fund calculator',
  openGraph: {
    title: 'Goal-Based Investment Calculator',
    description: 'Plan your financial future with systematic investment planning',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Goal-Based Investment Calculator',
    description: 'Plan your financial future with systematic investment planning',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} ${inter.className}`}>{children}</body>
    </html>
  );
}
