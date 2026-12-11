export const contactInfo = {
  phone: "۰۲۱-۳۶۰۵۸۷۲۸",
  phoneHref: "tel:+982136058728",
  mobile: "۰۹۱۲-۱۸۷-۶۱۸۱",
  whatsappHref: "https://wa.me/989101876181",
  email: "printatieh@gmail.com",
  office:
    "تهران، خیابان جمهوری،نرسیده به ظهیرالاسلام،کوچه مراغه،پلاک ۱۴، چاپ آتیه ",
  workshop: "تهران، نرسیده به خیابان ظهیرالاسلام، پلاک ۱۴ چاپ آتیه",
  hours: [
    { day: "شنبه تا چهارشنبه", time: "۹:۰۰ تا ۱۷:۰۰" },
    { day: "پنج‌شنبه", time: "۹:۰۰ تا ۱۳:۰۰" },
  ],
};

export const navLinks = [
  { href: "/products", label: "محصولات" },
  { href: "/#catalog", label: "کاتالوگ" },
  { href: "/#process", label: "مراحل چاپ" },
  { href: "/#expert", label: "کارشناس" },
  { href: "/#faq", label: "سوالات متداول" },
  { href: "/#contact", label: "تماس با ما" },
];

export type FeaturedProduct = {
  slug: string;
  title: string;
  description: string;
  image: string;
  galleryImages: [string, string, string, string];
  from: string;
  intro: string;
  specs: { label: string; value: string }[];
  options: string[];
  finishes: string[];
  uses: string[];
};

