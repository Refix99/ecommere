'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Gift,
  Link2,
  ClipboardPaste,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Play,
  ImageIcon,
  Loader2,
  ArrowRight,
  AlertCircle,
  Check,
  Sparkles,
  X,
} from 'lucide-react';

const ANGPAO_REGEX = /^https?:\/\/gift\.truemoney\.com\/campaign\/\?v=[A-Za-z0-9_-]{8,}$/i;

const HOW_TO_STEPS = [
  {
    step: '01',
    title: 'เปิดแอป TrueMoney',
    desc: 'เข้าเมนู "ส่งซองของขวัญ" แล้วกรอกยอดเงินที่ต้องการเติม',
  },
  {
    step: '02',
    title: 'ตั้งค่าแบ่งเท่ากัน 1 คน',
    desc: 'เลือก "แบ่งจำนวนเงินเท่ากัน" และกำหนดจำนวนคนรับซองเป็น 1 คน',
  },
  {
    step: '03',
    title: 'วางลิ้งก์แล้วกดยืนยัน',
    desc: 'คัดลอกลิ้งก์ซองมาวางในช่องด้านซ้าย ระบบจะเติมเครดิตให้อัตโนมัติทันที',
  },
];

export default function TopupClient() {
  const [giftUrl, setGiftUrl] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showGuideOverlay, setShowGuideOverlay] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const trimmedUrl = giftUrl.trim();
  const isValidFormat = useMemo(
    () => ANGPAO_REGEX.test(trimmedUrl),
    [trimmedUrl]
  );

  const extractedCode = useMemo(() => {
    const match = trimmedUrl.match(/[?&]v=([A-Za-z0-9_-]+)/i);
    if (!match) return null;
    const code = match[1];
    if (code.length <= 8) return code;
    return `${code.slice(0, 5)}••••${code.slice(-3)}`;
  }, [trimmedUrl]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setGiftUrl(text.trim());
        setStatusMessage(null);
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'ไม่สามารถอ่านคลิปบอร์ดอัตโนมัติได้ กรุณากด Ctrl+V เพื่อวางลิ้งก์',
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!trimmedUrl) {
      setStatusMessage({
        type: 'error',
        text: 'กรุณากรอกลิ้งก์ซองอั่งเปา TrueMoney',
      });
      return;
    }

    if (!isValidFormat) {
      setStatusMessage({
        type: 'error',
        text: 'รูปแบบลิ้งก์ไม่ถูกต้อง ตัวอย่าง: https://gift.truemoney.com/campaign/?v=xxxxxxxxxxx',
      });
      return;
    }

    if (!acceptedTerms) {
      setStatusMessage({
        type: 'error',
        text: 'กรุณากดยอมรับข้อกำหนดในการให้บริการก่อนยืนยัน',
      });
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStatusMessage({
        type: 'success',
        text: 'ส่งคำขอตรวจสอบซองอั่งเปาเรียบร้อยแล้ว (โหมดตัวอย่าง UI — พร้อมเชื่อมต่อ API ฝั่งเซิร์ฟเวอร์)',
      });
    }, 1200);
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background architectural grid & floating orbs */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[520px] opacity-[0.03]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 59px, rgba(0,0,0,0.5) 59px, rgba(0,0,0,0.5) 60px),
            repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(0,0,0,0.5) 59px, rgba(0,0,0,0.5) 60px)
          `,
        }}
      />
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] animate-float rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0,0,0,0.035) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ── Page Header ── */}
        <div className="pt-8 pb-10 text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-card px-4 py-1.5 text-xs font-medium text-text-secondary mb-5">
            <Gift className="h-3.5 w-3.5 text-accent-primary" />
            <span className="font-body">รับเฉพาะซองอั่งเปา TrueMoney เท่านั้น</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-text-primary">
            เติมเงินเข้าสู่ระบบ
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-text-secondary font-body leading-relaxed">
            ระบบรับซองอั่งเปาอัตโนมัติ ไม่มีค่าธรรมเนียม เครดิตเข้าบัญชีทันทีตลอด 24 ชั่วโมง
          </p>
        </div>

        {/* ── Main Studio Split Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Angpao Video Guide + Form (7 cols) */}
          <div
            className="lg:col-span-7 rounded-[2rem] border border-border bg-white p-6 sm:p-8 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.06)] animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            {/* Active Single Method Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-border">
              <div className="inline-flex items-center gap-2.5 rounded-xl bg-accent-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm">
                <Gift className="h-4 w-4" />
                <span className="font-body">ซองอั่งเปา TrueMoney</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-text-secondary font-body">
                <span className="inline-flex items-center gap-1">
                  <Zap className="h-3.5 w-3.5 text-accent-primary" />
                  เข้าทันที
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent-primary" />
                  ค่าธรรมเนียม 0%
                </span>
              </div>
            </div>

            {/* Video / Tutorial Placeholder Frame (1920 x 1080) */}
            <div className="group relative mb-7 overflow-hidden rounded-2xl border border-border bg-[#F5F5F7] aspect-video">
              {/* Subtle grid */}
              <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.035) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Top Window Bar */}
              <div className="absolute top-0 left-0 right-0 h-9 border-b border-border bg-white/80 backdrop-blur-sm px-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A2E]/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A2E]/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A2E]/20" />
                </div>
                <span className="text-[11px] font-body text-text-secondary">
                  วิดีโอ / ภาพสอนวิธีสร้างซองอั่งเปา
                </span>
              </div>

              {/* Center Placeholder */}
              {!showGuideOverlay ? (
                <button
                  type="button"
                  onClick={() => setShowGuideOverlay(true)}
                  className="relative z-10 flex h-full w-full flex-col items-center justify-center pt-7 px-4 text-center cursor-pointer"
                >
                  <div className="mb-3.5 flex h-16 w-16 items-center justify-center rounded-full bg-[#1A1A2E] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-base sm:text-lg font-display font-medium text-text-primary">
                    <ImageIcon className="h-4 w-4 text-text-muted" />
                    <span>ภาพตัวอย่าง / วิดีโอสอนเติมเงิน</span>
                  </div>
                  <span className="mt-1 font-mono text-xs sm:text-sm text-text-secondary">
                    1920 × 1080
                  </span>
                  <span className="mt-3 rounded-full border border-border bg-white/90 px-3 py-1 text-[11px] font-body text-text-secondary transition-colors group-hover:border-accent-primary group-hover:text-text-primary">
                    คลิกเพื่อดูขั้นตอนการสร้างซอง
                  </span>
                </button>
              ) : (
                <div className="relative z-20 flex h-full w-full flex-col justify-center bg-[#1A1A2E] text-white pt-10 px-6 pb-5">
                  <button
                    type="button"
                    onClick={() => setShowGuideOverlay(false)}
                    aria-label="ปิดคำแนะนำ"
                    className="absolute top-11 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/60 mb-3">
                    Quick Guide
                  </p>
                  <div className="space-y-2.5 text-left">
                    {HOW_TO_STEPS.map((item) => (
                      <div key={item.step} className="flex items-start gap-3">
                        <span className="font-mono text-xs font-bold text-white/50 mt-0.5">
                          {item.step}
                        </span>
                        <div>
                          <p className="text-xs sm:text-sm font-semibold font-body">
                            {item.title}
                          </p>
                          <p className="text-[11px] sm:text-xs text-white/70 font-body">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Angpao Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="angpao-url"
                    className="block font-body text-sm font-semibold text-text-primary"
                  >
                    ลิ้งก์ซองอั่งเปา
                  </label>
                  {trimmedUrl.length > 0 && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-body ${
                        isValidFormat
                          ? 'text-text-primary font-medium'
                          : 'text-text-muted'
                      }`}
                    >
                      {isValidFormat ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-accent-primary" />
                          รูปแบบลิ้งก์ถูกต้อง
                        </>
                      ) : (
                        'รอรูปแบบ gift.truemoney.com/campaign/?v=...'
                      )}
                    </span>
                  )}
                </div>

                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute left-4 flex items-center">
                    <Link2 className="h-4 w-4 text-text-muted" />
                  </div>
                  <input
                    id="angpao-url"
                    type="url"
                    value={giftUrl}
                    onChange={(e) => {
                      setGiftUrl(e.target.value);
                      setStatusMessage(null);
                    }}
                    placeholder="https://gift.truemoney.com/campaign/?v=xxxxxxxxxxx"
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-border bg-bg-card pl-11 pr-24 py-3.5 font-mono text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary focus:bg-white transition-all"
                  />
                  <button
                    type="button"
                    onClick={handlePaste}
                    disabled={isSubmitting}
                    className="absolute right-2 inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-medium text-text-primary transition-all hover:border-accent-primary hover:bg-bg-secondary cursor-pointer"
                  >
                    <ClipboardPaste className="h-3.5 w-3.5" />
                    <span className="font-body">วาง</span>
                  </button>
                </div>
              </div>

              {/* Terms Checkbox */}
              <label className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      setStatusMessage(null);
                    }}
                    className="peer sr-only"
                  />
                  <span className="h-5 w-5 rounded-md border border-border bg-bg-card transition-all peer-checked:border-accent-primary peer-checked:bg-accent-primary flex items-center justify-center">
                    <Check
                      className={`h-3.5 w-3.5 text-white transition-opacity ${
                        acceptedTerms ? 'opacity-100' : 'opacity-0'
                      }`}
                      strokeWidth={3}
                    />
                  </span>
                </span>
                <span className="font-body text-xs sm:text-sm text-text-secondary">
                  ยอมรับ{' '}
                  <Link
                    href="/contact"
                    className="font-semibold text-text-primary underline underline-offset-4 hover:opacity-80"
                  >
                    ข้อกำหนดในการให้บริการ
                  </Link>
                </span>
              </label>

              {/* Feedback Message */}
              {statusMessage && (
                <div
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm font-body ${
                    statusMessage.type === 'success'
                      ? 'border-[#1A1A2E]/20 bg-bg-secondary text-text-primary'
                      : 'border-[#1A1A2E]/15 bg-bg-card text-text-secondary'
                  }`}
                >
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-accent-primary" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-accent-primary" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full group flex items-center justify-center gap-2 rounded-xl bg-accent-primary py-3.5 px-6 font-body text-sm font-bold text-white transition-all duration-300 hover:shadow-[0_12px_28px_rgba(26,26,46,0.22)] hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>กำลังตรวจสอบซองอั่งเปา...</span>
                  </>
                ) : (
                  <>
                    <span>ยืนยันการเติมเงิน</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* RIGHT: Interactive Monochrome Envelope Preview + Steps (5 cols) */}
          <div
            className="lg:col-span-5 space-y-6 animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            {/* Interactive Digital Envelope Card */}
            <div
              className="relative overflow-hidden rounded-[2rem] p-7 text-white shadow-[0_24px_48px_-16px_rgba(26,26,46,0.35)] transition-transform duration-500 hover:-translate-y-1"
              style={{
                background:
                  'linear-gradient(145deg, #1A1A2E 0%, #2B2B44 55%, #3A3A52 100%)',
              }}
            >
              {/* Subtle Envelope Flap Geometry */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-20 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)',
                }}
              />

              <div className="relative z-10 flex items-center justify-between mb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-medium">
                  <Sparkles className="h-3 w-3" />
                  <span className="font-body">ซองอั่งเปาดิจิทัล</span>
                </div>
                <span className="font-mono text-xs text-white/60">
                  AUTO • 0% FEE
                </span>
              </div>

              <div className="relative z-10 flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12 border border-white/15 animate-float">
                  <Gift className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/60 font-body">สถานะซอง</p>
                  <p className="font-display text-lg font-semibold">
                    {isSubmitting
                      ? 'กำลังตรวจสอบซอง...'
                      : isValidFormat
                        ? 'พร้อมยืนยันรับซอง'
                        : trimmedUrl
                          ? 'รอรูปแบบลิ้งก์ที่ถูกต้อง'
                          : 'รอรับลิ้งก์ซองอั่งเปา'}
                  </p>
                </div>
              </div>

              {/* Live Extracted Code Preview */}
              <div className="relative z-10 rounded-xl bg-black/25 border border-white/10 px-4 py-3 flex items-center justify-between">
                <span className="text-xs text-white/60 font-body">
                  รหัสซอง (Voucher)
                </span>
                <span className="font-mono text-xs text-white/90">
                  {extractedCode ?? 'v=••••••••••'}
                </span>
              </div>
            </div>

            {/* 3-Step Guide Card */}
            <div className="rounded-[2rem] border border-border bg-bg-card p-6 sm:p-7">
              <h2 className="font-display text-lg font-bold text-text-primary mb-5">
                วิธีสร้างซองอั่งเปา 3 ขั้นตอน
              </h2>

              <div className="space-y-4">
                {HOW_TO_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 rounded-2xl border border-border/80 bg-white p-4 transition-all duration-300 hover:border-[#1A1A2E]/20"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-bg-secondary font-mono text-xs font-bold text-text-primary">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-body text-sm font-semibold text-text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary font-body">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
