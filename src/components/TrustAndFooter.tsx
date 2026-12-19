import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Facebook, MessageCircle, Minus, Phone, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/processAndFaqData';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';

const FOOTER_LINKS = [
  { href: '#room-tour', label: 'جولة الفراغات' },
  { href: '#execution-models', label: 'أنظمة التنفيذ' },
  { href: '#catalog', label: 'كتالوج الأعمال' },
  { href: '#process', label: 'مراحل العمل' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export function TrustAndFooter() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <>
      {/* Local Trust: Service Areas & FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="py-20 md:py-28 bg-[#EFECE4] text-[#141416]"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Service Areas Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-xs text-[#6E472B] mb-2">04 · نطاق الخدمة</p>
              <h2 className="font-display text-3xl font-bold text-[#141416] leading-tight">
                نصل لموقعك أينما كان مشروعك
              </h2>
              <p className="mt-4 text-[15px] text-[#5A554C] leading-[1.85]">
                معاينات ميدانية وتنفيذ وإشراف للفلل والشقق السكنية والمحلات التجارية والمكاتب في
                أبرز المدن والمجتمعات العمرانية.
              </p>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 border-t border-[#141416]/12 pt-6">
                {SITE_CONFIG.serviceAreas.map((area) => (
                  <li key={area} className="text-sm font-medium text-[#141416]/90">
                    {area}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* FAQ Accordion Column */}
            <div className="lg:col-span-7">
              <div className="pb-5 border-b border-[#141416]/15">
                <p className="text-xs text-[#6E472B] mb-2">إجابات سريعة</p>
                <h2
                  id="faq-heading"
                  className="font-display text-3xl font-bold text-[#141416] leading-tight"
                >
                  الأسئلة الأكثر شيوعاً قبل التعاقد
                </h2>
              </div>

              <div className="divide-y divide-[#141416]/12 border-b border-[#141416]/12">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <h3>
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                          aria-expanded={isOpen}
                          aria-controls={`answer-${item.id}`}
                          className="w-full py-5 flex items-center justify-between gap-6 text-right hover:text-[#6E472B] transition-colors"
                        >
                          <span className="font-display text-base md:text-[17px] font-bold text-[#141416]">
                            {item.question}
                          </span>
                          <span className="text-[#6E472B] shrink-0" aria-hidden="true">
                            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          </span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`answer-${item.id}`}
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="pb-5 pl-8"
                          >
                            <p className="text-sm md:text-[15px] text-[#5A554C] leading-[1.85]">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Callout & Semantic Footer */}
      <footer id="contact" className="relative bg-[#141416] text-[#F7F5F0] overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-56 warm-spot-glow pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-20 pb-12">
          {/* Direct Consultation CTA Band */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-white/12 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs text-[#D9BC79] mb-3">ابدأ مشروعك بخطوة واضحة</p>
              <h2 className="font-display text-3xl md:text-5xl font-bold leading-[1.2] text-[#F7F5F0]">
                جاهز لتشطيب وحدتك بهدوء ودقة معمارية؟
              </h2>
              <p className="mt-4 text-[15px] text-[#F7F5F0]/76 leading-[1.85] max-w-[54ch]">
                تواصل معنا مباشرة لحجز معاينة ميدانية أو إرسال صور وحدتك على واتساب للحصول على
                توجيه مبدئي بين التوريد والتركيب أو الإشراف الهندسي بالنسبة.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-[#C6A355] text-[#141416] hover:bg-[#D9BC79] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>محادثة واتساب مباشرة</span>
              </a>

              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium border border-white/30 text-[#F7F5F0] hover:border-[#D9BC79] hover:text-[#D9BC79] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {SITE_CONFIG.contact.phoneDisplay}
                </span>
              </a>

              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium border border-white/30 text-[#F7F5F0] hover:border-[#D9BC79] hover:text-[#D9BC79] transition-colors whitespace-nowrap shrink-0"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
                <span>فيسبوك</span>
              </a>
            </div>
          </div>

          {/* Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-white/10 text-sm">
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-bold text-[#F7F5F0]">
                {SITE_CONFIG.brandName}
              </p>
              <p className="text-xs text-[#D9BC79] mt-1">{SITE_CONFIG.brandEnglish}</p>
              <p className="mt-4 text-[#F7F5F0]/70 leading-relaxed max-w-[40ch]">
                {SITE_CONFIG.tagline} — حلول تشطيب وديكور داخلي للفلل والشقق والمساحات التجارية.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="font-display text-sm font-bold text-[#D9BC79] mb-4">أقسام الموقع</p>
              <ul className="space-y-2.5 text-[#F7F5F0]/78">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-[#D9BC79] transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3.5 text-[#F7F5F0]/80">
              <p className="font-display text-sm font-bold text-[#D9BC79] mb-4">بيانات التواصل</p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A355] shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  dir="ltr"
                  className="tabular-nums hover:text-[#D9BC79] transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Facebook className="w-4 h-4 text-[#C6A355] shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D9BC79] transition-colors"
                >
                  {SITE_CONFIG.social.facebookLabel}
                </a>
              </p>
            </div>
          </div>

          {/* Quiet Copyright & Developer Credit */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F7F5F0]/55">
            <p>
              © <span className="tabular-nums">{new Date().getFullYear()}</span>{' '}
              {SITE_CONFIG.brandName} ({SITE_CONFIG.brandEnglish}). جميع الحقوق محفوظة.
            </p>
            <p>{SITE_CONFIG.developerCredit}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
