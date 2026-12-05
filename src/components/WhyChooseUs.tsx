'use client';

import { useState, useEffect, useRef } from 'react';
import { Code2, HeadphonesIcon, Rocket, Terminal } from 'lucide-react';

interface TiltState {
  rotateX: number;
  rotateY: number;
}

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [bloomProgress, setBloomProgress] = useState(0);

  const [tiltStates, setTiltStates] = useState<TiltState[]>([
    { rotateX: 0, rotateY: 0 },
    { rotateX: 0, rotateY: 0 },
    { rotateX: 0, rotateY: 0 },
  ]);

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
          
          const startY = windowHeight * 0.85;
          const endY = windowHeight * 0.3;
          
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

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    index: number
  ) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTiltStates((prev) => {
      const newStates = [...prev];
      newStates[index] = { rotateX, rotateY };
      return newStates;
    });
  };

  const handleMouseLeave = (index: number) => {
    setTiltStates((prev) => {
      const newStates = [...prev];
      newStates[index] = { rotateX: 0, rotateY: 0 };
      return newStates;
    });
  };

  return (
    <section ref={sectionRef} className="relative py-28 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      
      {/* Gray Bloom Overlay - สีเทาวิ่งจากตรงกลางไปขอบๆ เพื่อเป็นพื้นหลังของ Section นี้ */}
      <div 
        className="absolute inset-0 bg-[#F5F5F7] pointer-events-none transition-opacity duration-100"
        style={{
          // จุดศูนย์กลางเริ่มจากขอบบนตรงกลาง (Top Center)
          maskImage: `radial-gradient(ellipse at 50% 0%, black ${bloomProgress * 150}%, transparent ${bloomProgress * 150 + 30}%)`,
          WebkitMaskImage: `radial-gradient(ellipse at 50% 0%, black ${bloomProgress * 150}%, transparent ${bloomProgress * 150 + 30}%)`,
        }}
      />

      {/* Dark "Light" Divider - เส้นแบ่งหน้าสีเทาเข้มแบบเรืองแสง (ขั้วตรงข้ามของไฟสีขาว) */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-[#1A1A2E]/20 to-transparent pointer-events-none"
        style={{ width: `${bloomProgress * 100}%` }}
      />
      {/* เงาดำจางๆ ใต้เส้นแบ่งหน้าแผ่ลงมา */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 h-40 bg-gradient-to-b from-[#1A1A2E]/[0.03] to-transparent pointer-events-none"
        style={{ width: `${bloomProgress * 100}%` }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px]">
        {/* Section Header */}
        <div className="mb-20 flex flex-col items-center text-center reveal">
          {/* Header Icon */}
          <div 
            className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1A1A2E] shadow-xl shadow-black/10 transition-transform duration-500 hover:scale-110 hover:rotate-3"
            style={{
              boxShadow: `0 0 ${bloomProgress * 40}px ${bloomProgress * 10}px rgba(26,26,46,0.1)`
            }}
          >
            <Terminal className="h-7 w-7 text-white" />
          </div>
          <h2 className="font-display text-4xl font-medium tracking-tight sm:text-5xl text-text-primary">
            ทำไมคุณต้องเลือกเรา?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary">
            ซอร์สโค้ดและระบบ E-commerce คุณภาพสูง พร้อมให้คุณนำไปต่อยอดธุรกิจออนไลน์ได้อย่างมั่นใจ
          </p>
        </div>

        {/* Cards Grid - เพิ่ม gap และบีบ max-w ของ container เพื่อให้การ์ดผอมลง */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          
          {/* Card 1: Premium Source Code */}
          <div className="reveal delay-100 h-full">
            <div style={{ perspective: '1000px' }} className="h-full">
              <div
                className="group relative flex flex-col h-[520px] rounded-[2rem] border border-border bg-bg-card transition-all duration-300 ease-out hover:border-[#1A1A2E]/20 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)]"
                onMouseMove={(e) => handleMouseMove(e, 0)}
                onMouseLeave={() => handleMouseLeave(0)}
                style={{
                  transform: `rotateX(${tiltStates[0].rotateX}deg) rotateY(${tiltStates[0].rotateY}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Graphic Area */}
                <div className="relative h-[280px] w-full overflow-hidden rounded-t-[2rem] border-b border-border/50 bg-[#F5F5F7] flex flex-col items-center justify-center">
                  {/* Subtle Grid */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:16px_16px]" />
                  
                  {/* 3D Floating Code Window */}
                  <div 
                    className="relative w-48 h-32 bg-white rounded-xl shadow-md border border-border overflow-hidden transition-transform duration-500 group-hover:scale-105"
                    style={{ transform: `translateZ(40px)` }}
                  >
                    <div className="h-6 bg-bg-secondary border-b border-border flex items-center px-2 gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#1A1A2E]/20" />
                      <div className="w-2 h-2 rounded-full bg-[#1A1A2E]/20" />
                      <div className="w-2 h-2 rounded-full bg-[#1A1A2E]/20" />
                    </div>
                    <div className="p-3 space-y-2">
                      <div className="h-2 w-3/4 bg-[#1A1A2E]/10 rounded" />
                      <div className="h-2 w-1/2 bg-[#1A1A2E]/10 rounded" />
                      <div className="h-2 w-5/6 bg-[#1A1A2E]/10 rounded" />
                      <div className="h-2 w-2/3 bg-[#1A1A2E]/10 rounded" />
                    </div>
                    {/* Floating Icon */}
                    <div className="absolute -bottom-4 -right-4 h-12 w-12 bg-[#1A1A2E] rounded-xl flex items-center justify-center shadow-lg transform -rotate-12 group-hover:rotate-0 transition-transform duration-500">
                      <Code2 className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="flex flex-col flex-grow p-8 justify-end bg-white rounded-b-[2rem]">
                  <h3 className="mb-3 font-display text-xl font-bold text-text-primary">
                    Premium Source Code
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    โค้ดคุณภาพสูง เขียนด้วยมาตรฐานสากล โครงสร้างชัดเจน นำไปพัฒนาต่อยอดได้ง่าย พร้อมระบบที่ครบถ้วนสำหรับการเปิดร้านค้าออนไลน์
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: 24/7 Developer Support */}
          <div className="reveal delay-200 h-full">
            <div style={{ perspective: '1000px' }} className="h-full">
              <div
                className="group relative flex flex-col h-[520px] rounded-[2rem] border border-border bg-bg-card transition-all duration-300 ease-out hover:border-[#1A1A2E]/20 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)]"
                onMouseMove={(e) => handleMouseMove(e, 1)}
                onMouseLeave={() => handleMouseLeave(1)}
                style={{
                  transform: `rotateX(${tiltStates[1].rotateX}deg) rotateY(${tiltStates[1].rotateY}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Graphic Area */}
                <div className="relative h-[280px] w-full overflow-hidden rounded-t-[2rem] border-b border-border/50 bg-[#F5F5F7] flex flex-col items-center justify-center">
                  
                  {/* Flowchart Graphic */}
                  <div 
                    className="relative flex flex-col items-center w-full"
                    style={{ transform: `translateZ(30px)` }}
                  >
                    {/* SVG Connector Lines */}
                    <svg className="absolute top-0 left-0 w-full h-full -z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path d="M 50 10 L 50 90" stroke="rgba(26,26,46,0.1)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                    </svg>

                    <div className="bg-white px-4 py-2 rounded-lg text-xs font-semibold border border-border shadow-sm text-text-primary mb-6 transition-transform duration-500 group-hover:-translate-y-1">
                      Documentation
                    </div>
                    
                    <div className="relative">
                      {/* Pulse effect */}
                      <div className="absolute inset-0 bg-[#1A1A2E]/10 rounded-full animate-ping" />
                      <div className="bg-[#1A1A2E] h-14 w-14 rounded-full flex items-center justify-center shadow-lg relative z-10">
                        <HeadphonesIcon className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    <div className="bg-white px-4 py-2 rounded-lg text-xs font-semibold border border-border shadow-sm text-text-primary mt-6 transition-transform duration-500 group-hover:translate-y-1">
                      Direct Developer Support
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="flex flex-col flex-grow p-8 justify-end bg-white rounded-b-[2rem]">
                  <h3 className="mb-3 font-display text-xl font-bold text-text-primary">
                    Developer Support
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    ทีมงานนักพัฒนาพร้อมให้คำปรึกษาและช่วยเหลือตลอด 24 ชั่วโมง ไม่ว่าจะเป็นปัญหาการติดตั้ง การใช้งาน หรือข้อสงสัยเรื่องโค้ด
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Ready to Scale */}
          <div className="reveal delay-300 h-full">
            <div style={{ perspective: '1000px' }} className="h-full">
              <div
                className="group relative flex flex-col h-[520px] rounded-[2rem] border border-border bg-bg-card transition-all duration-300 ease-out hover:border-[#1A1A2E]/20 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)]"
                onMouseMove={(e) => handleMouseMove(e, 2)}
                onMouseLeave={() => handleMouseLeave(2)}
                style={{
                  transform: `rotateX(${tiltStates[2].rotateX}deg) rotateY(${tiltStates[2].rotateY}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Graphic Area */}
                <div className="relative h-[280px] w-full overflow-hidden rounded-t-[2rem] border-b border-border/50 bg-[#F5F5F7] flex items-end justify-center pt-8">
                  
                  {/* Performance Chart Graphic */}
                  <div 
                    className="relative w-4/5 h-full flex items-end"
                    style={{ transform: `translateZ(40px)` }}
                  >
                    {/* SVG Chart */}
                    <svg className="absolute bottom-0 left-0 w-full h-[150px] overflow-visible origin-bottom transition-transform duration-700 ease-out group-hover:scale-y-[1.18]" viewBox="0 0 100 50" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#1A1A2E" stopOpacity="0.1" />
                          <stop offset="100%" stopColor="#1A1A2E" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path 
                        d="M 0 50 L 0 40 C 20 40, 30 20, 50 25 C 70 30, 80 5, 100 10 L 100 50 Z" 
                        fill="url(#chart-gradient)" 
                      />
                      <path 
                        d="M 0 40 C 20 40, 30 20, 50 25 C 70 30, 80 5, 100 10" 
                        fill="none" 
                        stroke="#1A1A2E" 
                        strokeWidth="1.5" 
                      />
                      {/* Data Point */}
                      <circle cx="100" cy="10" r="2.5" fill="#1A1A2E" />
                    </svg>

                    {/* Floating Rocket */}
                    <div className="absolute right-[-10px] top-[10px] h-10 w-10 bg-white rounded-full shadow-md border border-border flex items-center justify-center transition-transform duration-700 ease-out group-hover:-translate-y-4">
                      <Rocket className="h-5 w-5 text-[#1A1A2E]" />
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="flex flex-col flex-grow p-8 justify-end bg-white rounded-b-[2rem]">
                  <h3 className="mb-3 font-display text-xl font-bold text-text-primary">
                    Ready to Scale
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    โครงสร้างระบบถูกออกแบบมาเพื่อรองรับผู้ใช้งานจำนวนมาก ทำงานรวดเร็ว ไม่มีสะดุด พร้อมรับการเติบโตของธุรกิจคุณในอนาคต
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
