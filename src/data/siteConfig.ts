/**
 * ملف الإعدادات المركزي لموقع "مستقبل الديكور" (Mostakbal El-Decor)
 * يمكنك تعديل أرقام الهواتف، الواتساب، المناطق الجغرافية، ورابط الموقع من هنا مباشرة.
 */

export const SITE_CONFIG = {
  brandName: 'مستقبل الديكور',
  brandEnglish: 'Mostakbal El-Decor',
  tagline: 'توريد وتركيب — أو إشراف بالنسبة',
  canonicalUrl: 'https://mostakbal-eldecor.example.com', // TODO: استبدل بالنطاق الفعلي

  // TODO: استبدل بيانات التواصل التالية بالبيانات الفعلية قبل النشر
  contact: {
    phoneDisplay: '+20 100 000 0000',
    phoneHref: 'tel:+201000000000',
    whatsappNumber: '201000000000', // بصيغة دولية بدون علامة + أو مسافات
    whatsappDefaultMessage:
      'مرحباً مستقبل الديكور، أود حجز معاينة والاستفسار عن تشطيب وحدتي (توريد وتركيب / إشراف بالنسبة).',
    email: 'info@mostakbal-eldecor.example.com',
    workingHours: 'السبت – الخميس · 10:00 صباحاً – 8:00 مساءً',
    officeNote: 'القاهرة الكبرى · معاينات ميدانية للفلل والشقق والمحلات التجارية',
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
    facebook: '#contact',
    instagram: '#contact',
  },

  developerCredit: 'تم التصميم والتطوير بعناية معمارية لـ مستقبل الديكور',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.contact.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
