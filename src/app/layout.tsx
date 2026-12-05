import type { Metadata } from 'next';
import { Outfit, Noto_Sans_Thai } from 'next/font/google';
import './globals.css';

const outfitFont = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700'],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ['thai', 'latin'],
  display: 'swap',
  variable: '--font-noto-sans-thai',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ),
  title: 'Devforcode Ecommere — สคริปต์พรีเมียม',
  description:
    'แพลตฟอร์มจำหน่ายสคริปต์และซอร์สโค้ดพรีเมียมสำหรับนักพัฒนา พร้อมระบบ License อัตโนมัติ อัปเดตตลอดชีพ และทีมซัพพอร์ตมืออาชีพ',
  keywords: [
    'สคริปต์',
    'ซอร์สโค้ด',
    'premium scripts',
    'web development',
    'Devforcode',
  ],
  authors: [{ name: 'Devforcode' }],
  openGraph: {
    title: 'Devforcode Ecommere — สคริปต์พรีเมียม',
    description:
      'แพลตฟอร์มจำหน่ายสคริปต์และซอร์สโค้ดพรีเมียมสำหรับนักพัฒนา',
    type: 'website',
    locale: 'th_TH',
    siteName: 'Devforcode Ecommere',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="th"
      className={`${outfitFont.variable} ${notoSansThai.variable} antialiased`}
    >
      <body className="bg-bg-primary text-text-primary">{children}</body>
    </html>
  );
}