export const featuredProducts: FeaturedProduct[] = [
  {
    slug: "catalog",
    title: "کاتالوگ",
    description: "سیمی، منگنه‌ای و چسب گرم در قطع A4، A5 و خشتی",
    image: "/images/catalog.webp",
    galleryImages: ["/images/catalog.webp", "/images/brochure.webp", "/images/office-set.webp", "/images/calendar.webp"],
    from: "از ۵۰۰ عدد",
    intro:
      "کاتالوگ معرف کامل برند و محصولات شماست. با انتخاب کاغذ مناسب، صحافی حرفه‌ای و جلدی متمایز، کاتالوگی می‌سازیم که مشتری دوست دارد نگهش دارد.",
    specs: [
      { label: "حداقل تیراژ", value: "۵۰۰ عدد" },
      { label: "قطع‌ها", value: "A4، A5، خشتی و سفارشی" },
      { label: "کاغذ داخلی", value: "گلاسه ۱۳۵ تا ۱۷۰ گرم" },
      { label: "کاغذ جلد", value: "گلاسه ۲۵۰ تا ۳۰۰ گرم" },
      { label: "زمان تحویل", value: "۷ تا ۱۰ روز کاری" },
    ],
    options: [
      "صحافی منگنه‌ای (سیمی)",
      "صحافی چسب گرم",
      "صحافی سیمی دوبل (وایرو)",
      "جلد سخت",
    ],
    finishes: [
      "سلفون مات و براق",
      "یووی موضعی",
      "طلاکوب و نقره‌کوب",
      "برجسته‌سازی",
    ],
    uses: ["معرفی محصولات", "نمایشگاه‌ها", "پروفایل شرکت", "لیست قیمت"],
  },
  {
    slug: "brochure",
    title: "بروشور",
    description: "دولت، سه‌لت و آکاردئونی با برش و خط‌تای اختصاصی",
    image: "/images/brochure.jpg",
    galleryImages: ["/images/brochure.jpg", "/images/catalog.webp", "/images/labels.webp", "/images/bag.webp"],
    from: "از ۵۰۰ عدد",
    intro:
      "بروشور ابزاری کم‌هزینه و موثر برای معرفی خدمات است. انواع تاخوردگی و برش اختصاصی را با دقت چاپ افست اجرا می‌کنیم.",
    specs: [
      { label: "حداقل تیراژ", value: "۵۰۰ عدد" },
      { label: "قطع‌ها", value: "A4، A5 و سفارشی" },
      { label: "کاغذ", value: "گلاسه ۱۳۵ تا ۱۷۰ گرم" },
      { label: "زمان تحویل", value: "۵ تا ۷ روز کاری" },
    ],
    options: ["دولت", "سه‌لت", "آکاردئونی", "دروازه‌ای", "برش قالب اختصاصی"],
    finishes: ["سلفون مات و براق", "یووی موضعی", "خط‌تا دقیق"],
    uses: ["معرفی خدمات", "منو رستوران", "تبلیغات میدانی", "رویدادها"],
  },
  {
    slug: "packaging",
    title: "جعبه و بسته‌بندی",
    description: "جعبه مقوایی، کشویی و لوکس با طلاکوب و یووی موضعی",
    image: "/images/Pepsi.PNG",
    galleryImages: ["/images/Pepsi.PNG", "/images/box.webp", "/images/bag.webp", "/images/calendar.webp"],
    from: "از ۵۰۰ عدد",
    intro:
      "بسته‌بندی اولین تجربه لمسی مشتری از برند شماست. از جعبه‌های ساده مقوایی تا جعبه‌های لوکس هاردباکس را طراحی، قالب‌سازی و تولید می‌کنیم.",
    specs: [
      { label: "حداقل تیراژ", value: "۵۰۰ عدد" },
      { label: "جنس", value: "ایندربرد، پشت طوسی، کرافت" },
      { label: "گرماژ", value: "۳۰۰ تا ۴۵۰ گرم" },
      { label: "زمان تحویل", value: "۱۰ تا ۱۵ روز کاری" },
    ],
    options: [
      "جعبه تک‌تکه",
      "جعبه کشویی",
      "جعبه درب‌دار",
      "هاردباکس لوکس",
      "جعبه پنجره‌دار",
    ],
    finishes: ["طلاکوب", "یووی موضعی", "برجسته و فرورفته", "سلفون مخملی"],
    uses: ["مواد غذایی", "آرایشی و بهداشتی", "هدایای سازمانی", "پوشاک"],
  },
  {
    slug: "shopping-bag",
    title: "شاپینگ بگ",
    description: "ساک دستی کرافت و گلاسه با دسته طنابی یا روبانی",
    image: "/images/Nami.PNG",
    galleryImages: ["/images/Nami.PNG", "/images/bag.webp", "/images/catalog.webp", "/images/office-set.webp"],
    from: "از ۵۰۰ عدد",
    intro:
      "شاپینگ بگ تبلیغی متحرک برای برند شماست. با کاغذ مقاوم و دسته‌های متنوع، ساکی می‌سازیم که هم زیباست و هم بارِ مشتری را تحمل می‌کند.",
    specs: [
      { label: "حداقل تیراژ", value: "۵۰۰ عدد" },
      { label: "جنس", value: "کرافت و گلاسه ۱۷۰ تا ۲۵۰ گرم" },
      { label: "ابعاد", value: "کوچک، متوسط، بزرگ و سفارشی" },
      { label: "زمان تحویل", value: "۱۰ تا ۱۴ روز کاری" },
    ],
    options: ["دسته طنابی", "دسته روبانی", "دسته کاغذی", "دسته پرسی"],
    finishes: ["سلفون مات و براق", "طلاکوب", "یووی موضعی"],
    uses: ["فروشگاه‌ها", "بوتیک‌ها", "نمایشگاه‌ها", "هدایای سازمانی"],
  },
  {
    slug: "office-set",
    title: "ست اداری",
    description: "سربرگ، پاکت، کارت ویزیت و فولدر با هویت یکپارچه",
    image: "/images/office-set.jpg",
    galleryImages: ["/images/office-set.jpg", "/images/catalog.webp", "/images/notebook.jpeg", "/images/calendar.webp"],
    from: "از ۱۰۰۰ عدد",
    intro:
      "ست اداری یکپارچه، تصویری حرفه‌ای و منسجم از سازمان شما می‌سازد. همه اقلام را با رنگ دقیق برند و کیفیت یکسان چاپ می‌کنیم.",
    specs: [
      { label: "حداقل تیراژ", value: "۱۰۰۰ عدد" },
      { label: "کاغذ", value: "تحریر و کتان ۱۰۰ تا ۳۰۰ گرم" },
      { label: "زمان تحویل", value: "۵ تا ۱۰ روز کاری" },
    ],
    options: [
      "سربرگ",
      "پاکت نامه و A4",
      "کارت ویزیت",
      "فولدر",
      "فاکتور کاربن‌لس",
    ],
    finishes: ["طلاکوب لوگو", "برجسته‌سازی", "سلفون مات"],
    uses: ["شرکت‌ها", "دفاتر حقوقی", "مراکز درمانی", "آموزشگاه‌ها"],
  },
  {
    slug: "labels",
    title: "لیبل و برچسب",
    description: "لیبل کاغذی و PVC مقاوم در برابر رطوبت و حرارت",
    image: "/images/labels.jpg",
    galleryImages: ["/images/labels.jpg", "/images/brochure.webp", "/images/office-set.webp", "/images/calendar.webp"],
    from: "از ۱۰۰۰ عدد",
    intro:
      "لیبل‌های کاغذی و PVC را در فرم‌های رول و شیت، با برش قالب دلخواه و مقاومت بالا در برابر رطوبت و حرارت تولید می‌کنیم.",
    specs: [
      { label: "حداقل تیراژ", value: "۱۰۰۰ عدد" },
      { label: "جنس", value: "کاغذ پشت‌چسب‌دار، PVC شفاف و سفید" },
      { label: "فرم تحویل", value: "رول یا شیت" },
      { label: "زمان تحویل", value: "۵ تا ۱۰ روز کاری" },
    ],
    options: ["برش گرد و بیضی", "برش قالب اختصاصی", "لیبل رولی", "لیبل شیت"],
    finishes: ["سلفون محافظ", "طلاکوب", "یووی موضعی"],
    uses: ["محصولات غذایی", "لوازم آرایشی", "بطری و ظروف", "بسته‌بندی صنعتی"],
  },
  {
    slug: "poster",
    title: "پوستر",
    description: "چاپ پوستر تبلیغاتی در ابعاد متنوع با کاغذ گلاسه",
    image: "/images/brochure.webp",
    galleryImages: ["/images/brochure.webp", "/images/catalog.webp", "/images/labels.webp", "/images/notebook.jpeg"],
    from: "از ۵۰۰ عدد",
    intro:
      "پوستر راهی موثر برای معرفی محصولات، خدمات و رویدادهاست. چاپ در ابعاد موردنیاز و با کاغذ گلاسه انجام می‌شود.",
    specs: [
      { label: "حداقل تیراژ", value: "۵۰۰ عدد" },
      { label: "کاغذ", value: "گلاسه ۱۳۵ گرم" },
      { label: "ابعاد", value: "سفارشی" },
      { label: "زمان تحویل", value: "۲ تا ۴ روز کاری" },
    ],
    options: ["ابعاد سفارشی", "چاپ یک‌رو", "چاپ دورو"],
    finishes: ["برش در ابعاد دلخواه", "بسته‌بندی مناسب ارسال"],
    uses: ["تبلیغات فروشگاهی", "رویدادها", "نمایشگاه‌ها", "اطلاع‌رسانی"],
  },
  {
    slug: "desk-calendar",
    title: "تقویم رومیزی",
    description: "تقویم رومیزی اختصاصی با پایه مقوایی و صفحات رنگی",
    image: "/images/calendar.jpg",
    galleryImages: ["/images/calendar.jpg", "/images/notebook.jpeg", "/images/catalog.webp", "/images/office-set.webp"],
    from: "از ۵۰۰ عدد",
    intro:
      "تقویم رومیزی با چاپ اختصاصی، نام برند شما را در طول سال پیش چشم مخاطبان نگه می‌دارد. طرح، تعداد برگ‌ها و پایه متناسب با سفارش شما آماده می‌شود.",
    specs: [
      { label: "حداقل تیراژ", value: "۵۰۰ عدد" },
      { label: "کاغذ صفحات", value: "گلاسه ۲۵۰ گرم" },
      { label: "پایه", value: "مقوایی" },
      { label: "زمان تحویل", value: "۱۰ تا ۱۴ روز کاری" },
    ],
    options: ["طرح اختصاصی", "ابعاد سفارشی", "صحافی فنری"],
    finishes: ["چاپ رنگی", "طلاکوب روی پایه", "سلفون جلد"],
    uses: ["هدایای سازمانی", "میز کار", "هدایای تبلیغاتی"],
  },
  {
    slug: "notebook",
    title: "دفتر یادداشت",
    description: "دفتر یادداشت تبلیغاتی با جلد اختصاصی و صحافی متنوع",
    image: "/images/notebook.jpeg",
    galleryImages: ["/images/notebook.jpeg", "/images/catalog.webp", "/images/office-set.webp", "/images/brochure.webp"],
    from: "از ۵۰۰ عدد",
    intro:
      "دفتر یادداشت اختصاصی، هدیه‌ای کاربردی برای مشتریان و همکاران است. جلد و صفحات داخلی با هویت بصری برند شما چاپ می‌شوند.",
    specs: [
      { label: "حداقل تیراژ", value: "۵۰۰ عدد" },
      { label: "کاغذ صفحات", value: "تحریر ۸۰ گرم" },
      { label: "جلد", value: "سفارشی" },
      { label: "زمان تحویل", value: "۱۰ تا ۱۴ روز کاری" },
    ],
    options: ["قطع‌های متنوع", "صحافی فنری", "جلد سخت"],
    finishes: ["سلفون مات و براق", "طلاکوب", "برجسته‌سازی"],
    uses: ["هدایای سازمانی", "یادداشت روزانه", "رویدادها و نمایشگاه‌ها"],
  },
];

