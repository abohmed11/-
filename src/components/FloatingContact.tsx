import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';

export function FloatingContact() {
  return (
    <div
      aria-label="تواصل سريع"
      className="fixed bottom-4 left-4 z-30 flex items-center gap-2"
    >
      <a
        href={SITE_CONFIG.contact.phoneHref}
        aria-label="اتصال هاتفي مباشر"
        className="w-11 h-11 inline-flex items-center justify-center bg-[#141416] text-[#F7F5F0] border border-[#C6A355]/45 hover:bg-[#6E472B] transition-colors shadow-lg"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل مباشر عبر واتساب"
        className="h-11 px-4 inline-flex items-center gap-2 bg-[#C6A355] text-[#141416] hover:bg-[#D9BC79] text-xs font-bold transition-colors shadow-lg whitespace-nowrap shrink-0"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span className="hidden sm:inline">واتساب</span>
      </a>
    </div>
  );
}
