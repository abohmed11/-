import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  type CatalogCategoryId,
  type CatalogItem,
} from '../data/catalogData';
import { ResilientImage } from './ResilientImage';
import { buildWhatsAppUrl } from '../data/siteConfig';

export function CatalogGallery() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategoryId>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedItem: CatalogItem | null =
    selectedIndex !== null ? (filteredItems[selectedIndex] ?? null) : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, filteredItems.length]);

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="py-20 md:py-28 bg-[#F7F5F0] text-[#141416] border-b border-[#141416]/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#141416]/12"
        >
          <div className="max-w-2xl">
            <p className="text-xs text-[#6E472B] mb-2">02 · معرض الأعمال والخامات</p>
            <h2
              id="catalog-heading"
              className="font-display text-3xl md:text-4xl font-bold text-[#141416] leading-tight"
            >
              كتالوج التشطيبات المصنّف حسب البند
            </h2>
          </div>
          <p className="text-sm md:text-[15px] text-[#5A554C] max-w-[44ch] leading-relaxed">
            تصفّح نماذج التنفيذ حسب القسم، واضغط على أي عمل لعرض تفاصيل الخامات بالحجم الكامل.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="تصنيفات كتالوج الأعمال"
          className="flex items-center gap-2 overflow-x-auto py-7 -mx-1 px-1"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category.id);
                  setSelectedIndex(null);
                }}
                className={`px-4 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors border ${
                  isActive
                    ? 'bg-[#141416] text-[#F7F5F0] border-[#141416]'
                    : 'bg-transparent text-[#5A554C] border-[#141416]/15 hover:border-[#6E472B]/50 hover:text-[#141416]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Clean Client-Facing Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-7 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              let spanClass = 'lg:col-span-6';
              let frameAspect = 'aspect-[4/3]';
              if (activeCategory === 'all') {
                if (idx === 0) {
                  spanClass = 'lg:col-span-7';
                  frameAspect = 'aspect-[4/3] lg:aspect-[16/10]';
                } else if (idx === 1) {
                  spanClass = 'lg:col-span-5';
                  frameAspect = 'aspect-[4/3] lg:aspect-[11/10]';
                } else if (idx === 2) {
                  spanClass = 'lg:col-span-5';
                  frameAspect = 'aspect-[4/3] lg:aspect-[11/10]';
                } else if (idx === 3) {
                  spanClass = 'lg:col-span-7';
                  frameAspect = 'aspect-[4/3] lg:aspect-[16/10]';
                } else {
                  spanClass = 'lg:col-span-6';
                  frameAspect = 'aspect-[4/3]';
                }
              } else if (filteredItems.length === 1) {
                spanClass = 'md:col-span-2 lg:col-span-8 lg:col-start-3';
                frameAspect = 'aspect-[16/10]';
              }
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col ${spanClass}`}
                >
                  <div
                    className={`relative w-full ${frameAspect} overflow-hidden bg-[#EFECE4] group`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`عرض صورة ${item.title} بالحجم الكامل`}
                      className="block w-full h-full text-right focus-visible:outline-2 focus-visible:outline-[#C6A355]"
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        className="absolute inset-0 bg-[#141416]/0 group-hover:bg-[#141416]/25 transition-colors duration-300 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#141416]/85 text-[#F7F5F0] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>تكبير العرض</span>
                        </span>
                      </div>
                    </button>
                  </div>

                  <div className="pt-4 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E472B]">
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#5A554C]">{item.locationLabel}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#141416] leading-snug">
                        <button
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          className="text-right hover:text-[#6E472B] transition-colors"
                        >
                          {item.title}
                        </button>
                      </h3>
                      <p className="mt-2 text-sm text-[#5A554C] leading-relaxed">
                        {item.materials.join(' · ')}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#141416]/94 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#141416] text-[#F7F5F0] border border-white/12 overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs text-[#D9BC79] truncate">
                  <span>{selectedItem.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F7F5F0]/70">{selectedItem.locationLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="إغلاق العرض المكبّر"
                  className="inline-flex items-center justify-center w-10 h-10 text-[#F7F5F0]/80 hover:text-[#D9BC79] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-[4/3] md:aspect-[16/10] bg-black flex items-center justify-center overflow-hidden">
                <ResilientImage
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  className="w-full h-full object-contain"
                  loading="eager"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null
                            ? null
                            : (prev - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      aria-label="الصورة السابقة"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-[#141416]/80 text-[#F7F5F0] hover:text-[#D9BC79] border border-white/15 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null ? null : (prev + 1) % filteredItems.length
                        )
                      }
                      aria-label="الصورة التالية"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-[#141416]/80 text-[#F7F5F0] hover:text-[#D9BC79] border border-white/15 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-6 py-5 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="max-w-2xl">
                  <h3 className="font-display text-lg font-bold text-[#F7F5F0]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#F7F5F0]/75 leading-relaxed">
                    {selectedItem.description}
                  </p>
                  <p className="mt-2 text-xs text-[#D9BC79]">
                    {selectedItem.materials.join(' · ')}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `مرحباً مستقبل الديكور، أعجبني نموذج "${selectedItem.title}" وأود الاستفسار عن تنفيذه.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-3 text-xs font-semibold bg-[#C6A355] text-[#141416] hover:bg-[#D9BC79] transition-colors whitespace-nowrap shrink-0"
                >
                  اطلب تنفيذ مماثل
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