export const getProduct = (slug: string) =>
  featuredProducts.find((p) => p.slug === slug);

export type CatalogCategory = "promo" | "office" | "packaging" | "label";

export const catalogCategories: {
  id: CatalogCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "همه محصولات" },
  { id: "promo", label: "تبلیغاتی و بازاریابی" },
  { id: "office", label: "اداری و مالی" },
  { id: "packaging", label: "بسته‌بندی" },
  { id: "label", label: "لیبل و اقلام ویژه" },
];

export const catalogItems: {
  name: string;
  category: CatalogCategory;
  paper: string;
  delivery: string;
}[] = [
  {
    name: "کاتالوگ",
    category: "promo",
    paper: "گلاسه ۱۳۵ تا ۲۵۰ گرم",
    delivery: "۷ تا ۱۰ روز",
  },
  {
    name: "بروشور",
    category: "promo",
    paper: "گلاسه ۱۳۵ تا ۱۷۰ گرم",
    delivery: "۵ تا ۷ روز",
  },
  {
    name: "پوستر",
    category: "promo",
    paper: "گلاسه ۱۳۵ گرم",
    delivery: "۲ تا ۴ روز",
  },
  {
    name: "تقویم رومیزی",
    category: "promo",
    paper: "گلاسه ۲۵۰ گرم + مقوا",
    delivery: "۱۰ تا ۱۴ روز",
  },
  {
    name: "دفتر یادداشت",
    category: "promo",
    paper: "تحریر ۸۰ گرم + جلد سخت",
    delivery: "۱۰ تا ۱۴ روز",
  },
  {
    name: "کارت ویزیت",
    category: "promo",
    paper: "کتان و گلاسه ۳۰۰ گرم",
    delivery: "۳ تا ۵ روز",
  },
  {
    name: "سربرگ",
    category: "office",
    paper: "تحریر و کتان ۱۰۰ گرم",
    delivery: "۵ تا ۷ روز",
  },
  {
    name: "پاکت نامه",
    category: "office",
    paper: "تحریر ۱۰۰ تا ۱۲۰ گرم",
    delivery: "۵ تا ۷ روز",
  },
  {
    name: "فاکتور و قبض",
    category: "office",
    paper: "کاربن‌لس دو و سه برگ",
    delivery: "۵ تا ۷ روز",
  },
  {
    name: "فولدر و پوشه",
    category: "office",
    paper: "گلاسه ۳۰۰ گرم + سلفون",
    delivery: "۷ تا ۱۰ روز",
  },
  {
    name: "جعبه مقوایی",
    category: "packaging",
    paper: "ایندربرد و پشت طوسی",
    delivery: "۱۰ تا ۱۵ روز",
  },
  {
    name: "کاغذ بسته‌بندی",
    category: "packaging",
    paper: "کرافت و مومی",
    delivery: "۷ تا ۱۰ روز",
  },
  {
    name: "شاپینگ بگ",
    category: "packaging",
    paper: "کرافت و گلاسه ۲۰۰ گرم",
    delivery: "۱۰ تا ۱۴ روز",
  },
  {
    name: "تگ و اتیکت",
    category: "packaging",
    paper: "گلاسه و کتان ۳۵۰ گرم",
    delivery: "۵ تا ۷ روز",
  },
  {
    name: "لیبل کاغذی",
    category: "label",
    paper: "کاغذ پشت‌چسب‌دار",
    delivery: "۵ تا ۷ روز",
  },
  {
    name: "لیبل PVC",
    category: "label",
    paper: "PVC شفاف و سفید",
    delivery: "۷ تا ۱۰ روز",
  },
  {
    name: "کارت اسکرچ",
    category: "label",
    paper: "گلاسه ۳۰۰ گرم + اسکرچ",
    delivery: "۱۰ تا ۱۴ روز",
  },
  {
    name: "اقلام نمایشگاهی",
    category: "label",
    paper: "مقوا و فوم‌برد",
    delivery: "۷ تا ۱۰ روز",
  },
];

