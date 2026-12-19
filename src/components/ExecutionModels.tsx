import { motion } from 'framer-motion';
import { ArrowUpLeft } from 'lucide-react';
import { EXECUTION_MODELS, SIGNATURE_MATERIALS } from '../data/processAndFaqData';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

export function ExecutionModels() {
  const [turnkey, supervision] = EXECUTION_MODELS;

  return (
    <section
      id="execution-models"
      aria-labelledby="execution-models-heading"
      className="bg-[#FCFBF8] text-[#141416]"
    >
      {/* Band 1: Asymmetric Obsidian Editorial Band — Turnkey Supply & Install */}
      <div className="relative bg-[#141416] text-[#F7F5F0] overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-64 warm-spot-glow pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#D9BC79] mb-3">{turnkey.kicker}</p>
                <h2
                  id="execution-models-heading"
                  className="font-display text-3xl md:text-4xl font-bold leading-tight text-[#F7F5F0]"
                >
                  {turnkey.title}
                </h2>
                <p className="mt-2 text-base text-[#D9BC79]/90 font-medium">{turnkey.subtitle}</p>
                <p className="mt-5 text-[15px] text-[#F7F5F0]/80 leading-[1.9] max-w-[60ch]">
                  {turnkey.summary}
                </p>

                <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-t border-white/12 pt-7">
                  {turnkey.highlights.map((point, index) => (
                    <li key={point} className="flex flex-col gap-1.5">
                      <span className="text-xs text-[#C6A355] tabular-nums">0{index + 1}</span>
                      <span className="text-sm text-[#F7F5F0]/88 leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#F7F5F0]/65 max-w-[42ch]">{turnkey.bestFor}</p>
                <a
                  href={buildWhatsAppUrl(turnkey.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#C6A355] text-[#141416] hover:bg-[#D9BC79] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{turnkey.ctaLabel}</span>
                  <ArrowUpLeft className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-[#1E1E22]">
                <ResilientImage
                  src="/src/assets/images/catalog_marble_porcelain_1797707477037.jpg"
                  alt="نموذج توريد وتركيب متكامل: حائط بديل رخام متطابق العروق مع أرضية بورسلين عاجي وفواصل نحاس"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141416]/85 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <p className="absolute bottom-4 right-5 left-5 text-xs text-[#D9BC79]">
                  {turnkey.scopeBadge}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Band 2: Warm Alabaster Editorial Split — Percentage-Based Supervision */}
      <div className="bg-[#EFECE4] text-[#141416] border-b border-[#141416]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 order-2 lg:order-1"
            >
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-[#E5DFD2]">
                <ResilientImage
                  src="/src/assets/images/catalog_site_handover_1797707479090.jpg"
                  alt="إشراف هندسي بالنسبة: مراجعة المخطط التنفيذي وجودة التقاء الباركيه بالبورسلين قبل التسليم"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141416]/80 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <p className="absolute bottom-4 right-5 left-5 text-xs text-[#F7F5F0]">
                  {supervision.scopeBadge}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#6E472B] mb-3">{supervision.kicker}</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight text-[#141416]">
                  {supervision.title}
                </h2>
                <p className="mt-2 text-base text-[#6E472B] font-medium">{supervision.subtitle}</p>
                <p className="mt-5 text-[15px] text-[#5A554C] leading-[1.9] max-w-[60ch]">
                  {supervision.summary}
                </p>

                <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-t border-[#141416]/12 pt-7">
                  {supervision.highlights.map((point, index) => (
                    <li key={point} className="flex flex-col gap-1.5">
                      <span className="text-xs text-[#6E472B] tabular-nums">0{index + 1}</span>
                      <span className="text-sm text-[#141416]/88 leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-6 border-t border-[#141416]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#5A554C] max-w-[42ch]">{supervision.bestFor}</p>
                <a
                  href={buildWhatsAppUrl(supervision.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#141416] text-[#F7F5F0] hover:bg-[#6E472B] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{supervision.ctaLabel}</span>
                  <ArrowUpLeft className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Signature Materials Swatch Ribbon */}
      <div className="bg-[#FCFBF8] border-b border-[#141416]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs text-[#6E472B] mb-1.5">لوحة الخامات المعمارية</p>
              <h3 className="font-display text-2xl font-bold text-[#141416]">
                انسجام الخامة مع الضوء هو سر الفخامة الهادئة
              </h3>
            </div>
            <p className="text-xs text-[#5A554C]">
              ألوان متناغمة قابلة للتخصيص حسب طراز كل وحدة
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SIGNATURE_MATERIALS.map((mat) => (
              <div key={mat.name} className="flex flex-col gap-3">
                <div
                  className="h-14 w-full border border-[#141416]/12"
                  style={{ backgroundColor: mat.tone }}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-sm font-bold text-[#141416]">{mat.name}</p>
                  <p className="text-xs text-[#6E472B] mt-0.5">{mat.origin}</p>
                  <p className="text-xs text-[#5A554C] mt-1 leading-relaxed">{mat.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
