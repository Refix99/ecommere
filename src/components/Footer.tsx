'use client';

import { MessageCircle } from 'lucide-react';
import React from 'react';

// Custom Facebook SVG
const FacebookIcon = ({ className, strokeWidth }: { className?: string, strokeWidth?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth || 2} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

// Custom GitHub SVG
const GithubIcon = ({ className, strokeWidth }: { className?: string, strokeWidth?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth || 2} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-primary pt-8 pb-6 mt-auto">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          {/* Brand */}
          <div className="flex items-center gap-1 font-display text-xl font-bold tracking-tight">
            <span className="text-text-primary">Devforcode</span>
            <span className="text-accent-primary font-bold">Ecommere</span>
          </div>
          
          {/* Social Links */}
          <div className="flex gap-3">
            <SocialLink icon={FacebookIcon} href="#" label="Facebook" />
            <SocialLink icon={MessageCircle} href="#" label="Discord" />
            <SocialLink icon={GithubIcon} href="#" label="GitHub" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted font-body">
            © {new Date().getFullYear()} Devforcode Ecommere. สงวนลิขสิทธิ์ทุกประการ
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-text-muted hover:text-text-primary transition-colors">เงื่อนไขการให้บริการ</a>
            <a href="#" className="text-xs text-text-muted hover:text-text-primary transition-colors">นโยบายความเป็นส่วนตัว</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon: Icon, href, label }: { icon: React.ElementType<{ className?: string, strokeWidth?: number }>, href: string, label: string }) {
  return (
    <a 
      href={href} 
      title={label}
      className="text-text-muted hover:text-accent-primary transition-colors duration-200 p-2"
    >
      <Icon className="h-4 w-4" strokeWidth={2.5} />
    </a>
  );
}
