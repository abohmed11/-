/**
 * ملف الإعدادات المركزي لموقع "مستقبل الديكور" (Mostakbal El-Decor)
 * يمكنك تعديل أرقام الهواتف، الواتساب، المناطق الجغرافية، ورابط الموقع من هنا مباشرة.
 */

export const SITE_CONFIG = {
  brandName: 'مستقبل الديكور',
  brandEnglish: 'Mostakbal El-Decor',
  tagline: 'توريد وتركيب — أو إشراف بالنسبة',
  canonicalUrl: 'https://mostakbal-eldecor.example.com', // TODO: استبدل بالنطاق الفعلي

  contact: {
    phoneDisplay: '+20 111 146 1441',
    phoneHref: 'tel:+201111461441',
    whatsappNumber: '201111461441', // بصيغة دولية بدون علامة + أو مسافات
    whatsappDefaultMessage:
      'مرحباً مستقبل الديكور، أود حجز معاينة والاستفسار عن تشطيب وحدتي (توريد وتركيب / إشراف بالنسبة).',
  },

  // TODO: عدّل أو أضف المناطق والمدن المستهدفة لتعزيز السيو المحلي (Local SEO)
  serviceAreas: [
    'القاهرة الجديدة والتجمع الخامس',
    'العاصمة الإدارية الجديدة',
    'الشيخ زايد',
    'السادس من أكتوبر',
    'مدينة نصر ومصر الجديدة',
    'المعادي والقطامية',
    'العبور والشروق ومدينتي',
    'الساحل الشمالي والعين السخنة',
  ],

  social: {
    facebook: 'https://www.facebook.com/share/192WJfz5bT/',
    facebookLabel: 'صفحة مستقبل الديكور على فيسبوك',
  },

  developerCredit: 'تم التصميم والتطوير بعناية معمارية لـ مستقبل الديكور',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.contact.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
