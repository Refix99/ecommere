import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RegisterForm from './RegisterForm';

export const metadata = {
  title: 'สมัครสมาชิก | Devforcode Ecommere',
  description: 'สมัครสมาชิกเพื่อเริ่มใช้งานสคริปต์ E-commerce พรีเมียม',
};

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col items-center justify-center pt-32 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-bg-secondary">
      {/* Background Ornaments (Subtle) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white blur-[100px] opacity-60 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-white blur-[100px] opacity-60 pointer-events-none" />

      {/* Register Card */}
      <div className="w-full max-w-md relative z-10">
        
        {/* Header Text */}
        <div className="text-center mb-8 reveal active">
          <h1 className="font-display text-3xl font-bold tracking-tight text-text-primary mb-3">
            สมัครสมาชิก / Sign Up
          </h1>
          <p className="text-sm text-text-secondary font-body max-w-sm mx-auto leading-relaxed">
            กรุณากรอกข้อมูลด้านล่างเพื่อสร้างบัญชีใหม่ของคุณ
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white border border-border rounded-[2rem] p-8 sm:p-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] reveal delay-100 active">
          <RegisterForm />
        </div>

        {/* Footer Link */}
        <div className="mt-8 text-center reveal delay-200 active">
          <p className="font-body text-sm text-text-secondary">
            มีบัญชีอยู่แล้ว?{' '}
            <Link 
              href="/login" 
              className="font-bold text-accent-primary hover:underline underline-offset-4 transition-all"
            >
              เข้าสู่ระบบเลย
            </Link>
          </p>
        </div>

      </div>
    </main>
    <Footer />
    </>
  );
}
