'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  ShoppingBag,
  Wallet,
  MessageCircle,
  LogIn,
  UserPlus,
  Menu,
  X,
} from 'lucide-react';

const navLinks = [
  { icon: Home, label: 'หน้าหลัก', href: '/' },
  { icon: ShoppingBag, label: 'สินค้า', href: '/products' },
  { icon: Wallet, label: 'เติมเงิน', href: '/topup' },
  { icon: MessageCircle, label: 'ติดต่อ', href: '/contact' },
] as const;

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <div className={`fixed left-0 right-0 z-50 flex justify-center px-4 transition-all duration-500 ${scrolled ? 'top-6' : 'top-0'}`}>
      <header
        className={`w-full transition-all duration-500 border ${
          scrolled
            ? 'max-w-5xl rounded-2xl bg-white/90 backdrop-blur-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] border-border/50'
            : 'max-w-7xl rounded-2xl bg-white/0 border-white/0 shadow-none'
        }`}
      >
        <div className={`mx-auto w-full transition-all duration-500 ${scrolled ? 'px-6 lg:px-8' : 'px-0'}`}>
          <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-16' : 'h-20'}`}>
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-1 font-display text-xl font-bold tracking-tight cursor-pointer shrink-0"
            >
              <span className="text-text-primary">Devforcode</span>
              <span className="text-accent-primary font-bold">Ecommere</span>
            </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ icon: Icon, label, href }) => (
              <NavLink
                key={label}
                icon={Icon}
                label={label}
                href={href}
                isActive={pathname === href}
              />
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/login"
              className="group flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-medium text-text-secondary
                transition-all duration-200 cursor-pointer
                hover:border-accent-primary hover:text-text-primary hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.08)]"
            >
              <LogIn className="h-4 w-4 transition-colors duration-200 group-hover:text-accent-primary" />
              <span className="font-body">เข้าสู่ระบบ</span>
            </Link>

            <Link
              href="/register"
              className="group flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white
                transition-all duration-200 cursor-pointer
                hover:scale-105 hover:shadow-[0_0_24px_rgba(26,26,46,0.2)]"
              style={{
                backgroundColor: '#1A1A2E',
              }}
            >
              <UserPlus className="h-4 w-4" />
              <span className="font-body">สมัครสมาชิก</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center h-10 w-10 rounded-lg text-text-secondary
              transition-colors duration-200 cursor-pointer hover:text-text-primary hover:bg-glass"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-bg-primary/95 backdrop-blur-xl border-t border-border px-4 pb-6 pt-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map(({ icon: Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-text-secondary
                  transition-all duration-200 cursor-pointer
                  hover:bg-glass hover:text-text-primary"
              >
                <Icon className="h-5 w-5" />
                <span className="font-body text-sm font-medium">{label}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium text-text-secondary
                transition-all duration-200 cursor-pointer
                hover:border-accent-primary hover:text-text-primary"
            >
              <LogIn className="h-4 w-4" />
              <span className="font-body">เข้าสู่ระบบ</span>
            </Link>

            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white
                transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: '#1A1A2E',
              }}
            >
              <UserPlus className="h-4 w-4" />
              <span className="font-body">สมัครสมาชิก</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
    </div>
  );
}

/* ─── Desktop Nav Link with animated solid underline ─── */

function NavLink({
  icon: Icon,
  label,
  href,
  isActive,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  isActive: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const highlighted = hovered || isActive;

  return (
    <Link
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium cursor-pointer transition-colors duration-200"
      style={{ color: highlighted ? '#1A1A2E' : '#A0A0B8' }}
    >
      <Icon
        className={`h-4 w-4 transition-colors duration-200 ${
          highlighted ? 'text-accent-primary' : ''
        }`}
      />
      <span className="font-body">{label}</span>

      {/* Solid underline */}
      <span
        className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full transition-transform duration-300 origin-left"
        style={{
          background: '#1A1A2E',
          transform: highlighted ? 'scaleX(1)' : 'scaleX(0)',
        }}
      />
    </Link>
  );
}
