'use client';

import React, { useState, useMemo, MouseEvent } from 'react';
import Link from 'next/link';
import {
  ImageIcon,
  Search,
  ArrowRight,
  SlidersHorizontal,
  Sparkles,
  Check,
  X,
  Eye,
  ShoppingBag,
  Layers,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';

interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  version: string;
  imageSize: string;
  tagline: string;
  description: string;
  featured?: boolean;
  features: string[];
}

const CATEGORIES = ['ทั้งหมด', 'Test1', 'Test2', 'Test3', 'Test4'] as const;

const PRODUCTS: ProductItem[] = [
  {
    id: 'test-1',
    name: 'Test1',
    category: 'Test1',
    price: 599,
    version: 'v2.4',
    imageSize: '1920 × 1080',
    tagline: 'สคริปต์ตัวอย่างหมวด Test1 พร้อมโครงสร้างระดับ Production',
    description:
      'ซอร์สโค้ดพร้อมใช้งาน ออกแบบสถาปัตยกรรมสะอาด รองรับการขยายระบบในอนาคต พร้อมคู่มือการติดตั้งครบถ้วน',
    featured: true,
    features: [
      'ซอร์สโค้ดเต็มรูปแบบแก้ไขได้อิสระ',
      'รองรับหน้าจอทุกขนาด (Responsive)',
      'ระบบ License อัตโนมัติ + อัปเดตฟรี',
      'ทีมซัพพอร์ตช่วยแนะนำการติดตั้ง',
    ],
  },
  {
    id: 'test-2',
    name: 'Test2',
    category: 'Test2',
    price: 390,
    version: 'v1.8',
    imageSize: '1920 × 1080',
    tagline: 'สคริปต์ตัวอย่างหมวด Test2 เน้นความเร็วและประสิทธิภาพสูง',
    description:
      'ออกแบบมาให้โหลดไว ใช้งานง่าย เหมาะสำหรับผู้ที่ต้องการเริ่มโปรเจคอย่างรวดเร็วและดูเป็นมืออาชีพ',
    features: [
      'ติดตั้งง่ายภายในไม่กี่นาที',
      'โค้ดเป็นระเบียบ อ่านง่าย',
      'รองรับการปรับแต่งธีมได้ทันที',
      'อัปเดตแพตช์ความปลอดภัยตลอดชีพ',
    ],
  },
  {
    id: 'test-3',
    name: 'Test3',
    category: 'Test3',
    price: 790,
    version: 'v3.0',
    imageSize: '1920 × 1080',
    tagline: 'สคริปต์ตัวอย่างหมวด Test3 ครบเครื่องเรื่องระบบหลังบ้าน',
    description:
      'มาพร้อมแดชบอร์ดจัดการข้อมูลแบบเรียลไทม์ ระบบสิทธิ์ผู้ใช้งาน และการเชื่อมต่อ API ที่ยืดหยุ่น',
    features: [
      'แดชบอร์ดจัดการครบทุกฟังก์ชัน',
      'ระบบบันทึกประวัติและรายงานผล',
      'โครงสร้างปลอดภัยตามมาตรฐาน',
      'เอกสาร API ครบทุก Endpoint',
    ],
  },
  {
    id: 'test-4',
    name: 'Test4',
    category: 'Test4',
    price: 990,
    version: 'v2.1',
    imageSize: '1920 × 1080',
    tagline: 'สคริปต์ตัวอย่างหมวด Test4 สำหรับระบบขนาดกลางถึงใหญ่',
    description:
      'รองรับผู้ใช้งานพร้อมกันจำนวนมาก ปรับแต่งการทำงานได้ละเอียด เหมาะกับธุรกิจที่กำลังเติบโต',
    features: [
      'รองรับโหลดสูงและระบบแคช',
      'ออกแบบ Modular แยกส่วนชัดเจน',
      'รองรับการเชื่อมต่อระบบชำระเงิน',
      'ซัพพอร์ตระดับ Priority',
    ],
  },
  {
    id: 'test-5',
    name: 'Test5',
    category: 'Test1',
    price: 199,
    version: 'v1.2',
    imageSize: '1920 × 1080',
    tagline: 'สคริปต์ตัวอย่างหมวด Test1 แพ็กเกจเริ่มต้นใช้งานง่าย',
    description:
      'ตัวช่วยประหยัดเวลาพัฒนา เหมาะสำหรับผู้เริ่มต้นและนักพัฒนาที่ต้องการฐานโค้ดคุณภาพดีในราคาย่อมเยา',
    features: [
      'โครงสร้างเบา ติดตั้งไว',
      'คู่มือภาษาไทยเข้าใจง่าย',
      'พร้อมไฟล์ตัวอย่างการตั้งค่า',
      'อัปเดตฟรีไม่มีค่าใช้จ่ายเพิ่ม',
    ],
  },
  {
    id: 'test-6',
    name: 'Test6',
    category: 'Test2',
    price: 1299,
    version: 'v4.0',
    imageSize: '1920 × 1080',
    tagline: 'สคริปต์ตัวอย่างหมวด Test2 ชุดครบวงจรระดับ Enterprise',
    description:
      'รวมฟีเจอร์ขั้นสูงทั้งหมดไว้ในชุดเดียว พร้อมบริการช่วยติดตั้งโดยทีมงาน Devforcode',
    features: [
      'ครบทุกฟีเจอร์ในแพ็กเกจเดียว',
      'บริการติดตั้งให้ฟรีโดยทีมงาน',
      'ระบบความปลอดภัยหลายชั้น',
      'อัปเดตเวอร์ชันใหม่ตลอดชีพ',
    ],
  },
];