export const processSteps = [
  {
    title: "مشاوره رایگان",
    text: "انتخاب جنس، گرماژ، ابعاد، رنگ و ساختار محصول همراه کارشناس.",
  },
  {
    title: "برآورد و پیش‌فاکتور",
    text: "قیمت شفاف با امکان صدور فاکتور رسمی.",
  },
  {
    title: "بررسی فنی و ماکت",
    text: "کنترل فایل طراحی و ساخت ماکت اولیه برای تایید نهایی.",
  },
  {
    title: "لیتوگرافی و زینک",
    text: "آماده‌سازی پلیت‌های چاپ پس از تایید شما.",
  },
  {
    title: "چاپ افست",
    text: "چاپ اختصاصی با دستگاه‌های هایدلبرگ و نظارت مستقیم رنگ.",
  },
  {
    title: "خدمات تکمیلی",
    text: "طلاکوب، نقره‌کوب، یووی موضعی، برجسته‌سازی و سلفون.",
  },
  {
    title: "بسته‌بندی و ارسال",
    text: "ارسال امن به سراسر ایران و کشورهای همسایه.",
  },
];

export const experts = [
  {
    name: "مریم احمدی",
    role: "کارشناس محصولات تبلیغاتی",
    focus: "کاتالوگ، بروشور، تقویم و دفترچه",
  },
  {
    name: "علی رحیمی",
    role: "کارشناس بسته‌بندی",
    focus: "جعبه، شاپینگ بگ و کاغذ بسته‌بندی",
  },
  {
    name: "سارا کریمی",
    role: "کارشناس ست اداری و لیبل",
    focus: "سربرگ، پاکت، فاکتور و لیبل",
  },
];

