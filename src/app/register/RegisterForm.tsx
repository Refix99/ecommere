'use client';

import React, { useState } from 'react';
import { ArrowRight, Lock, User, Mail, Loader2 } from 'lucide-react';

export default function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {/* Username Input */}
      <div className="space-y-2">
        <label className="font-body text-sm font-medium text-text-primary block">
          ชื่อผู้ใช้ / username
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <User className="h-5 w-5 text-text-muted" />
          </div>
          <input
            type="text"
            required
            placeholder="ตั้งชื่อผู้ใช้งานของคุณ"
            className="w-full pl-11 pr-4 py-3 bg-bg-card border border-border rounded-xl font-body text-sm text-text-primary 
                       focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent focus:bg-white
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-200"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Email Input */}
      <div className="space-y-2">
        <label className="font-body text-sm font-medium text-text-primary block">
          อีเมล / email
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-text-muted" />
          </div>
          <input
            type="email"
            required
            placeholder="กรอกอีเมลของคุณ"
            className="w-full pl-11 pr-4 py-3 bg-bg-card border border-border rounded-xl font-body text-sm text-text-primary 
                       focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent focus:bg-white
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-200"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Password Input */}
      <div className="space-y-2">
        <label className="font-body text-sm font-medium text-text-primary block">
          รหัสผ่าน / password
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Lock className="h-5 w-5 text-text-muted" />
          </div>
          <input
            type="password"
            required
            minLength={8}
            placeholder="ตั้งรหัสผ่าน (อย่างน้อย 8 ตัวอักษร)"
            className="w-full pl-11 pr-4 py-3 bg-bg-card border border-border rounded-xl font-body text-sm text-text-primary 
                       focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent focus:bg-white
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-200"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Confirm Password Input */}
      <div className="space-y-2">
        <label className="font-body text-sm font-medium text-text-primary block">
          ยืนยันรหัสผ่าน / confirm password
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Lock className="h-5 w-5 text-text-muted" />
          </div>
          <input
            type="password"
            required
            minLength={8}
            placeholder="กรอกรหัสผ่านอีกครั้ง"
            className="w-full pl-11 pr-4 py-3 bg-bg-card border border-border rounded-xl font-body text-sm text-text-primary 
                       focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent focus:bg-white
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-200"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full group flex items-center justify-center gap-2 py-3.5 px-4 bg-accent-primary text-white rounded-xl font-body text-sm font-bold
                     hover:shadow-[0_8px_24px_rgba(26,26,46,0.2)] hover:-translate-y-0.5 active:scale-95 disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <span>สมัครสมาชิก</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
