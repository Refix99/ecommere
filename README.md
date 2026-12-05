<div align="center">

# Devforcode Ecommere

**แพลตฟอร์มจำหน่ายสคริปต์และซอร์สโค้ดพรีเมียมสำหรับนักพัฒนา**
ออกแบบในสไตล์ **Premium Monochrome (White / Charcoal)** พร้อมระบบเติมเงินซองอั่งเปา TrueMoney และคะแนน Lighthouse เต็ม 100 ทุกหมวด

![Next.js](https://img.shields.io/badge/Next.js-16.2.7-1A1A2E?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-1A1A2E?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-1A1A2E?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-1A1A2E?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-100%2F100-1A1A2E?style=for-the-badge&logo=lighthouse&logoColor=white)

</div>

---

## ภาพรวมโปรเจค (Overview)

**Devforcode Ecommere** เป็นเว็บแอปพลิเคชันสำหรับหน้าร้านจำหน่ายสคริปต์และซอร์สโค้ดคุณภาพสูง พัฒนาด้วย **Next.js 16 (App Router + Turbopack)** และ **Tailwind CSS v4** โดยเน้นความเรียบหรู โหลดไว และประสบการณ์การใช้งานที่ลื่นไหลในทุกอุปกรณ์

### จุดเด่นของระบบ
- **Premium Monochrome Design System**: โทนสีขาว–เทาเข้ม (`#FFFFFF`, `#F5F5F7`, `#1A1A2E`) สบายตา อ่านง่าย ผ่านเกณฑ์ WCAG AA contrast
- **Rich Micro-Interactions**: 3D Scroll Showcase, 3D Card Tilt, Spotlight Hover Glow, Scroll Reveal และ Infinite Tech Stack Marquee
- **Static Prerendered + Zero CLS**: ทุกหน้าถูก prerender ล่วงหน้า โหลดไวระดับ `0.2s` บน Desktop และ `0.8s` บน Mobile
- **SEO Ready**: รองรับ `metadataBase`, OpenGraph (`th_TH`), `/robots.txt` และ `/sitemap.xml` อัตโนมัติ

---

## ผลคะแนน Lighthouse (Production Build)

| เส้นทาง (Route) | โหมด | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | Mobile | **100** | **100** | **100** | **100** | 0.8 s | 0.8 s | 0 |
| `/` | Desktop | **100** | **100** | **100** | **100** | 0.2 s | 0.2 s | 0 |
| `/products` | Desktop | **100** | **100** | **100** | **100** | 0.2 s | 0.2 s | 0 |
| `/topup` | Desktop | **100** | **100** | **100** | **100** | 0.2 s | 0.2 s | 0 |
| `/contact` | Desktop | **100** | **100** | **100** | **100** | 0.2 s | 0.2 s | 0 |

---

## แผนผังการทำงานของเว็บไซต์ (Website Flows)

### 1. User Journey & Navigation Flow
เส้นทางการใช้งานหลักของลูกค้าตั้งแต่เข้าหน้าแรกจนถึงการเลือกสินค้า เติมเงิน และติดต่อทีมงาน

```mermaid
flowchart LR
    A["หน้าแรก (/)"] -->|"กด เริ่มกันเลย / เมนู สินค้า"| B["คลังสินค้า (/products)"]
    A -->|"เมนู เติมเงิน"| C["เติมเงินซองอั่งเปา (/topup)"]
    A -->|"เมนู ติดต่อ"| D["ติดต่อทีมงาน (/contact)"]
    A -->|"เข้าสู่ระบบ / สมัครสมาชิก"| E["Auth (/login, /register)"]

    B -->|"กรองหมวดหมู่ / ค้นหา / เรียงราคา"| B
    B -->|"ดูรายละเอียด"| B1["Quick-View Modal"]
    B1 -->|"เติมเงินเพื่อสั่งซื้อ"| C
    B -->|"สั่งซื้อ"| C

    C -->|"พบปัญหาการเติมเงิน"| D
```

### 2. โฟลว์การเติมเงินด้วยซองอั่งเปา TrueMoney (`/topup`)
รองรับเฉพาะช่องทาง **ซองอั่งเปา TrueMoney (ค่าธรรมเนียม 0%)** พร้อมตรวจรูปแบบลิ้งก์และแสดงสถานะซองแบบเรียลไทม์

```mermaid
flowchart TD
    S1["1. ผู้ใช้สร้างซองในแอป TrueMoney\n(แบ่งเท่ากัน • ผู้รับ 1 คน)"] --> S2["2. วางลิ้งก์ซองอั่งเปา\nhttps://gift.truemoney.com/campaign/?v=..."]
    S2 --> S3{"3. ตรวจสอบรูปแบบลิ้งก์\n(Real-time Regex Check)"}
    S3 -->|"รูปแบบไม่ถูกต้อง"| S4["แสดงคำแนะนำรูปแบบลิ้งก์\n+ การ์ดสถานะ: รอรูปแบบที่ถูกต้อง"]
    S3 -->|"รูปแบบถูกต้อง"| S5["ดึงรหัส Voucher แสดงบนการ์ด Live Preview\n+ สถานะ: พร้อมยืนยันรับซอง"]
    S5 --> S6{"4. ติ๊กยอมรับข้อกำหนด\nและกด ยืนยันการเติมเงิน"}
    S6 -->|"ยังไม่ติ๊ก"| S7["แจ้งเตือนให้ยอมรับข้อกำหนด"]
    S6 -->|"ครบถ้วน"| S8["ส่งคำขอตรวจสอบซองอั่งเปา\n(พร้อมเชื่อมต่อ API ฝั่งเซิร์ฟเวอร์)"]
```

### 3. โฟลว์หน้าติดต่อและเปิด Ticket (`/contact`)

```mermaid
flowchart LR
    C1["ผู้ใช้เข้าหน้า /contact"] --> C2["เลือกช่องทางด่วน\nDiscord / Facebook / GitHub / Email\n(คัดลอกได้ใน 1 คลิก)"]
    C1 --> C3["เปิด Ticket ผ่านฟอร์ม\nเลือกหัวข้อ -> กรอกข้อมูล -> ส่ง"]
    C3 --> C4["สร้างเลข Ticket อัตโนมัติ\nเช่น #DFC-XXXX"]
    C1 --> C5["เปิดอ่านคำถามที่พบบ่อย\n(FAQ Accordion)"]
```

---

## หน้าทั้งหมดในระบบ (Pages & Features)

| Route | คำอธิบาย | ฟีเจอร์หลัก |
| :--- | :--- | :--- |
| `/` | หน้า Landing Page | Hero, 3D Scroll Showcase (`1920 × 1080`), 3D Tilt WhyChooseUs, Spotlight Pricing, TechStack Marquee |
| `/products` | คลังสินค้า | Featured Spotlight, กรอบภาพตัวอย่าง `1920 × 1080`, กรองหมวดหมู่ (`ทั้งหมด`, `Test1`–`Test4`), ค้นหา, เรียงราคา, Quick-View Modal |
| `/topup` | เติมเงิน | รับเฉพาะซองอั่งเปา TrueMoney, กรอบวิดีโอ/คู่มือ `1920 × 1080` แบบคลิกดูขั้นตอนได้, ปุ่มวางจากคลิปบอร์ด, Live Envelope Preview |
| `/contact` | ติดต่อทีมงาน | สถานะทีมงานออนไลน์, Bento Channel Cards (Copy 1 คลิก), ฟอร์มเปิด Ticket, FAQ Accordion |
| `/login` | เข้าสู่ระบบ | ฟอร์มเข้าสู่ระบบด้วยชื่อผู้ใช้และรหัสผ่าน |
| `/register` | สมัครสมาชิก | ฟอร์มสร้างบัญชีใหม่พร้อมตรวจสอบรหัสผ่าน |
| `/robots.txt` | SEO Robots | สร้างอัตโนมัติจาก `src/app/robots.ts` |
| `/sitemap.xml` | SEO Sitemap | สร้างอัตโนมัติจาก `src/app/sitemap.ts` |

---

## โครงสร้างโปรเจค (Project Structure)

```text
ecommere/
├── public/                     # ไฟล์ Static assets
├── src/
│   ├── app/
│   │   ├── globals.css         # Design Tokens (Tailwind v4 @theme) & Keyframe Animations
│   │   ├── layout.tsx          # Root Layout, next/font/google (Outfit + Noto Sans Thai), Metadata
│   │   ├── page.tsx            # หน้าแรก (/)
│   │   ├── robots.ts           # สร้าง /robots.txt อัตโนมัติ
│   │   ├── sitemap.ts          # สร้าง /sitemap.xml อัตโนมัติ
│   │   ├── products/           # หน้าสินค้า (/products)
│   │   ├── topup/              # หน้าเติมเงินซองอั่งเปา (/topup)
│   │   ├── contact/            # หน้าติดต่อ & FAQ (/contact)
│   │   ├── login/              # หน้าเข้าสู่ระบบ (/login)
│   │   └── register/           # หน้าสมัครสมาชิก (/register)
│   ├── components/             # Header, Hero, Showcase, WhyChooseUs, Pricing, TechStack, Footer
│   └── hooks/
│       └── useScrollReveal.ts  # IntersectionObserver สำหรับ Scroll Reveal
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## วิธีติดตั้งและรันโปรเจค (Getting Started)

### ความต้องการของระบบ
- Node.js `20+`
- npm `10+`

### 1. ติดตั้งแพ็กเกจ
```bash
npm install
```

### 2. รันโหมดพัฒนา (Development)
```bash
npm run dev
```
เปิดดูหน้าเว็บได้ที่ [http://localhost:3000](http://localhost:3000)

### 3. ตรวจสอบโค้ดและบิลด์ Production
```bash
npm run lint
npm run build
npm run start
```

### ตัวแปรสภาพแวดล้อม (Environment Variables)
เมื่อนำไป Deploy จริง (เช่นบน Vercel) แนะนำให้ตั้งค่าตัวแปรนี้เพื่อให้ `sitemap.xml`, `robots.txt` และ OpenGraph ชี้ไปยังโดเมนจริง:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

---

## แนวทางการต่อยอดฝั่ง Backend

ปัจจุบันฟอร์ม `/login`, `/register`, `/topup` และ `/contact` ทำงานในโหมด Frontend UI พร้อมโครงสร้าง State และ Validation ครบถ้วน สามารถเชื่อมต่อ API ได้ทันทีในจุดต่อไปนี้:
1. **Authentication**: เชื่อมต่อ `/api/auth/login` และ `/api/auth/register` (หรือใช้ NextAuth / Better Auth / Clerk)
2. **TrueMoney Angpao Redeem**: เชื่อมต่อ Route Handler `/api/topup/angpao` ใน `src/app/topup/TopupClient.tsx` เพื่อตรวจสอบและรับยอดซองอั่งเปาจริง
3. **Products & Orders**: ดึงรายการสินค้าจริงจากฐานข้อมูลแทน mock array `PRODUCTS` ใน `src/app/products/ProductsCatalog.tsx`
4. **Support Ticket**: ส่งข้อมูลจาก `src/app/contact/ContactClient.tsx` ไปยัง Discord Webhook หรือระบบ Ticket Database
