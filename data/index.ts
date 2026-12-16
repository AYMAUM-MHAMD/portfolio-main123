// ثوابت روابط التواصل والشبكات الاجتماعية — عدّل الروابط هنا بسهولة لتنعكس على الموقع بالكامل
export const SOCIAL_LINKS = {
  email: "aemnaldrce@gmail.com",
  mailto: "mailto:aemnaldrce@gmail.com",
  whatsappNumber: "+2180942916354",
  whatsapp: "https://api.whatsapp.com/send?phone=+2180942916354",
  facebook: "https://www.facebook.com/aemnaldrc",
} as const;

export const navItems = [
  { name: "نبذة عني", link: "#about" },
  { name: "المشاريع", link: "#projects" },
  { name: "آراء العملاء", link: "#testimonials" },
  { name: "تواصل معي", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "أُعطي الأولوية للتعاون المباشر مع العملاء وبناء تواصل واضح ومستمر",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "مرونة عالية في التواصل والعمل عن بُعد عبر مختلف المناطق الزمنية",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "تقنياتي الأساسية",
    description: "أواكب التطوير المستمر",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "شغوف بهندسة البرمجيات وبناء الأنظمة الرقمية المتكاملة.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "w-full h-full",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "أعمل حالياً على تطوير بنية متاجر إلكترونية عالية الأداء",
    description: "نظرة من الداخل",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute left-0 bottom-0 md:w-96 w-60 h-auto",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "هل تود أن نبدأ العمل على مشروعك القادم معاً؟",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "منصة تجارة إلكترونية — Next.js",
    des: "متجر إلكتروني ديناميكي بواجهة Next.js سريعة ومحرك خلفي للمنتجات والطلبات، مع دعم المخزون وبوابات الدفع والشحن وتجربة شراء سلسة.",
    img: "/ecommerce-store.JPEG",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/dock.svg", "/fm.svg"],
    link: "#contact",
  },
  {
    id: 2,
    title: "تطبيق تسوق للجوال — React Native",
    des: "تطبيق تجارة إلكترونية لنظامي iOS و Android مرتبط لحظياً بالمتجر والمخزون عبر Node.js و GraphQL مع إشعارات فورية وتتبع الطلبات.",
    img: "/mobile-shopping-app.JPEG",
    iconLists: ["/re.svg", "/ts.svg", "/tail.svg", "/stream.svg", "/c.svg"],
    link: "#contact",
  },
  {
    id: 3,
    title: "إدارة متاجر ومخزون — Node.js",
    des: "نظام خلفي ولوحة إدارة لمتابعة الطلبات والفروع والمخزون والأسعار في الوقت الفعلي بقاعدة بيانات PostgreSQL وصلاحيات منظمة.",
    img: "/inventory-dashboard.JPEG",
    iconLists: ["/next.svg", "/ts.svg", "/tail.svg", "/dock.svg", "/c.svg"],
    link: "#contact",
  },
  {
    id: 4,
    title: "موقع ديناميكي للأعمال — Next.js",
    des: "موقع ويب ديناميكي متجاوب بـ Next.js و Tailwind CSS لإبراز الخدمات والمنتجات وتحويل الزوار إلى عملاء مع أداء عالٍ وتوافق RTL.",
    img: "/dynamic-business-web.JPEG",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
    link: "#contact",
  },
];

export const testimonials = [
  {
    quote:
      "أنجز أيمن متجرنا الإلكتروني بكفاءة عالية وسرعة استجابة ممتازة، وضبط تجربة الشراء وطرق الدفع المحلية بما يناسب عملاءنا في ليبيا.",
    name: "محمود الفيتوري",
    title: "صاحب متجر إلكتروني — بنغازي",
    img: "/avatar/Mahmoud Al-Fitouri.png",
  },
  {
    quote:
      "فهم أيمن تفاصيل عملنا من أول جلسة وحوّل فكرتنا إلى منصة متكاملة بواجهة عصرية سلسة وأداء سريع على الجوال والكمبيوتر.",
    name: "سالم الزوي",
    title: "مدير مشروع تجاري — طرابلس",
    img: "/avatar/Salem Al-Zawi.png",
  },
  {
    quote:
      "تعاون مريح والتزام واضح بالمواعيد؛ بنى لنا نظام إدارة ومتابعة طلبات ومخزون ساعد فريقنا على تنظيم العمل وتقليل الأخطاء اليومية.",
    name: "عمر المنصوري",
    title: "مسؤول عمليات — مصراتة",
    img: "/avatar/Omar Al-Mansouri.png",
  },
  {
    quote:
      "أعجبنا حرص أيمن على التفاصيل والوضوح الفني في كل مرحلة؛ سلمنا موقعاً تعريفياً سريعاً ومنسقاً بالكامل باللغة العربية يعكس هوية مكتبنا.",
    name: "طارق الشريف",
    title: "مدير مكتب خدمات — بنغازي",
    img: "/avatar/Tariq Al-Sharif.png",
  },
  {
    quote:
      "خبرته في تطوير الواجهات والأنظمة الخلفية ظهرت بوضوح في استقرار المنصة وسهولة إدارتها، وكان متعاوناً جداً حتى بعد الإطلاق.",
    name: "وليد البرعصي",
    title: "مؤسس علامة تجارية — البيضاء",
    img: "/avatar/Waleed Al-Barghathi.png",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "تطوير المتاجر الإلكترونية — Next.js و Vendure",
    desc: "بناء متاجر إلكترونية حديثة وعالية الأداء باستخدام Next.js، والاعتماد على Vendure و PostgreSQL للأنظمة الكبيرة مع النشر على السحابة.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "تطوير تطبيقات الموبايل — React Native",
    desc: "تصميم وبرمجة تطبيقات متكاملة لنظامي iOS و Android ترتبط بسلاسة مع المتاجر الإلكترونية والخدمات الخلفية عبر Node.js.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "مشاريع متكاملة — من الفكرة إلى الإطلاق",
    desc: "تنفيذ حلول التجارة الإلكترونية الشاملة: تصميم الواجهات، تطوير البنية الخلفية، وربط بوابات الدفع الإلكتروني وشركات الشحن.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "قيادة تطوير الواجهات الأمامية — React و Tailwind CSS",
    desc: "قيادة تطوير واجهات مستخدم احترافية متجاوبة وسريعة للمنصات المعقدة مع الالتزام بأفضل معايير الكود والأداء.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "البريد الإلكتروني",
    img: "/gmail.svg",
    link: SOCIAL_LINKS.mailto,
  },
  {
    id: 2,
    name: "واتساب",
    img: "/WhatsAppp.svg",
    link: SOCIAL_LINKS.whatsapp,
  },
  {
    id: 3,
    name: "صفحة فيسبوك",
    img: "/Facebook.svg",
    link: SOCIAL_LINKS.facebook,
  },
];
