import { FaLocationArrow } from "react-icons/fa6";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="pb-20 pt-36">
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
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      {/**
       *  UI: grid
       *  change bg color to bg-black-100 and reduce grid color from
       *  0.2 to 0.03
       */}
      <div
        className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        {/* Radial gradient for the container to give a faded look */}
        <div
          // chnage the bg to bg-black-100, so it matches the bg color and will blend in
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <p className="text-xs sm:text-sm text-center text-blue-100 max-w-96">
            تجارب ويب ديناميكية متطورة باستخدام <span dir="ltr">Next.js</span>
          </p>

          {/**
           *  Link: https://ui.aceternity.com/components/text-generate-effect
           *
           *  change md:text-6xl, add more responsive code
           */}
          <TextGenerateEffect
            words="تحويل الأفكار إلى تجارب مستخدم سلسة ومبتكرة"
            className="text-center text-[36px] md:text-5xl lg:text-6xl"
          />

          <p className="text-center mb-4 text-sm md:text-lg lg:text-2xl leading-relaxed">
            مرحباً! أنا أيمن، مطور برمجيات متكامل{" "}
            <span dir="ltr" className="text-purple font-semibold">
              (Full-Stack)
            </span>
            .
          </p>
          <Link
            href="#about"
            scroll={false}
            onClick={(e) => {
              e.preventDefault(); // مهم حتى لا يتم القفز مباشرة
              const target = document.getElementById("about");
              if (target) {
                window.scrollTo({
                  top: target.offsetTop - 140, // حسب ارتفاع الناف بار
                  behavior: "smooth",
                });
              }
            }}
          >
            <MagicButton
              title="استعرض أعمالي"
              icon={<FaLocationArrow className="rtl:-scale-x-100" />}
              position="right"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
