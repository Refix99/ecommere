'use client';

import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg-primary px-4">
      {/* ── Background grid pattern ── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 59px, rgba(0,0,0,0.5) 59px, rgba(0,0,0,0.5) 60px),
            repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(0,0,0,0.5) 59px, rgba(0,0,0,0.5) 60px)
          `,
        }}
      />

      {/* ── Subtle gray orb – large ── */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-[600px] w-[600px] animate-float rounded-full opacity-100 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0,0,0,0.03) 0%, transparent 70%)',
        }}
      />

      {/* ── Subtle gray orb – small ── */}
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-[380px] w-[380px] animate-float-delayed rounded-full opacity-100 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0,0,0,0.02) 0%, transparent 70%)',
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Main heading */}
        <h1 className="font-display text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl text-text-primary animate-fade-in-up">
          devforcode
        </h1>

        {/* Tagline */}
        <p
          className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg font-body animate-fade-in-up"
          style={{ animationDelay: '0.15s' }}
        >
          สคริปต์ระดับพรีเมียมที่ออกแบบมาเพื่อความสมบูรณ์แบบ — โค้ดคุณภาพสูง เสถียร
          และพร้อมสเกลสำหรับธุรกิจของคุณ
        </p>

        {/* CTA Button */}
        <div
          className="mt-10 animate-fade-in-up"
          style={{ animationDelay: '0.3s' }}
        >
          <a
            href="/products"
            className="group inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-semibold text-white bg-accent-primary
              transition-all duration-300
              hover:scale-105 hover:shadow-[0_0_40px_rgba(26,26,46,0.2)] active:scale-95"
          >
            <span className="font-body">เริ่มกันเลย</span>
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in-up"
        style={{ animationDelay: '0.5s' }}
      >
        <ChevronDown className="h-5 w-5 text-text-muted animate-float" />
      </div>
    </section>
  );
}
