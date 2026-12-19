export type CatalogCategoryId =
  | 'all'
  | 'gypsum'
  | 'wood-wpc'
  | 'marble-porcelain'
  | 'doors-securit'
  | 'site-handover';

export interface CatalogCategory {
  id: CatalogCategoryId;
  label: string;
}

export interface CatalogItem {
  id: string;
  category: Exclude<CatalogCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  locationLabel: string;
  aspectClass: 'aspect-[4/3]' | 'aspect-[16/10]' | 'aspect-[4/5]';
  featured?: boolean;
  image: string;
  alt: string;
  materials: string[];
  description: string;
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  { id: 'all', label: 'الكل' },
  { id: 'gypsum', label: 'الأسقف والجبسوم بورد' },
  { id: 'wood-wpc', label: 'تجاليد الخشب والـ WPC' },
  { id: 'marble-porcelain', label: 'بديل الرخام والبورسلين' },
  { id: 'doors-securit', label: 'الأبواب والسيكوريت' },
  { id: 'site-handover', label: 'من قلب الموقع / قبل التسليم' },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'gypsum-reception-01',
    category: 'gypsum',
    categoryLabel: 'الأسقف والجبسوم بورد',
    title: 'سقف ريسبشن متعدد المستويات مع كرانيش فيوتك وتراك مغناطيسي',
    locationLabel: 'فيلا سكنية · التجمع الخامس',
    aspectClass: 'aspect-[4/3]',
    featured: true,
    image: '/src/assets/images/catalog_gypsum_ceiling_1797707476862.jpg',
    alt: 'سقف جبسوم بورد مودرن لريسبشن فيلا مع إضاءة مخفية دافئة 2700 كلفن وكرانيش فيوتك وتراك سبوت أسود',
    materials: ['جبسوم بورد أخضر وأبيض', 'كرانيش ماليزي وفيوتك', 'تراك مغناطيسي 2700K'],
    description:
      'تنفيذ دقيق للفواصل والمستويات الغاطسة مع تجهيز بيوت الستائر ومسارات التكييف وإخفاء ترانسات الإضاءة في أماكن صيانة مخفية.',
  },
  {
    id: 'wood-wpc-corridor-01',
    category: 'wood-wpc',
    categoryLabel: 'تجاليد الخشب والـ WPC',
    title: 'تجاليد جوز مضلعة مع وزرة نحاس شامبين وباركيه شيفرون',
    locationLabel: 'شقة مودرن · الشيخ زايد',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/catalog_wood_wpc_1797707477218.jpg',
    alt: 'تجاليد خشب وWPC بلون الجوز مع إضاءة خطية مخفية وأرضية باركيه شيفرون ووزرة شامبين ذهبي',
    materials: ['شرائح خشب وWPC', 'باركيه طبيعي شيفرون', 'وزرة ستانلس شامبين'],
    description:
      'محاذاة كاملة لخطوط الشرائح الرأسية مع إضاءة غاسلة من الأعلى تبرز عمق ملمس الخشب وتلتقي بنظافة مع أرضيات الباركيه.',
  },
  {
    id: 'marble-porcelain-01',
    category: 'marble-porcelain',
    categoryLabel: 'بديل الرخام والبورسلين',
    title: 'حائط محوري بديل رخام متطابق العروق مع بورسلين لامع',
    locationLabel: 'ريسبشن استقبال · العاصمة الإدارية',
    aspectClass: 'aspect-[4/3]',
    featured: true,
    image: '/src/assets/images/catalog_marble_porcelain_1797707477037.jpg',
    alt: 'حائط ديكوري بديل رخام متناظر العروق بفواصل نحاس شامبين وأرضية بورسلين عاجي مقاس كبير',
    materials: ['ألواح بديل رخام UV', 'فواصل ألومنيوم شامبين', 'بورسلين مصري ومستورد'],
    description:
      'توزيع العروق بنمط الكتاب المفتوح (Book-Match) مع فواصل معدنية دقيقة وتبليط بورسلين عاجي بمادة سقية مطابقة للون.',
  },
  {
    id: 'doors-securit-01',
    category: 'doors-securit',
    categoryLabel: 'الأبواب والسيكوريت',
    title: 'باب تركي مصفح بلمسة الجوز مع قاطع زجاج سيكوريت',
    locationLabel: 'مدخل جناح استقبال · أكتوبر',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/catalog_doors_securit_1797707478956.jpg',
    alt: 'باب تركي مصفح بلون فحمي وخشب جوز مع مقبض شامبين وقاطع زجاج تريبلكس سيكوريت شفاف بإطار أسود',
    materials: ['باب تركي مصفح', 'زجاج تريبلكس وسيكوريت', 'قطاعات سوداء مطفية'],
    description:
      'توازن بين الأمان والانفتاح البصري: باب مصفح بكالون متعدد الألسنة وإطار معدني رفيع يفصل المدخل دون حجب الضوء الطبيعي.',
  },
  {
    id: 'site-handover-01',
    category: 'site-handover',
    categoryLabel: 'من قلب الموقع / قبل التسليم',
    title: 'جولة المراجعة النهائية قبل التسليم ومطابقة المخطط التنفيذي',
    locationLabel: 'تسليم مفتاح · القاهرة الجديدة',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/catalog_site_handover_1797707479090.jpg',
    alt: 'لقطة من داخل فيلا مكتملة التشطيب قبل التسليم توضح التقاء الباركيه بالبورسلين ومخطط التنفيذ',
    materials: ['دهانات ألاباستر مطفية', 'شريحة فاصل نحاسية', 'مخطط تسليم نهائي'],
    description:
      'تُفحص كل نقطة التقاء بين الخامات — من شريحة النحاس بين الباركيه والبورسلين حتى استقامة الكرانيش وحرارة الإضاءة قبل تسليم المفتاح.',
  },
  {
    id: 'foyer-full-01',
    category: 'gypsum',
    categoryLabel: 'الأسقف والجبسوم بورد',
    title: 'مدخل فيلا دبل هايت بسقف منحني وإضاءة كوف دافئة',
    locationLabel: 'فيلا مستقلة · الشيخ زايد',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/hero_villa_foyer_1797707476855.jpg',
    alt: 'سقف دبل هايت منحني من الجبسوم بورد مع نجفة حديثة وتجاليد خشبية ممتدة في مدخل فيلا فاخرة',
    materials: ['جبسوم بورد منحني', 'تجاليد جوز ممتدة', 'بورسلين مصقول دافئ'],
    description:
      'تشكيل منحنى عضوي ناعم في السقف يوجّه الحركة داخل المدخل ويضاعف الإحساس بالارتفاع والرحابة مع إضاءة مخفية متجانسة.',
  },
];
