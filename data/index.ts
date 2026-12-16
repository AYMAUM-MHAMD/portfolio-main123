// ثوابت روابط التواصل والشبكات الاجتماعية — عدّل الروابط هنا بسهولة لتنعكس على الموقع بالكامل
export const SOCIAL_LINKS = {
  email: "aemnaldrce@gmail.com",
  mailto: "mailto:aemnaldrce@gmail.com",
  whatsappNumber: "+2180942916354",
  whatsapp: "https://api.whatsapp.com/send?phone=+2180942916354",
  facebook: "https://www.facebook.com/aemnaldrc",
  messenger: "https://m.me/aemnaldrc",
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
    title: "منصة تجارة إلكترونية متكاملة — Next.js و Vendure",
    des: "متجر إلكتروني متعدد البائعين بواجهة Next.js سريعة ومحرك Vendure خلفي مدعوم بقاعدة بيانات PostgreSQL وبوابات الدفع والشحن.",
    img: "/p1.svg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/dock.svg", "/fm.svg"],
    link: "#contact",
  },
  {
    id: 2,
    title: "تطبيق تسوق للموبايل — React Native و Node.js",
    des: "تطبيق متكامل لنظامي iOS و Android مرتبط لحظياً بالمتجر والمخزون عبر Node.js و GraphQL مع إشعارات فورية وتتبع الطلبات.",
    img: "/p2.svg",
    iconLists: ["/re.svg", "/ts.svg", "/tail.svg", "/stream.svg", "/c.svg"],
    link: "#contact",
  },
  {
    id: 3,
    title: "نظام إدارة الطلبات والمخزون — Node.js و PostgreSQL",
    des: "لوحة تحكم احترافية لإدارة المنتجات والفواتير والتقارير المالية بصلاحيات متقدمة وأداء مستقر لقواعد البيانات الكبيرة.",
    img: "/p3.svg",
    iconLists: ["/next.svg", "/ts.svg", "/tail.svg", "/dock.svg", "/c.svg"],
    link: "#contact",
  },
  {
    id: 4,
    title: "واجهة متجر تفاعلية ثلاثية الأبعاد — Next.js و Three.js",
    des: "تجربة عرض منتجات تفاعلية عالية السلاسة تجمع بين رسوميات Three.js وحركات GSAP مع تحسين كامل للسرعة وتجربة المستخدم.",
    img: "/p4.svg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
    link: "#contact",
  },
];

export const testimonials = [
  {
    quote:
      "أنقذ أيمن مشروعنا بالكامل! خبرته العميقة في Next.js و Vendure كانت عاملاً حاسماً في نجاح متجرنا الإلكتروني. عمل احترافي وسرعة استجابة رائعة.",
    name: "جيسون مارتينيز",
    title: "مؤسس متجر إلكتروني",
    img: "/avatar/Jason Martinez.png",
  },
  {
    quote:
      "كان العمل مع أيمن سلساً واحترافياً للغاية. استطاع تحويل فكرتنا إلى متجر إلكتروني متكامل بأحدث التقنيات وبأداء ممتاز.",
    name: "أليسون رايت",
    title: "مديرة مشاريع رقمية",
    img: "/avatar/Alison Wright.png",
  },
  {
    quote:
      "أيمن مطور موهوب ومتمرس؛ بنى لنا تطبيق موبايل احترافياً باستخدام React Native وربطه بسلاسة تامة مع متجرنا ونظام الطلبات.",
    name: "دانيال هوفر",
    title: "رائد أعمال تقني",
    img: "/avatar/Daniel Hoover.png",
  },
  {
    quote:
      "أبهرنا أيمن بجودة الكود وسرعة التنفيذ. تمكن من إدارة مشروع ضخم باستخدام Next.js و Vendure باحترافية عالية والتزام كامل بالموعد.",
    name: "ميغان ستون",
    title: "مديرة العمليات التقنية",
    img: "/avatar/Megan Stone.png",
  },
  {
    quote:
      "تجربتنا مع أيمن فاقت كل التوقعات. فهم متطلباتنا بسرعة وقدّم حلولاً برمجية قوية في Node.js و PostgreSQL ساعدت في توسع أعمالنا.",
    name: "كريستوفر بلاك",
    title: "مدير تطوير الأعمال",
    img: "/avatar/Christopher Black.png",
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
  {
    id: 4,
    name: "ماسنجر",
    img: "/Messanger.svg",
    link: SOCIAL_LINKS.messenger,
  },
];
