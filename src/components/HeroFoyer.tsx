import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownLeft, MessageCircle } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';

const SCOPE_HIGHLIGHTS = [
  { label: 'الوحدات', value: 'فلل · شقق · محلات ومكاتب' },
  { label: 'أنظمة التعاقد', value: 'توريد وتركيب أو إشراف بالنسبة' },
  { label: 'نطاق الأعمال', value: 'من التأسيس حتى التسليم النهائي' },
  { label: 'الإضاءة والخامات', value: 'جبسوم بورد · خشب · بورسلين · سيكوريت' },
];

export function HeroFoyer() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle compositor-only parallax depth simulating walking into the foyer
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label="مدخل الفيلا — مستقبل الديكور"
      className="relative bg-[#141416] text-[#F7F5F0]"
    >
      {/* Full-bleed Villa Foyer Frame */}
      <div className="relative min-h-[88svh] md:min-h-[92svh] flex items-end overflow-hidden">
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="absolute inset-0 will-change-transform"
        >
          <ResilientImage
            src="/src/assets/images/hero_villa_foyer_1797707476855.jpg"
            alt="مدخل فيلا فاخرة مكتملة التشطيب من مستقبل الديكور بجدران عاجية وأسقف جبسوم بورد مضاءة دافئاً وتجاليد خشب الجوز"
            className="w-full h-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
          />
        </motion.div>

        {/* Measured architectural scrim + 2700K top spotlight wash */}
        <div className="absolute inset-0 warm-foyer-scrim pointer-events-none" aria-hidden="true" />
        <div
          className="absolute inset-x-0 top-0 h-[55%] warm-spot-glow pointer-events-none"
          aria-hidden="true"
        />

        {/* Hero Narrative */}
        <motion.div
          style={{ y: copyY }}
          className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 pt-36 pb-14 md:pb-20 will-change-transform"
        >
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm md:text-[15px] text-[#D9BC79] font-medium tracking-[0.02em] mb-4"
            >
              {SITE_CONFIG.brandName} · {SITE_CONFIG.brandEnglish}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold leading-[1.2] text-[clamp(2.25rem,4.6vw,3.9rem)] text-[#F7F5F0]"
            >
              توريد وتركيب — أو إشراف بالنسبة
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-base md:text-lg text-[#F7F5F0]/86 leading-[1.85] max-w-[58ch]"
            >
              ادخل تجربة التشطيب المعماري الهادئ للفلل والشقق والمساحات التجارية: أسقف جبسوم بورد
              بإضاءة دافئة، تجاليد خشب وWPC، بديل رخام وبورسلين، أبواب تركي مصفحة، وزجاج سيكوريت
              بتفاصيل مضبوطة من التأسيس حتى تسليم المفتاح.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#room-tour"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-[#C6A355] text-[#141416] hover:bg-[#D9BC79] transition-colors whitespace-nowrap shrink-0"
              >
                <span>ابدأ جولة الفراغات</span>
                <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium border border-[#F7F5F0]/40 text-[#F7F5F0] hover:border-[#D9BC79] hover:text-[#D9BC79] bg-[#141416]/35 backdrop-blur-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>تواصل عبر واتساب</span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Full-width Architectural Scope Strip directly below hero */}
      <div className="bg-[#141416] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-white/10">
          {SCOPE_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="py-5 sm:px-6 first:sm:pr-0 last:sm:pl-0">
              <p className="text-xs text-[#D9BC79] mb-1">{item.label}</p>
              <p className="text-sm font-medium text-[#F7F5F0]/92">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
