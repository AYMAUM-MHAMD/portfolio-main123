"use client";

import Image from "next/image";
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";

import MagicButton from "./MagicButton";
import { HoverBorderGradient } from "./ui/HoverBorder";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const Hero = () => {
  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 140,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="hero" className="pb-16 pt-28 sm:pt-32 lg:pt-36 relative">
      {/**
       *  UI: Spotlights
       *  Link: https://ui.aceternity.com/components/spotlight
       */}
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="#2563EB"
        />
        <Spotlight
          className="left-80 top-28 h-[80vh] w-[50vw]"
          fill="#F5B727"
        />
      </div>

      {/**
       *  UI: grid background with radial fade
       */}
      <div
        className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        <div
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="relative z-10 my-8 md:my-12 lg:my-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* الجهة اليمنى في RTL: النصوص والعناوين والأزرار */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-start">
            <HoverBorderGradient
              as="div"
              containerClassName="border-[#3B82F6]/30 mb-3"
              className="!bg-[#050A24] text-blue-100 px-4 py-1.5 text-xs sm:text-sm flex items-center gap-2.5"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#F5B727] shadow-[0_0_10px_#F5B727]"
                aria-hidden="true"
              />
              <span>
                تجارب ويب ديناميكية متطورة باستخدام{" "}
                <span dir="ltr" className="text-[#60A5FA] font-semibold">
                  Next.js
                </span>
              </span>
            </HoverBorderGradient>

            <TextGenerateEffect
              words="تحويل الأفكار إلى تجارب مستخدم سلسة ومبتكرة"
              className="text-center lg:text-start text-[32px] sm:text-4xl md:text-5xl lg:text-[52px] xl:text-6xl"
            />

            <p className="text-center lg:text-start mt-2 mb-6 text-sm sm:text-base md:text-lg lg:text-xl text-white-200 leading-relaxed max-w-xl">
              مرحباً! أنا{" "}
              <span className="text-white font-semibold">أيمن الدرسي</span>،
              مطور برمجيات متكامل{" "}
              <span
                dir="ltr"
                className="inline-block text-[#60A5FA] font-semibold"
              >
                (Full-Stack)
              </span>{" "}
              متخصص في بناء تطبيقات الويب والموبايل والمتاجر الإلكترونية عالية
              الأداء.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto mt-2">
              <Link
                href="#projects"
                scroll={false}
                onClick={(e) => scrollToSection(e, "projects")}
                className="w-full sm:w-auto"
              >
                <MagicButton
                  title="استعرض أعمالي"
                  icon={
                    <FaLocationArrow className="rtl:-scale-x-100 text-[#F5B727]" />
                  }
                  position="right"
                />
              </Link>

              <Link
                href="#contact"
                scroll={false}
                onClick={(e) => scrollToSection(e, "contact")}
                className="inline-flex h-12 w-full sm:w-48 items-center justify-center rounded-lg border border-[#3B82F6]/35 bg-[#060B24]/80 px-6 text-sm font-semibold text-blue-100 hover:border-[#F5B727]/70 hover:text-[#F5B727] hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all"
              >
                تواصل معي
              </Link>
            </div>
          </div>

          {/* الجهة اليسرى في RTL: الصورة الشخصية مدمجة بهدوء مع الخلفية الداكنة وتوهج أزرق وذهبي */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative flex items-end justify-center w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[430px] pt-4">
              {/* توهجات الهوية البصرية (أزرق وذهبي) */}
              <div
                aria-hidden="true"
                className="absolute top-6 right-2 w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-[#2563EB]/25 blur-[85px] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-2 w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-[#F5B727]/20 blur-[85px] pointer-events-none"
              />

              {/* حلقات تقنية خفيفة غير مزدحمة خلف الصورة */}
              <div
                aria-hidden="true"
                className="absolute inset-x-6 top-8 bottom-10 rounded-full border border-[#3B82F6]/20 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-12 top-14 bottom-16 rounded-full border border-dashed border-[#F5B727]/20 animate-[spin_45s_linear_infinite] pointer-events-none"
              />

              {/* شارتان تقنيتان خفيفتان على الأطراف */}
              <div
                dir="ltr"
                className="hidden sm:flex items-center gap-2 absolute top-10 -right-2 z-20 rounded-full border border-[#3B82F6]/35 bg-[#060B24]/85 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-blue-100 shadow-[0_4px_20px_rgba(37,99,235,0.2)] pointer-events-none"
              >
                <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                <span>Full-Stack Dev</span>
              </div>

              <div
                dir="ltr"
                className="hidden sm:flex items-center gap-2 absolute bottom-16 -left-2 z-20 rounded-full border border-[#F5B727]/35 bg-[#060B24]/85 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-[#FCD34D] shadow-[0_4px_20px_rgba(245,183,39,0.16)] pointer-events-none"
              >
                <span className="h-2 w-2 rounded-full bg-[#F5B727]" />
                <span>Next.js • Node.js</span>
              </div>

              <Image
                src="/ayman.webp"
                alt="أيمن الدرسي — مطور برمجيات متكامل"
                width={720}
                height={1080}
                priority
                className="relative z-10 w-full h-auto max-h-[410px] sm:max-h-[470px] lg:max-h-[530px] object-contain object-bottom select-none drop-shadow-[0_14px_35px_rgba(37,99,235,0.22)] [mask-image:radial-gradient(ellipse_80%_86%_at_50%_46%,black_58%,transparent_98%)]"
              />

              {/* تلاشي سفلي ناعم لدمج الصورة مع الخلفية الداكنة */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black-100 via-black-100/55 to-transparent z-20 pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
