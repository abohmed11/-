import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const NAV_LINKS = [
  { href: '#room-tour', label: 'جولة الفراغات' },
  { href: '#execution-models', label: 'أنظمة التنفيذ' },
  { href: '#catalog', label: 'كتالوج الأعمال' },
  { href: '#process', label: 'مراحل العمل' },
  { href: '#faq', label: 'الأسئلة' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#141416]/94 backdrop-blur-md border-b border-[#C6A355]/20 text-[#F7F5F0]'
            : 'bg-gradient-to-b from-[#141416]/72 via-[#141416]/32 to-transparent text-[#F7F5F0]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#hero"
            className="font-display text-lg md:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 text-[#F7F5F0] hover:text-[#D9BC79] transition-colors"
          >
            {SITE_CONFIG.brandName}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F7F5F0]/88"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#D9BC79] transition-colors after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1px] after:bg-[#C6A355] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold bg-[#C6A355] text-[#141416] hover:bg-[#D9BC79] transition-colors whitespace-nowrap shrink-0"
            >
              اطلب معاينة
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F7F5F0] hover:text-[#D9BC79] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-30 md:hidden bg-[#141416] border-b border-[#C6A355]/25 text-[#F7F5F0]"
          >
            <nav aria-label="قائمة الجوال" className="px-6 py-6 flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-base font-medium text-[#F7F5F0]/90 hover:text-[#D9BC79] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-5">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center py-3 px-5 text-sm font-semibold bg-[#C6A355] text-[#141416] hover:bg-[#D9BC79] transition-colors"
                >
                  اطلب معاينة الآن
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
