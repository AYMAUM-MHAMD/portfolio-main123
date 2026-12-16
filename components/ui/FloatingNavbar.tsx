"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("");

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current - (scrollYProgress.getPrevious() ?? 0);
      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  // Detect active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) =>
        document.getElementById(item.link.replace("#", ""))
      );
      const scrollPosition = window.scrollY + 200; // Adjust offset for Navbar
      let matched = "";

      sections.forEach((section, idx) => {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
          ) {
            matched = navItems[idx].link;
          }
        }
      });

      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1, y: -100 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "flex max-w-[94vw] sm:max-w-fit md:min-w-[65vw] lg:min-w-fit fixed z-[5000] top-6 sm:top-8 inset-x-0 mx-auto px-4 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-[0_8px_32px_rgba(37,99,235,0.16)] items-center justify-center gap-3 sm:gap-6",
          className
        )}
        style={{
          backdropFilter: "blur(16px) saturate(180%)",
          backgroundColor: "rgba(6, 11, 34, 0.82)",
          border: "1px solid rgba(59, 130, 246, 0.25)",
        }}
      >
        <Link
          href="#hero"
          scroll={false}
          aria-label="العودة إلى أعلى الصفحة"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 shrink-0 group"
        >
          <div className="relative h-8 w-8 sm:h-9 sm:w-9 rounded-lg overflow-hidden border border-[#3B82F6]/35 group-hover:border-[#F5B727]/70 transition-colors bg-[#000319]">
            <Image
              src="/My favorite icon.png"
              alt="شعار أيمن الدرسي AD"
              fill
              sizes="36px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          <span className="hidden md:inline-block text-sm font-bold text-white group-hover:text-[#F5B727] transition-colors">
            أيمن الدرسي
          </span>
        </Link>

        <span className="h-5 w-px bg-white/15 shrink-0" aria-hidden="true" />

        {navItems.map((navItem, idx) => {
          const isActive = activeSection === navItem.link;
          return (
            <Link
              key={`link=${idx}`}
              href={navItem.link}
              scroll={false}
              onClick={(e) => {
                e.preventDefault();
                const target = document.getElementById(
                  navItem.link.replace("#", "")
                );
                if (target) {
                  window.scrollTo({
                    top: target.offsetTop - 140,
                    behavior: "smooth",
                  });
                }
              }}
              className={cn(
                "relative items-center flex gap-1 text-[#E4ECFF]/85 hover:text-white transition-colors whitespace-nowrap py-1",
                isActive && "text-[#F5B727] hover:text-[#FCD34D] font-semibold"
              )}
            >
              {navItem.icon && (
                <span className="block sm:hidden">{navItem.icon}</span>
              )}
              <span className="text-xs sm:text-sm cursor-pointer">
                {navItem.name}
              </span>
              {isActive && (
                <span className="absolute -bottom-1 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-[#3B82F6] to-[#F5B727]" />
              )}
            </Link>
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
};
