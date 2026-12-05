import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'ติดต่อทีมงาน | Devforcode Ecommere',
  description:
    'ติดต่อทีมนักพัฒนา Devforcode สอบถามสินค้า แจ้งปัญหาการเติมเงิน หรือขอคำปรึกษาการติดตั้งได้ตลอด 24 ชั่วโมง',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-bg-primary pt-24 pb-24">
        <ContactClient />
      </main>
      <Footer />
    </>
  );
}
