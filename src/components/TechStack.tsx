'use client';

import Image from 'next/image';

interface TechItem {
  name: string;
  iconPath: string;
}

// ใช้ Devicon (CDN) เพื่อแสดงโลโก้ของจริง
const allTechs: TechItem[] = [
  { name: 'HTML5', iconPath: 'html5/html5-original.svg' },
  { name: 'CSS3', iconPath: 'css3/css3-original.svg' },
  { name: 'JavaScript', iconPath: 'javascript/javascript-original.svg' },
  { name: 'TypeScript', iconPath: 'typescript/typescript-original.svg' },
  { name: 'React', iconPath: 'react/react-original.svg' },
  { name: 'Vue.js', iconPath: 'vuejs/vuejs-original.svg' },
  { name: 'Next.js', iconPath: 'nextjs/nextjs-original.svg' },
  { name: 'Svelte', iconPath: 'svelte/svelte-original.svg' },
  { name: 'Angular', iconPath: 'angular/angular-original.svg' },
  { name: 'Tailwind CSS', iconPath: 'tailwindcss/tailwindcss-original.svg' },
  { name: 'Node.js', iconPath: 'nodejs/nodejs-original.svg' },
  { name: 'Python', iconPath: 'python/python-original.svg' },
  { name: 'Go', iconPath: 'go/go-original.svg' },
  { name: 'Rust', iconPath: 'rust/rust-original.svg' },
  { name: 'PHP', iconPath: 'php/php-original.svg' },
  { name: 'Java', iconPath: 'java/java-original.svg' },
  { name: 'C#', iconPath: 'csharp/csharp-original.svg' },
  { name: 'Ruby', iconPath: 'ruby/ruby-original.svg' },
  { name: 'PostgreSQL', iconPath: 'postgresql/postgresql-original.svg' },
  { name: 'MongoDB', iconPath: 'mongodb/mongodb-original.svg' },
];

function TechBadge({ tech }: { tech: TechItem }) {
  const imageUrl = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.iconPath}`;

  return (
    <div
      className="
        group flex flex-shrink-0 items-center justify-center
        transition-all duration-300 ease-out
        hover:scale-110
      "
      title={tech.name}
    >
      <Image
        src={imageUrl}
        alt={tech.name}
        width={80}
        height={80}
        className="h-16 w-16 md:h-20 md:w-20 object-contain transition-all duration-500 opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0"
        unoptimized
      />
    </div>
  );
}

function MarqueeRow({
  items,
  duration = 40,
}: {
  items: TechItem[];
  duration?: number;
}) {
  const doubled = [...items, ...items];

  return (
    <div
      className="group flex w-full overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
      }}
    >
      <div
        className="flex gap-16 md:gap-24 hover:[animation-play-state:paused] pr-16 md:pr-24 items-center"
        style={{
          animation: `marquee ${duration}s linear infinite`,
        }}
      >
        {doubled.map((tech, index) => (
          <TechBadge key={`${tech.name}-${index}`} tech={tech} />
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8 bg-bg-primary">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center reveal">
          <h2 className="font-display text-2xl font-semibold text-text-secondary">
            ภาษาที่รองรับ
          </h2>
        </div>

        <div className="flex justify-center">
          <MarqueeRow items={allTechs} duration={45} />
        </div>
      </div>
    </section>
  );
}
