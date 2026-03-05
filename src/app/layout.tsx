import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AWS SAA 試験対策 | サービス速查表',
  description: 'AWS SAA（Solutions Architect Associate）試験対策。95のAWSサービスを検索・フィルターして効率よく学習できる速查表サイトです。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
