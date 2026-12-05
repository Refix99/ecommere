import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductsCatalog from './ProductsCatalog';

export const metadata: Metadata = {
  title: 'สินค้าทั้งหมด | Devforcode Ecommere',
  description:
    'เลือกชมสคริปต์และซอร์สโค้ดระดับพรีเมียม พร้อมระบบ License อัตโนมัติและอัปเดตตลอดชีพ',
};

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-24">
        <ProductsCatalog />
      </main>
      <Footer />
    </>
  );
}
