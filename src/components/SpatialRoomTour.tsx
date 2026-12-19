import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpLeft } from 'lucide-react';
import { ROOM_ZONES } from '../data/roomsData';
import { ResilientImage } from './ResilientImage';
import { buildWhatsAppUrl } from '../data/siteConfig';

function ArchitecturalBlueprintDiagram() {
  return (
    <div className="relative w-full h-full min-h-[340px] lg:min-h-[460px] bg-[#141416] blueprint-grid p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-xs text-[#D9BC79] border-b border-[#C6A355]/25 pb-3">
        <span>مخطط تنفيذي · تأسيس وتشطيب</span>
        <span className="tabular-nums" dir="ltr">
          SCALE 1:50
        </span>
      </div>

      {/* Clean inline SVG architectural schematic */}
      <svg
        viewBox="0 0 600 340"
        className="w-full h-auto my-4"
        role="img"
        aria-label="رسم هندسي تخطيطي يوضح توزيع نقاط الكهرباء والسباكة ومسارات الإضاءة وتجاليد الخشب داخل الوحدة"
      >
        {/* Outer architectural walls */}
        <rect
          x="36"
          y="28"
          width="528"
          height="284"
          fill="none"
          stroke="#F7F5F0"
          strokeWidth="2.2"
        />
        {/* Inner partition walls */}
        <line x1="250" y1="28" x2="250" y2="195" stroke="#F7F5F0" strokeWidth="1.6" />
        <line x1="250" y1="240" x2="250" y2="312" stroke="#F7F5F0" strokeWidth="1.6" />
        <line x1="250" y1="168" x2="564" y2="168" stroke="#F7F5F0" strokeWidth="1.6" />

        {/* Gypsum ceiling cove lighting dashed lines */}
        <rect
          x="56"
          y="48"
          width="174"
          height="244"
          fill="none"
          stroke="#C6A355"
          strokeWidth="1.2"
          strokeDasharray="6 5"
        />
        <rect
          x="270"
          y="48"
          width="274"
          height="100"
          fill="none"
          stroke="#C6A355"
          strokeWidth="1.2"
          strokeDasharray="6 5"
        />

        {/* Walnut / WPC cladding highlight strip */}
        <line x1="42" y1="68" x2="42" y2="270" stroke="#9B6A45" strokeWidth="6" />
        <line x1="280" y1="34" x2="460" y2="34" stroke="#9B6A45" strokeWidth="5" />

        {/* Plumbing feed & drainage lines (subtle warm stone-blue contrast) */}
        <path
          d="M 420 184 L 420 292 L 544 292"
          fill="none"
          stroke="#7FA2B8"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
        <circle cx="420" cy="212" r="5" fill="#141416" stroke="#7FA2B8" strokeWidth="1.5" />
        <circle cx="496" cy="292" r="5" fill="#141416" stroke="#7FA2B8" strokeWidth="1.5" />

        {/* Recessed 2700K spot fixtures */}
        {[
          [92, 82],
          [194, 82],
          [92, 170],
          [194, 170],
          [92, 258],
          [194, 258],
          [320, 98],
          [408, 98],
          [496, 98],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="9" fill="rgba(217,188,121,0.16)" />
            <circle cx={cx} cy={cy} r="3" fill="#D9BC79" />
          </g>
        ))}

        {/* Main Armored Door swing arc */}
        <path
          d="M 250 195 A 45 45 0 0 1 205 240"
          fill="none"
          stroke="#D9BC79"
          strokeWidth="1.2"
        />
        <line x1="250" y1="195" x2="205" y2="195" stroke="#D9BC79" strokeWidth="1.5" />

        {/* Dimension labels */}
        <text
          x="143"
          y="148"
          textAnchor="middle"
          fill="#F7F5F0"
          fontSize="13"
          fontFamily="Cairo, sans-serif"
          fontWeight="600"
        >
          الريسبشن الرئيسي
        </text>
        <text
          x="143"
          y="196"
          textAnchor="middle"
          fill="#D9BC79"
          fontSize="10"
          fontFamily="IBM Plex Sans Arabic, sans-serif"
        >
          جبسوم · تراك · تجاليد
        </text>

        <text
          x="408"
          y="80"
          textAnchor="middle"
          fill="#F7F5F0"
          fontSize="12"
          fontFamily="Cairo, sans-serif"
          fontWeight="600"
        >
          الغرف والممر
        </text>
        <text
          x="408"
          y="128"
          textAnchor="middle"
          fill="#F7F5F0"
          fillOpacity="0.72"
          fontSize="10"
          fontFamily="IBM Plex Sans Arabic, sans-serif"
        >
          باركيه · أبواب تركي
        </text>

        <text
          x="335"
          y="236"
          textAnchor="middle"
          fill="#F7F5F0"
          fontSize="12"
          fontFamily="Cairo, sans-serif"
          fontWeight="600"
        >
          المناطق الرطبة
        </text>
        <text
          x="335"
          y="258"
          textAnchor="middle"
          fill="#7FA2B8"
          fontSize="10"
          fontFamily="IBM Plex Sans Arabic, sans-serif"
        >
          سباكة وعزل واختبار ضغط
        </text>
      </svg>

      {/* Schematic Legend */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F7F5F0]/75 border-t border-white/10 pt-3">
        <span className="inline-flex items-center gap-2">
          <span className="w-4 h-[2px] bg-[#C6A355]" aria-hidden="true" />
          إضاءة جبسوم 2700K
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-4 h-[3px] bg-[#9B6A45]" aria-hidden="true" />
          تجاليد خشب وWPC
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-4 h-[2px] bg-[#7FA2B8]" aria-hidden="true" />
          تأسيس سباكة وعزل
        </span>
      </div>
    </div>
  );
}

export function SpatialRoomTour() {
  const [activeId, setActiveId] = useState(ROOM_ZONES[0].id);
  const activeRoom = ROOM_ZONES.find((room) => room.id === activeId) ?? ROOM_ZONES[0];

  return (
    <section
      id="room-tour"
      aria-labelledby="room-tour-heading"
      className="py-20 md:py-28 bg-[#F7F5F0] text-[#141416] border-b border-[#141416]/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#141416]/12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#6E472B] mb-2">
              01 · جولة داخل الفراغ المعماري
            </p>
            <h2
              id="room-tour-heading"
              className="font-display text-3xl md:text-4xl font-bold text-[#141416] leading-tight"
            >
              تجوّل بين الغرف والخدمات كما لو كانت وحدتك مكتملة
            </h2>
          </div>
          <p className="text-sm md:text-[15px] text-[#5A554C] max-w-[44ch] leading-relaxed">
            اختر الفراغ للاطلاع على بنود التنفيذ، الخامات المعتمدة، وتوزيع الإضاءة الدافئة
            المناسب له.
          </p>
        </motion.div>

        {/* Interactive Blueprint Tabs */}
        <div
          role="tablist"
          aria-label="فراغات الوحدة السكنية والتجارية"
          className="flex items-center gap-2 overflow-x-auto py-6 -mx-1 px-1"
        >
          {ROOM_ZONES.map((room) => {
            const isActive = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`panel-${room.id}`}
                onClick={() => setActiveId(room.id)}
                className={`relative px-5 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                  isActive
                    ? 'bg-[#141416] text-[#F7F5F0] border-[#141416]'
                    : 'bg-transparent text-[#5A554C] border-[#141416]/15 hover:border-[#6E472B]/50 hover:text-[#141416]'
                }`}
              >
                <span className={`ml-2 tabular-nums text-xs ${isActive ? 'text-[#D9BC79]' : 'text-[#6E472B]'}`}>
                  {room.number}
                </span>
                {room.label}
              </button>
            );
          })}
        </div>

        {/* Active Room Architectural Split */}
        <AnimatePresence mode="wait">
          <motion.article
            key={activeRoom.id}
            id={`panel-${activeRoom.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2"
          >
            {/* Visual Side (7 columns) */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-[#EFECE4]">
                {activeRoom.visualType === 'blueprint' ? (
                  <ArchitecturalBlueprintDiagram />
                ) : (
                  <>
                    <ResilientImage
                      src={activeRoom.image!}
                      alt={activeRoom.imageAlt!}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141416]/75 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <p className="absolute bottom-4 right-5 left-5 text-xs text-[#F7F5F0]/90">
                      {activeRoom.lightingMood}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Specification Side (5 columns) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#6E472B] mb-2">
                  المساحة {activeRoom.number} · مواصفات التنفيذ
                </p>
                <h3 className="font-display text-2xl md:text-[26px] font-bold text-[#141416] leading-snug">
                  {activeRoom.headline}
                </h3>
                <p className="mt-4 text-[15px] text-[#5A554C] leading-[1.85]">
                  {activeRoom.summary}
                </p>

                <dl className="mt-8 divide-y divide-[#141416]/10 border-t border-b border-[#141416]/10">
                  {activeRoom.disciplines.map((item) => (
                    <div key={item.title} className="py-4">
                      <dt className="font-display text-sm font-bold text-[#141416] mb-1">
                        {item.title}
                      </dt>
                      <dd className="text-sm text-[#5A554C] leading-relaxed">{item.spec}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4">
                <a
                  href={buildWhatsAppUrl(`مرحباً مستقبل الديكور، ${activeRoom.whatsappTopic}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#141416] border-b border-[#C6A355] pb-1.5 hover:text-[#6E472B] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>اسأل عن تكلفة هذا البند</span>
                  <ArrowUpLeft className="w-4 h-4" aria-hidden="true" />
                </a>
                <span className="text-xs text-[#5A554C] tabular-nums">
                  {activeRoom.number} / 0{ROOM_ZONES.length}
                </span>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
