'use client';

import { Check, FileText } from 'lucide-react';
import { useState, useRef, useEffect, MouseEvent } from 'react';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isRecommended: boolean;
  delay: string;
}

const plans: PricingPlan[] = [
  {
    name: 'Basic',
    price: '฿199',
    period: '/ Lifetime',
    description: 'เหมาะสำหรับผู้เริ่มต้นทำเว็บ E-commerce',
    features: [
      'สคริปต์ร้านค้าพื้นฐาน',
      'ระบบตะกร้าสินค้า',
      'คู่มือการติดตั้ง',
      'อัปเดตฟรี 1 ปี',
    ],
    isRecommended: false,
    delay: 'delay-100',
  },
  {
    name: 'Professional',
    price: '฿599',
    period: '/ Lifetime',
    description: 'เหมาะสำหรับร้านค้าออนไลน์ขนาดกลาง',
    features: [
      'ทุกอย่างในแพลน Basic',
      'ระบบจ่ายเงินออนไลน์ (Gateway)',
      'ระบบจัดการสต๊อกสินค้า',
      'ซัพพอร์ตระดับ Priority',
    ],
    isRecommended: false,
    delay: 'delay-200',
  },
  {
    name: 'Ultimate',
    price: '฿1,299',
    period: '/ Lifetime',
    description: 'แพ็กเกจครบวงจรพร้อมระบบขั้นสูง',
    features: [
      'ทุกอย่างในแพลน Professional',
      'ระบบคูปองส่วนลดและสะสมแต้ม',
      'ฟีเจอร์แชทคุยกับลูกค้าสด',
      'ติดตั้งให้ฟรีโดยทีมงาน',
    ],
    isRecommended: false,
    delay: 'delay-300',
  },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [bloomProgress, setBloomProgress] = useState(0);

  // สำหรับ Spotlight Hover Effect
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!sectionRef.current) {
            ticking = false;
            return;
          }
          const rect = sectionRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          
          const startY = windowHeight * 0.9;
          const endY = windowHeight * 0.4;
          
          let p = (startY - rect.top) / (startY - endY);
          p = Math.max(0, Math.min(1, p));
          
          const easeProgress = 1 - Math.pow(1 - p, 3);
          setBloomProgress(easeProgress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setHoveredIndex(index);
  };

  return (
    <section ref={sectionRef} className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-bg-primary">
      <div className="mx-auto max-w-6xl">
        {/* Section Header - Scroll Linked Animation */}
        <div className="mb-20 flex flex-col items-center text-center">
          {/* Premium Header Icon */}
          <div 
            className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1A1A2E] shadow-xl shadow-black/10 transition-all duration-300 hover:scale-110 hover:rotate-3"
            style={{
              transform: `scale(${0.5 + bloomProgress * 0.5}) translateY(${40 - bloomProgress * 40}px)`,
              opacity: bloomProgress
            }}
          >
            <FileText className="h-7 w-7 text-white" />
          </div>
          
          <h2 
            className="font-display text-4xl font-medium tracking-tight sm:text-5xl text-text-primary"
            style={{
              transform: `translateY(${30 - bloomProgress * 30}px)`,
              opacity: bloomProgress,
              filter: `blur(${8 - bloomProgress * 8}px)`
            }}
          >
            แพลนราคาของเรา
          </h2>
          <p 
            className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary leading-relaxed"
            style={{
              transform: `translateY(${50 - bloomProgress * 50}px)`,
              opacity: Math.max(0, (bloomProgress - 0.2) * 1.25)
            }}
          >
            เรามีหลากหลายราคาให้คุณเลือก เพื่อให้ตรงกับความต้องการและขนาดธุรกิจของคุณ
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, index) => {
            return (
              <div
                key={plan.name}
                className={`reveal ${plan.delay} w-full md:w-[320px] lg:w-[340px] flex`}
              >
                <div
                  className={`relative w-full rounded-[2rem]`}
                >
                  {/* Card Content with Spotlight Effect */}
                  <div
                    onMouseMove={(e) => handleMouseMove(e, index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`
                      group relative flex flex-col h-full rounded-[2rem] p-8 overflow-hidden
                      transition-all duration-500 ease-out
                      hover:-translate-y-2
                      hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)]
                      border border-border bg-bg-card hover:border-[#1A1A2E]/20 hover:bg-white
                    `}
                  >
                    {/* Spotlight Hover Glow */}
                    <div
                      className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-300 group-hover:opacity-100 z-0"
                      style={{
                        background: hoveredIndex === index 
                          ? `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(26,26,46,0.04), transparent 40%)` 
                          : 'transparent',
                      }}
                    />

                    {/* Header (No Icon) */}
                    <div className="mb-6 relative z-10">
                      <h3 className="font-body text-xl font-medium text-text-primary">
                        {plan.name}
                      </h3>
                    </div>

                    {/* Price */}
                    <div className="mb-2 flex items-baseline gap-1 relative z-10">
                      <span className="font-body text-3xl font-medium tracking-tight text-text-primary transition-transform duration-300 group-hover:scale-105 origin-left">
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="font-body text-xs text-text-secondary font-medium">
                          {plan.period}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="mb-8 text-xs leading-relaxed text-text-secondary h-10 relative z-10">
                      {plan.description}
                    </p>

                    {/* Features */}
                    <ul className="mb-8 flex flex-1 flex-col gap-4 relative z-10">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 group/feature">
                          <div className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-text-primary/10 transition-colors duration-300 group-hover/feature:bg-[#1A1A2E] group-hover/feature:text-white">
                            <Check
                              className="h-2.5 w-2.5 text-text-primary transition-colors duration-300 group-hover/feature:text-white"
                              strokeWidth={3}
                            />
                          </div>
                          <span className="text-sm leading-relaxed text-text-secondary transition-colors duration-300 group-hover/feature:text-text-primary">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <div className="mt-auto pt-6 relative z-10">
                      <button
                        className="
                          w-full rounded-xl border border-border bg-white py-3.5
                          font-display text-sm font-semibold text-text-primary
                          transition-all duration-300
                          hover:border-text-primary hover:bg-[#1A1A2E] hover:text-white
                          hover:shadow-md
                          hover:scale-[1.02] active:scale-[0.98]
                        "
                      >
                        เลือกแพลน {plan.name}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
