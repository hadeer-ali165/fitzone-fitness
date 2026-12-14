export const NAV = [
  { href: 'home', label: 'الرئيسية' },
  { href: 'about', label: 'عن المركز' },
  { href: 'services', label: 'الخدمات' },
  { href: 'about', label: 'المدربين' },
  { href: 'booking', label: 'الأسعار' },
  { href: 'contact', label: 'تواصل معنا' },
] as const

export const SERVICES = [
  {
    title: 'يوجا ومرونة',
    image: '/images/yoga.jpg',
    icon: 'yoga',
  },
  {
    title: 'كارديو ولياقة قلبية',
    image: '/images/cardio.jpg',
    icon: 'cardio',
  },
  {
    title: 'تمارين القوة',
    image: '/images/strength.jpg',
    icon: 'strength',
  },
  {
    title: 'تدريب وظيفي',
    image: '/images/functional.jpg',
    icon: 'functional',
  },
] as const

export const WHY_POINTS = [
  'مدربين معتمدين بخبرة عالية',
  'أحدث الأجهزة الرياضية',
  'متابعة مستمرة لتقدمك',
  'أجواء محفزة ومريحة',
] as const

export const STATS = [
  { value: '24/7', label: 'متاح طوال اليوم' },
  { value: '+10', label: 'مدرب محترف' },
  { value: '+5000', label: 'عميل سعيد' },
] as const

export const SERVICES_OPTIONS = [
  'يوجا ومرونة',
  'كارديو ولياقة قلبية',
  'تمارين القوة',
  'تدريب وظيفي',
]

export const DAYS = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']

export const TIMES = ['08:00 ص', '10:00 ص', '12:00 م', '04:00 م', '06:00 م', '08:00 م']

export const REVIEWS = [
  {
    name: 'أحمد خالد',
    text: 'تجربة ممتازة والمدربين محترفين جداً، أنصح الجميع.',
    avatar: '/images/client1.jpg',
  },
  {
    name: 'سارة محمود',
    text: 'المكان نظيف والأجهزة حديثة، حققت نتائجي بسرعة.',
    avatar: '/images/client2.jpg',
  },
  {
    name: 'عمر حسن',
    text: 'أجواء محفزة وخدمة رائعة من أول يوم انضممت فيه.',
    avatar: '/images/client3.jpg',
  },
  {
    name: 'يوسف علي',
    text: 'أفضل سنتر جربته، المتابعة والتدريب فوق الممتاز.',
    avatar: '/images/client4.jpg',
  },
] as const
