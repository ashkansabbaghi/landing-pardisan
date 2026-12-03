import type { Branch, GradeOptionGroup } from '~/types/models'
import { IMAGES } from './site'

export const branches: Branch[] = [
  {
    id: 'branch-1',
    slug: 'middle',
    name: 'شعبه ۱ — متوسطه اول',
    shortName: 'شعبه ۱',
    typeLabel: 'متوسطه اول دخترانه (راهنمایی)',
    grades: 'پایه‌های هفتم، هشتم و نهم',
    address: 'گوهردشت فاز ۳ بلوک ۲ خیابان پنجم غربی (شهید جوادی)',
    neighborhood: 'گوهردشت',
    city: 'کرج',
    phone: '۰۲۶-۳۴۴۱-۵۲۲۴',
    phoneHref: 'tel:+982634415224',
    mapUrl: 'https://maps.app.goo.gl/mixBPnhpPMyCvcPU6',
    neshanUrl: 'https://neshan.org/maps/places/d8909fb4121269634cd387927323a37c',
    geo: { latitude: 35.8569013, longitude: 50.9675094 },
    image: IMAGES.middleFacadeWide,
    imageAlt: 'سردر و دیوار نقاشی‌شده شعبه یک دبیرستان دخترانه پردیسان نوین در گوهردشت کرج',
    gallery: [
      {
        src: IMAGES.middleFacade,
        alt: 'تابلوی دبیرستان غیردولتی دخترانه پردیسان نوین و دیوار نقاشی‌شده ورودی شعبه یک',
      },
      {
        src: IMAGES.middleCourtyard,
        alt: 'حیاط چمن و ساختمان کلاس‌های شعبه یک پردیسان نوین',
      },
      {
        src: IMAGES.middleYard,
        alt: 'حیاط شعبه یک پردیسان نوین با درختان پاییزی و دیوارهای نقاشی‌شده',
      },
    ],
    description:
      'شعبهٔ یک پردیسان نوین برای سال‌های کشف طراحی شده است: کلاس‌های کم‌جمعیت، نورگیرهای بلند، و حیاطی آرام برای توقف میان درس‌ها. اینجا متوسطهٔ اول یعنی ساخت عادت فکر کردن.',
    hours: 'شنبه تا چهارشنبه، ۷:۳۰ تا ۱۴:۳۰',
    openingHours: { opens: '07:30', closes: '14:30' },
    highlights: [
      {
        title: 'کلاس‌های کم‌جمعیت',
        text: 'کلاس‌ها عمداً کم‌جمعیت نگه داشته می‌شوند تا معلم فرصت دیدن تک‌تک دانش‌آموزان را داشته باشد.',
      },
      {
        title: 'کارگاه مهارت مطالعه',
        text: 'از پایهٔ هفتم، روش نت‌برداری، مرور و مدیریت زمان به‌صورت منظم تمرین می‌شود.',
      },
      {
        title: 'باشگاه پژوهش نوجوان',
        text: 'پروژه‌های کوتاه خوارزمی و محیط‌زیست با همراهی دبیران راهنما پیش می‌رود.',
      },
    ],
  },
  {
    id: 'branch-2',
    slug: 'high',
    name: 'شعبه ۲ — متوسطه دوم',
    shortName: 'شعبه ۲',
    typeLabel: 'متوسطه دوم دخترانه (دبیرستان)',
    grades: 'پایه‌های دهم، یازدهم و دوازدهم',
    address: 'گوهردشت فاز ۳ بلوک ۳ خیابان هفتم (شهید رنجبر) پلاک ۲۸',
    neighborhood: 'گوهردشت',
    city: 'کرج',
    phone: '۰۲۶-۳۴۳۱-۱۳۵۵',
    phoneHref: 'tel:+982634311355',
    mapUrl: 'https://maps.app.goo.gl/j3nP3v3YDpzCD8n17',
    neshanUrl: 'https://neshan.org/maps/places/78ebf5bed84f71745d9cf3faa4e8a08a',
    geo: { latitude: 35.8601813, longitude: 50.9650363 },
    image: IMAGES.facade,
    imageAlt: 'نمای ساختمان مدرن شعبه دو مدرسه پردیسان نوین در گوهردشت کرج',
    description:
      'شعبهٔ دو برای سال‌های تمرکز و انتخاب است. آزمایشگاه، سالن مطالعه، و حلقه‌های درسی با ریتمی جدی‌تر از شعبهٔ یک پیش می‌روند — بدون شلوغی بصری و با احترام به سکوت کار.',
    hours: 'شنبه تا چهارشنبه، ۷:۱۵ تا ۱۵:۰۰',
    openingHours: { opens: '07:15', closes: '15:00' },
    highlights: [
      {
        title: 'مسیر کنکور و المپیاد',
        text: 'برنامهٔ دوخطی: پیشرفت درسی کلاس و حلقه‌های ویژه برای داوطلبان المپیاد.',
      },
      {
        title: 'آزمایشگاه و رایانه',
        text: 'فضای آزمایش فیزیک و کارگاه الگوریتم در یک بال مجزا، با دسترسی کنترل‌شده.',
      },
      {
        title: 'مشاورهٔ انتخاب رشته',
        text: 'پروندهٔ فردی از پایهٔ دهم تا دوازدهم با جلسات منظم مشاور و خانواده.',
      },
    ],
  },
]

export const gradeOptionGroups: GradeOptionGroup[] = [
  {
    group: 'متوسطه اول — شعبه ۱',
    items: [
      { value: 'middle-7', label: 'پایه هفتم' },
      { value: 'middle-8', label: 'پایه هشتم' },
      { value: 'middle-9', label: 'پایه نهم' },
    ],
  },
  {
    group: 'متوسطه دوم — شعبه ۲',
    items: [
      { value: 'high-10', label: 'پایه دهم' },
      { value: 'high-11', label: 'پایه یازدهم' },
      { value: 'high-12', label: 'پایه دوازدهم' },
    ],
  },
]

export function getBranch(slug: Branch['slug']) {
  const branch = branches.find(item => item.slug === slug)
  if (!branch) {
    throw new Error(`Unknown branch: ${slug}`)
  }
  return branch
}