export const faqs = [
  {
    q: "چگونه سفارش چاپ خود را ثبت کنم؟",
    a: "سفارش را می‌توانید حضوری در دفتر مرکزی، تلفنی یا از طریق واتساپ ثبت کنید. کارشناسان ما پیش از ثبت، مشخصات فنی را بررسی و پیش‌فاکتور ارسال می‌کنند.",
  },
  {
    q: "حداقل تیراژ چاپ افست چقدر است؟",
    a: "برای محصولات تبلیغاتی و بسته‌بندی حداقل ۵۰۰ عدد و برای ست اداری، لیبل و برچسب حداقل ۱۰۰۰ عدد است.",
  },
  {
    q: "آیا قبل از سفارش می‌توانم نمونه کار و کاغذ را ببینم؟",
    a: "بله، شوروم ما بیش از ۵۰۰ نمونه کار واقعی دارد. با هماهنگی قبلی می‌توانید جنس و گرماژ کاغذ و کیفیت چاپ را از نزدیک بررسی کنید.",
  },
  {
    q: "سفارش‌ها چند روزه تحویل داده می‌شوند؟",
    a: "بسته به نوع محصول، تیراژ و خدمات تکمیلی، معمولاً بین ۵ تا ۱۴ روز کاری زمان می‌برد. برای پوستر و کارت امکان چاپ فوری نیز وجود دارد.",
  },
  {
    q: "آیا چاپ‌ها گارانتی کیفیت دارند؟",
    a: "تمام سفارش‌ها دارای گارانتی کیفیت هستند و در صورت عدم تطابق با نمونه تاییدشده، چاپ مجدد یا جبران هزینه انجام می‌شود.",
  },
  {
    q: "آیا خدمات طراحی هم ارائه می‌دهید؟",
    a: "بله، طراحی اختصاصی، اصلاح فایل، طراحی لوگو و بسته‌بندی توسط تیم طراحی ما انجام می‌شود. همچنین بیش از ۱۰۰۰ قالب آماده رایگان در اختیار شماست.",
  },
];
