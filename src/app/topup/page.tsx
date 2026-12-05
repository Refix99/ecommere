import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TopupClient from './TopupClient';

export const metadata: Metadata = {
  title: 'เติมเงิน | Devforcode Ecommere',
  description:
    'เติมเครดิตผ่านซองอั่งเปา TrueMoney อัตโนมัติ ไม่มีค่าธรรมเนียม เครดิตเข้าทันทีตลอด 24 ชั่วโมง',
};

export default function TopupPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-24">
        <TopupClient />
      </main>
      <Footer />
    </>
  );
}
