'use client';

import { useEffect, useRef, useState } from 'react';
import { ImageIcon } from 'lucide-react';

export default function Showcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(40);
  const [scale, setScale] = useState(0.85);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!containerRef.current) {
            ticking = false;
            return;
          }
          const rect = containerRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          
          const startY = windowHeight;
          const endY = windowHeight * 0.3; 
          
          let progress = (startY - rect.top) / (startY - endY);
          progress = Math.max(0, Math.min(1, progress));
          
          const easeProgress = 1 - Math.pow(1 - progress, 3);

          setRotateX(40 - easeProgress * 40);
          setScale(0.85 + easeProgress * 0.15);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // คำนวณครั้งแรกตอนโหลด
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative pb-32 pt-12 px-4 sm:px-6 lg:px-8 bg-bg-primary overflow-hidden">
      <div className="mx-auto max-w-6xl" ref={containerRef}>
        {/* Container สำหรับกำหนด perspective (ความลึกของ 3D) */}
        <div style={{ perspective: '1400px' }}>
          <div
            className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl md:rounded-3xl border border-border bg-bg-card flex flex-col items-center justify-center group"
            style={{
              transform: `rotateX(${rotateX}deg) scale(${scale})`,
              transformOrigin: 'bottom center', // หมุนโดยยึดขอบล่างเป็นหลัก (เหมือนนอนอยู่บนโต๊ะแล้วตั้งขึ้น)
              willChange: 'transform',
              // สร้างเงาที่ค่อยๆ หดเล็กลงและเข้มขึ้นเมื่อภาพตั้งขึ้น
              boxShadow: `0 ${40 + (1-scale)*50}px ${80 + (1-scale)*40}px -20px rgba(0,0,0,${0.05 + scale*0.05})`
            }}
          >
            {/* Top Bar (จำลองเป็นหน้าต่าง Browser / โปรแกรม) */}
            <div className="absolute top-0 left-0 right-0 h-10 md:h-12 border-b border-border bg-[#F5F5F7] flex items-center px-4 md:px-5 gap-2 md:gap-2.5 z-10 rounded-t-2xl md:rounded-t-3xl">
              <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50"></div>
              <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50"></div>
              <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50"></div>
            </div>

            {/* Placeholder Content (พื้นที่สำหรับใส่รูป/Logo) */}
            <div className="mt-8 md:mt-12 flex flex-col items-center justify-center text-text-muted transition-transform duration-700 ease-out group-hover:scale-105">
              <div className="h-20 w-20 md:h-28 md:w-28 rounded-full bg-border/50 flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-border">
                <ImageIcon className="h-10 w-10 md:h-14 md:w-14 text-text-muted opacity-60" strokeWidth={1.5} />
              </div>
              <span className="font-display text-xl md:text-3xl tracking-wide font-medium text-text-primary">
                ภาพตัวอย่าง / โลโก้
              </span>
              <span className="font-mono text-sm md:text-base mt-3 text-text-secondary">
                1920 × 1080
              </span>
            </div>

            {/* Subtle Reflection Overlay */}
            <div className="absolute inset-0 pointer-events-none rounded-2xl md:rounded-3xl bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 mix-blend-overlay" />
          </div>
        </div>
      </div>
    </section>
  );
}
