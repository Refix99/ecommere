'use client';

import React, { useState } from 'react';
import {
  MessageCircle,
  Mail,
  Code2,
  Globe,
  Copy,
  Check,
  Send,
  ChevronDown,
  Clock,
  CheckCircle2,
  Loader2,
  ArrowUpRight,
  HeadphonesIcon,
} from 'lucide-react';

interface ChannelItem {
  id: string;
  name: string;
  handle: string;
  desc: string;
  badge: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CHANNELS: ChannelItem[] = [
  {
    id: 'discord',
    name: 'Discord Server',
    handle: 'discord.gg/devforcode',
    desc: 'ช่องทางหลัก เปิด Ticket คุยกับนักพัฒนาโดยตรง',
    badge: 'ตอบไวที่สุด',
    href: '#',
    icon: MessageCircle,
  },
  {
    id: 'facebook',
    name: 'Facebook Page',
    handle: 'fb.com/devforcode',
    desc: 'ติดตามอัปเดตเวอร์ชันใหม่และโปรโมชัน',
    badge: 'ข่าวสาร',
    href: '#',
    icon: Globe,
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'github.com/devforcode',
    desc: 'คู่มือเอกสาร Changelog และแจ้งรายงานบัค',
    badge: 'เอกสาร',
    href: '#',
    icon: Code2,
  },
  {
    id: 'email',
    name: 'Email Support',
    handle: 'support@devforcode.com',
    desc: 'ติดต่องานธุรกิจ ขอใบเสนอราคา หรือพาร์ทเนอร์',
    badge: 'ธุรกิจ',
    href: 'mailto:support@devforcode.com',
    icon: Mail,
  },
];

const TOPICS = [
  'สอบถามสินค้า',
  'แจ้งปัญหาเติมเงิน',
  'ช่วยติดตั้งสคริปต์',
  'สั่งทำระบบพิเศษ',
] as const;

const FAQS = [
  {
    q: 'หลังชำระเงินแล้วจะได้รับไฟล์สคริปต์ทันทีเลยไหม?',
    a: 'ใช่ครับ ระบบจะปลดล็อกสิทธิ์ดาวน์โหลดและออก License ให้อัตโนมัติทันทีหลังคำสั่งซื้อสำเร็จ สามารถดาวน์โหลดจากหน้าโปรไฟล์ได้ตลอด 24 ชั่วโมง',
  },
  {
    q: 'เติมเงินด้วยซองอั่งเปาแล้วเครดิตไม่เข้า ต้องทำอย่างไร?',
    a: 'ตรวจสอบว่าได้ตั้งค่าซองแบบ "แบ่งจำนวนเงินเท่ากัน" และผู้รับ 1 คน จากนั้นส่งลิ้งก์ซองพร้อมชื่อผู้ใช้ผ่านฟอร์มด้านซ้ายหรือ Discord ทีมงานจะตรวจสอบให้ทันที',
  },
  {
    q: 'หากติดตั้งไม่เป็น มีทีมงานช่วยดูแลไหม?',
    a: 'มีครับ ทุกสคริปต์มาพร้อมคู่มือภาษาไทยแบบละเอียด และสามารถทักทีมนักพัฒนาใน Discord เพื่อขอคำแนะนำการติดตั้งได้ตลอดเวลา',
  },
  {
    q: 'สามารถนำโค้ดไปปรับแต่งเพิ่มเติมเองได้หรือไม่?',
    a: 'ได้เต็มที่ครับ ซอร์สโค้ดถูกเขียนอย่างเป็นระเบียบ รองรับการต่อยอดและปรับแต่งให้เข้ากับแบรนด์ธุรกิจของคุณ',
  },
];

export default function ContactClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPICS[0]);
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard permission errors silently
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) return;

    setIsSending(true);
    setTimeout(() => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setIsSending(false);
      setTicketId(`#DFC-${randomNum}`);
      setName('');
      setContactInfo('');
      setMessage('');
    }, 1000);
  };

  return (
    <div className="relative overflow-hidden">
      {/* Subtle architectural grid & floating orb */}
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
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-bg-card px-4 py-1.5 text-xs font-medium text-text-secondary mb-5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1A1A2E]/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1A1A2E]" />
            </span>
            <span className="font-body">
              ทีมงานพร้อมให้บริการ • ตอบกลับเฉลี่ย &lt; 15 นาที
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary">
            ติดต่อทีมงาน
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-text-secondary font-body leading-relaxed">
            มีคำถามเกี่ยวกับสคริปต์ การเติมเงิน หรืออยากปรึกษาเรื่องการปรับแต่งระบบ
            เลือกช่องทางที่สะดวกหรือส่งข้อความหาเราได้โดยตรง
          </p>
        </div>

        {/* ── Bento Channel Grid (4 Cards) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {CHANNELS.map((channel, index) => {
            const Icon = channel.icon;
            const isCopied = copiedId === channel.id;
            return (
              <div
                key={channel.id}
                className="group relative flex flex-col justify-between rounded-[1.75rem] border border-border bg-bg-card p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-[#1A1A2E]/20 hover:bg-white hover:shadow-[0_20px_40px_-16px_rgba(0,0,0,0.08)] animate-fade-in-up"
                style={{ animationDelay: `${0.06 * index}s` }}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1A1A2E] text-white transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-lg bg-bg-secondary border border-border px-2.5 py-1 text-[11px] font-medium text-text-secondary font-body">
                      {channel.badge}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-text-primary">
                    {channel.name}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-secondary font-body">
                    {channel.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-border/80 flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-xs text-text-primary">
                    {channel.handle}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(channel.id, channel.handle)}
                      title="คัดลอก"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-white text-text-secondary transition-all hover:border-accent-primary hover:text-text-primary cursor-pointer"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-accent-primary" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <a
                      href={channel.href}
                      title={`เปิด ${channel.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A1A2E] text-white transition-transform hover:scale-105"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Lower Split: Support Ticket Form + FAQ Accordion ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Direct Message / Ticket Form (7 cols) */}
          <div
            className="lg:col-span-7 rounded-[2rem] border border-border bg-white p-6 sm:p-8 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.06)] animate-fade-in-up"
            style={{ animationDelay: '0.15s' }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-bg-secondary border border-border text-accent-primary">
                <HeadphonesIcon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-text-primary">
                  ส่งข้อความถึงทีมงาน
                </h2>
                <p className="text-xs text-text-secondary font-body">
                  เปิด Ticket ออนไลน์ พร้อมรับการติดต่อกลับผ่านช่องทางที่คุณสะดวก
                </p>
              </div>
            </div>

            {ticketId ? (
              <div className="rounded-2xl border border-[#1A1A2E]/15 bg-bg-card p-8 text-center animate-fade-in-up">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1A1A2E] text-white shadow-md">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <span className="inline-block rounded-lg bg-white border border-border px-3 py-1 font-mono text-xs font-semibold text-text-primary mb-3">
                  TICKET {ticketId}
                </span>
                <h3 className="font-display text-xl font-bold text-text-primary">
                  รับข้อความของคุณเรียบร้อยแล้ว
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary font-body leading-relaxed">
                  ทีมงานจะตรวจสอบรายละเอียดและติดต่อกลับหาคุณโดยเร็วที่สุด
                </p>
                <button
                  type="button"
                  onClick={() => setTicketId(null)}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent-primary px-5 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90 cursor-pointer"
                >
                  ส่งข้อความเพิ่มเติม
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Topic Selector Pills */}
                <div className="space-y-2">
                  <label className="block font-body text-sm font-semibold text-text-primary">
                    หัวข้อที่ต้องการติดต่อ
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium font-body transition-all cursor-pointer ${
                            active
                              ? 'bg-accent-primary text-white shadow-sm'
                              : 'bg-bg-card border border-border text-text-secondary hover:border-[#1A1A2E]/25 hover:text-text-primary'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name + Contact Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block font-body text-sm font-semibold text-text-primary"
                    >
                      ชื่อของคุณ
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="เช่น พัฒน์ / ชื่อผู้ใช้"
                      className="w-full rounded-xl border border-border bg-bg-card px-4 py-3 text-sm text-text-primary font-body placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-channel"
                      className="block font-body text-sm font-semibold text-text-primary"
                    >
                      Discord หรือ อีเมลสำหรับติดต่อกลับ
                    </label>
                    <input
                      id="contact-channel"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="username หรือ email@example.com"
                      className="w-full rounded-xl border border-border bg-bg-card px-4 py-3 text-sm text-text-primary font-body placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block font-body text-sm font-semibold text-text-primary"
                  >
                    รายละเอียดเพิ่มเติม
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="พิมพ์คำถามหรือรายละเอียดปัญหาที่พบ..."
                    className="w-full resize-none rounded-xl border border-border bg-bg-card px-4 py-3 text-sm text-text-primary font-body placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary focus:bg-white transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full group flex items-center justify-center gap-2 rounded-xl bg-accent-primary py-3.5 px-6 font-body text-sm font-bold text-white transition-all duration-300 hover:shadow-[0_12px_28px_rgba(26,26,46,0.22)] hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>กำลังส่งข้อความ...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span>ส่งข้อความถึงทีมงาน</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* RIGHT: Service Hours + FAQ Accordion (5 cols) */}
          <div
            className="lg:col-span-5 space-y-6 animate-fade-in-up"
            style={{ animationDelay: '0.25s' }}
          >
            {/* Dark Concierge Status Card */}
            <div
              className="rounded-[2rem] p-6 sm:p-7 text-white shadow-[0_20px_40px_-16px_rgba(26,26,46,0.3)]"
              style={{
                background:
                  'linear-gradient(145deg, #1A1A2E 0%, #3A3A52 100%)',
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 border border-white/15">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/60 font-body">
                    เวลาทำการซัพพอร์ต
                  </p>
                  <p className="font-display text-base font-bold">
                    ทุกวัน 09:00 – 24:00 น.
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-white/75 font-body">
                ระบบเติมเงินซองอั่งเปาและรับไฟล์สคริปต์ทำงานอัตโนมัติตลอด 24 ชั่วโมง
                หากพบปัญหาด่วนสามารถเปิด Ticket ใน Discord ได้ทันที
              </p>
            </div>

            {/* FAQ Accordion */}
            <div className="rounded-[2rem] border border-border bg-bg-card p-6 sm:p-7">
              <h2 className="font-display text-lg font-bold text-text-primary mb-4">
                คำถามที่พบบ่อย
              </h2>

              <div className="space-y-3">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-2xl border border-border bg-white transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer"
                      >
                        <span className="font-body text-xs sm:text-sm font-semibold text-text-primary">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-text-primary' : ''
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-4 pb-4 text-xs leading-relaxed text-text-secondary font-body">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