function PlaceholderFrame({
  size,
  compact = false,
}: {
  size: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full aspect-video bg-[#F5F5F7] flex flex-col items-center justify-center overflow-hidden select-none`}
    >
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.035) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Minimal window dots */}
      <div className="absolute top-3 left-4 flex items-center gap-1.5 z-10">
        <span className="h-2 w-2 rounded-full bg-[#1A1A2E]/15" />
        <span className="h-2 w-2 rounded-full bg-[#1A1A2E]/15" />
        <span className="h-2 w-2 rounded-full bg-[#1A1A2E]/15" />
      </div>

      {/* Center placeholder content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 transition-transform duration-500 ease-out group-hover:scale-105">
        <div
          className={`${
            compact ? 'h-12 w-12 mb-3' : 'h-16 w-16 mb-4'
          } rounded-full bg-white/90 border border-border flex items-center justify-center shadow-sm transition-all duration-500 group-hover:border-[#1A1A2E]/20`}
        >
          <ImageIcon
            className={`${compact ? 'h-5 w-5' : 'h-7 w-7'} text-text-muted`}
            strokeWidth={1.5}
          />
        </div>
        <span
          className={`font-display ${
            compact ? 'text-sm' : 'text-lg sm:text-xl'
          } font-medium tracking-wide text-text-primary`}
        >
          ภาพตัวอย่าง / โลโก้
        </span>
        <span
          className={`font-mono ${
            compact ? 'text-xs mt-1' : 'text-xs sm:text-sm mt-1.5'
          } text-text-secondary`}
        >
          {size}
        </span>
      </div>

      {/* Subtle reflection overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
}

export default function ProductsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ทั้งหมด');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>(
    'default'
  );
  const [previewProduct, setPreviewProduct] = useState<ProductItem | null>(
    null
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const featuredProduct = PRODUCTS[0];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ทั้งหมด: PRODUCTS.length };
    for (const item of PRODUCTS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchCategory =
        selectedCategory === 'ทั้งหมด' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleCardMouseMove = (
    e: MouseEvent<HTMLDivElement>,
    id: string
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setHoveredId(id);
  };

  return (
    <div className="relative overflow-hidden">
      {/* Subtle background grid & floating orbs */}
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
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] animate-float rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0,0,0,0.035) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ── Page Hero Header ── */}
        <div className="pt-8 pb-12 text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-card px-4 py-1.5 text-xs font-medium text-text-secondary mb-6">
            <Layers className="h-3.5 w-3.5 text-accent-primary" />
            <span className="font-body">คลังสคริปต์และซอร์สโค้ดพรีเมียม</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary">
            สินค้าทั้งหมด
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-text-secondary font-body leading-relaxed">
            เลือกดูสคริปต์ตามหมวดหมู่ที่ต้องการ ทุกชิ้นมาพร้อมโครงสร้างโค้ดมาตรฐาน
            ระบบรับไฟล์อัตโนมัติ และการอัปเดตตลอดชีพ
          </p>

          {/* Trust Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-text-secondary font-body">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-secondary px-3.5 py-1.5 border border-border/60">
              <ShieldCheck className="h-3.5 w-3.5 text-accent-primary" />
              License อัตโนมัติทันที
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-secondary px-3.5 py-1.5 border border-border/60">
              <RefreshCw className="h-3.5 w-3.5 text-accent-primary" />
              อัปเดตฟรีตลอดชีพ
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-secondary px-3.5 py-1.5 border border-border/60">
              <Sparkles className="h-3.5 w-3.5 text-accent-primary" />
              {PRODUCTS.length} รายการพร้อมใช้งาน
            </span>
          </div>
        </div>

        {/* ── Featured Spotlight Card (Editorial Split) ── */}
        <div
          className="mb-14 animate-fade-in-up"
          style={{ animationDelay: '0.1s' }}
        >
          <div className="group relative overflow-hidden rounded-[2rem] border border-border bg-bg-card transition-all duration-500 hover:border-[#1A1A2E]/20 hover:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left: Placeholder Frame */}
              <div className="lg:col-span-7 relative border-b lg:border-b-0 lg:border-r border-border overflow-hidden">
                <div className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#1A1A2E] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                  <Sparkles className="h-3 w-3" />
                  <span>แนะนำ</span>
                </div>
                <PlaceholderFrame size={featuredProduct.imageSize} />
              </div>

              {/* Right: Details */}
              <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="rounded-lg bg-bg-secondary border border-border px-2.5 py-1 text-xs font-medium text-text-primary font-display">
                      {featuredProduct.category}
                    </span>
                    <span className="rounded-lg bg-bg-card border border-border px-2.5 py-1 text-xs font-mono text-text-secondary">
                      {featuredProduct.version}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                    {featuredProduct.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary font-body">
                    {featuredProduct.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {featuredProduct.features.slice(0, 3).map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-text-secondary font-body"
                      >
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1A1A2E] text-white">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-border flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-[11px] text-text-muted font-body">
                      ราคาเริ่มต้น
                    </span>
                    <span className="font-display text-2xl font-bold text-text-primary">
                      ฿{featuredProduct.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewProduct(featuredProduct)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent-primary hover:bg-bg-card cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                      <span>ดูรายละเอียด</span>
                    </button>
                    <Link
                      href="/topup"
                      className="group/btn inline-flex items-center gap-1.5 rounded-xl bg-accent-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_10px_24px_rgba(26,26,46,0.2)] hover:-translate-y-0.5 active:scale-95"
                    >
                      <span>สั่งซื้อ</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Sticky Filter & Search Command Bar ── */}
        <div
          className="mb-10 rounded-2xl border border-border bg-bg-card/80 backdrop-blur-md p-4 sm:p-5 animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-250 cursor-pointer ${
                      isActive
                        ? 'bg-accent-primary text-white shadow-[0_8px_20px_rgba(26,26,46,0.18)]'
                        : 'bg-white text-text-secondary border border-border hover:border-[#1A1A2E]/25 hover:text-text-primary'
                    }`}
                  >
                    <span className="font-body">{category}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[11px] font-mono ${
                        isActive
                          ? 'bg-white/15 text-white'
                          : 'bg-bg-secondary text-text-muted'
                      }`}
                    >
                      {categoryCounts[category] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1 sm:w-60">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหา Test1, Test2..."
                  className="w-full rounded-xl border border-border bg-white pl-10 pr-4 py-2 text-sm text-text-primary font-body placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary transition-all"
                />
              </div>

              <div className="relative inline-flex items-center">
                <SlidersHorizontal className="pointer-events-none absolute left-3 h-4 w-4 text-text-muted" />
                <select
                  aria-label="เรียงลำดับสินค้า"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as 'default' | 'price-asc' | 'price-desc'
                    )
                  }
                  className="w-full sm:w-auto appearance-none rounded-xl border border-border bg-white pl-9 pr-8 py-2 text-sm text-text-primary font-body focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary transition-all cursor-pointer"
                >
                  <option value="default">เรียงตามค่าเริ่มต้น</option>
                  <option value="price-asc">ราคา: ต่ำ → สูง</option>
                  <option value="price-desc">ราคา: สูง → ต่ำ</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* ── Products Grid ── */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-[2rem] border border-border bg-bg-card py-20 px-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-border">
              <ShoppingBag className="h-6 w-6 text-text-muted" />
            </div>
            <h3 className="font-display text-xl font-semibold text-text-primary">
              ไม่พบสินค้าที่ค้นหา
            </h3>
            <p className="mt-2 text-sm text-text-secondary font-body">
              ลองเปลี่ยนคำค้นหาหรือเลือกหมวดหมู่ทั้งหมดดูอีกครั้ง
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ทั้งหมด');
                setSearchQuery('');
                setSortBy('default');
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent-primary px-5 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90 cursor-pointer"
            >
              ล้างตัวกรองทั้งหมด
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                onMouseMove={(e) => handleCardMouseMove(e, product.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative flex flex-col rounded-[2rem] border border-border bg-bg-card overflow-hidden transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#1A1A2E]/20 hover:bg-white hover:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.09)] animate-fade-in-up"
                style={{ animationDelay: `${0.06 * index}s` }}
              >
                {/* Spotlight Glow */}
                <div
                  className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-0"
                  style={{
                    background:
                      hoveredId === product.id
                        ? `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(26,26,46,0.045), transparent 45%)`
                        : 'transparent',
                  }}
                />

                {/* Top Image Placeholder */}
                <div className="relative border-b border-border overflow-hidden">
                  <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
                    <span className="rounded-lg bg-white/90 backdrop-blur-sm border border-border px-2.5 py-1 text-[11px] font-semibold text-text-primary font-display">
                      {product.category}
                    </span>
                    <span className="rounded-lg bg-[#1A1A2E] px-2 py-1 text-[11px] font-mono text-white">
                      {product.version}
                    </span>
                  </div>
                  <PlaceholderFrame size={product.imageSize} compact />
                </div>

                {/* Card Body */}
                <div className="relative z-10 flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-text-primary">
                      {product.name}
                    </h3>
                    <span className="font-display text-lg font-bold text-text-primary">
                      ฿{product.price.toLocaleString()}
                    </span>
                  </div>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-text-secondary font-body line-clamp-2">
                    {product.tagline}
                  </p>

                  {/* Actions */}
                  <div className="mt-auto pt-6 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPreviewProduct(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white py-2.5 text-xs sm:text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent-primary hover:bg-bg-secondary cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                      <span>รายละเอียด</span>
                    </button>
                    <Link
                      href="/topup"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent-primary py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_10px_22px_rgba(26,26,46,0.2)] hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>สั่งซื้อ</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Quick-View Modal ── */}
      {previewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in-up"
          style={{ animationDuration: '0.25s' }}
          onClick={() => setPreviewProduct(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-border bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewProduct(null)}
              aria-label="ปิดหน้าต่าง"
              className="absolute top-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 border border-border text-text-primary transition-all hover:bg-[#1A1A2E] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="border-b border-border group">
              <PlaceholderFrame size={previewProduct.imageSize} />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-bg-secondary border border-border px-2.5 py-1 text-xs font-semibold text-text-primary font-display">
                    หมวดหมู่: {previewProduct.category}
                  </span>
                  <span className="rounded-lg bg-bg-card border border-border px-2.5 py-1 text-xs font-mono text-text-secondary">
                    {previewProduct.version}
                  </span>
                </div>
                <span className="font-display text-2xl font-bold text-text-primary">
                  ฿{previewProduct.price.toLocaleString()}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-text-primary">
                {previewProduct.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary font-body">
                {previewProduct.description}
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {previewProduct.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded-xl bg-bg-card border border-border/70 px-3.5 py-2.5 text-xs text-text-primary font-body"
                  >
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-accent-primary"
                      strokeWidth={3}
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewProduct(null)}
                  className="rounded-xl border border-border px-5 py-3 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-card transition-colors cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
                <Link
                  href="/topup"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-[0_10px_24px_rgba(26,26,46,0.2)] hover:-translate-y-0.5"
                >
                  <span>เติมเงินเพื่อสั่งซื้อ</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
