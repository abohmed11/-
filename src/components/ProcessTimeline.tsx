import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_MILESTONES } from '../data/processAndFaqData';

export function ProcessTimeline() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 75%', 'end 65%'],
  });

  // Compositor-only vertical progress fill on the architectural rail
  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-20 md:py-28 bg-[#FCFBF8] text-[#141416] border-b border-[#141416]/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Heading Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <p className="text-xs text-[#6E472B] mb-2">03 · خط السير المعماري</p>
            <h2
              id="process-heading"
              className="font-display text-3xl md:text-4xl font-bold text-[#141416] leading-tight"
            >
              من أول معاينة حتى تسليم المفتاح
            </h2>
            <p className="mt-4 text-[15px] text-[#5A554C] leading-[1.85]">
              مسار عمل واضح من 5 مراحل متتابعة يمنع التعارض بين الصنايعية ويحفظ ميزانيتك وجودة كل
              تفصيلة في مكانها الصحيح.
            </p>
          </motion.div>

          {/* Vertical Architectural Rail */}
          <div ref={railRef} className="lg:col-span-8 relative pr-10 sm:pr-14">
            {/* Base hairline rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 right-3.5 sm:right-5 w-[1px] bg-[#141416]/15"
            />
            {/* Scroll-driven champagne gold rail */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: progressScaleY, transformOrigin: 'top' }}
              className="absolute top-2 bottom-2 right-3.5 sm:right-5 w-[2px] -mr-[0.5px] bg-[#C6A355] will-change-transform"
            />

            <ol className="divide-y divide-[#141416]/12">
              {PROCESS_MILESTONES.map((step, idx) => (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative py-8 first:pt-0 last:pb-0"
                >
                  {/* Milestone Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -right-[33px] sm:-right-[45px] w-4 h-4 bg-[#FCFBF8] border border-[#C6A355] flex items-center justify-center ${
                      idx === 0 ? 'top-1' : 'top-9'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 bg-[#141416]" />
                  </span>

                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-2">
                    <span className="font-display text-sm font-bold text-[#C6A355] tabular-nums">
                      {step.number}
                    </span>
                    <span className="text-xs text-[#6E472B]">{step.phaseLabel}</span>
                  </div>

                  <h3 className="font-display text-xl md:text-2xl font-bold text-[#141416]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] text-[#5A554C] leading-[1.85] max-w-[60ch]">
                    {step.summary}
                  </p>
                  <p className="mt-3 text-xs text-[#141416]/78">
                    <span className="font-semibold text-[#6E472B]">المخرجات: </span>
                    {step.deliverable}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
