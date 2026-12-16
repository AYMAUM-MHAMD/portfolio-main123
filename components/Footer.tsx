import Image from "next/image";
import { FaLocationArrow } from "react-icons/fa6";

import { SOCIAL_LINKS, socialMedia } from "@/data";
import MagicButton from "./MagicButton";

const Footer = () => {
  return (
    <footer className="w-full pt-20 pb-10 scroll-mt-36 relative" id="contact">
      {/* background grid */}
      <div className="w-full absolute left-0 -bottom-72 min-h-96 pointer-events-none">
        <Image
          src="/footer-grid.svg"
          alt="خلفية شبكية"
          width={1260}
          height={860}
          className="w-full h-full opacity-50 object-cover"
        />
      </div>

      <div className="flex flex-col items-center relative z-10">
        <h1 className="heading lg:max-w-[45vw]">
          هل أنت مستعد للارتقاء بحضورك{" "}
          <span className="text-purple">الرقمي</span> إلى المستوى التالي؟
        </h1>
        <p className="text-white-200 md:mt-10 my-5 text-center leading-relaxed max-w-xl">
          تواصل معي اليوم لنناقش كيف يمكنني مساعدتك في تطوير موقعك، متجرك
          الإلكتروني، أو تطبيقك القادم وتحقيق أهدافك بأعلى جودة.
        </p>
        <a
          href={SOCIAL_LINKS.mailto}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 md:mt-6"
        >
          <MagicButton
            title="لنتواصل الآن"
            icon={<FaLocationArrow className="rtl:-scale-x-100 text-[#F5B727]" />}
            position="right"
          />
        </a>
      </div>

      <div className="flex mt-16 md:flex-row flex-col justify-between items-center gap-6 relative z-10 border-t border-white/[0.08] pt-8">
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 rounded-lg overflow-hidden border border-[#3B82F6]/35 bg-[#000319] shrink-0">
            <Image
              src="/My favorite icon.png"
              alt="شعار أيمن الدرسي AD"
              fill
              sizes="36px"
              className="object-contain p-0.5"
            />
          </div>
          <p className="md:text-base text-sm md:font-normal font-light text-white-200">
            جميع الحقوق محفوظة © {new Date().getFullYear()} أيمن الدرسي
          </p>
        </div>

        <div className="flex items-center md:gap-3 gap-4">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              title={info.name}
              aria-label={info.name}
            >
              <div className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-[#3B82F6]/25 hover:border-[#F5B727]/70 hover:shadow-[0_0_16px_rgba(245,183,39,0.2)] transition-all">
                <Image
                  src={info.img}
                  alt={info.name}
                  width={20}
                  height={20}
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
