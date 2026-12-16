"use client";

import { useEffect } from "react";
import Image from "next/image";
import { FaLocationArrow } from "react-icons/fa6";

type ProjectItem = {
  id: number;
  title: string;
  des: string;
  img: string;
  iconLists: string[];
  link: string;
};

type ModalProjectsProps = {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectItem | null;
};

const ModalProjects = ({ isOpen, onClose, project }: ModalProjectsProps) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const isInternalHash = project.link?.startsWith("#");

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isInternalHash) {
      e.preventDefault();
      onClose();
      const target = document.getElementById(project.link.replace("#", ""));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 140,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-[6000] p-4"
    >
      <div className="bg-[#060B24] text-white p-6 sm:p-8 rounded-2xl w-[90vw] max-w-2xl relative shadow-[0_20px_50px_rgba(37,99,235,0.2)] border border-[#3B82F6]/25 text-start">
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق نافذة المشروع"
          className="absolute top-4 left-4 text-white text-3xl font-bold hover:text-[#F5B727] transition-colors"
        >
          &times;
        </button>

        <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden mb-6 mt-4">
          <Image
            src={project.img}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4">{project.title}</h2>

        <p className="text-white-200 text-base leading-relaxed mb-6">
          {project.des}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.iconLists.map((icon: string, index: number) => (
            <div
              key={index}
              className="border border-[#3B82F6]/30 rounded-full bg-black w-10 h-10 flex justify-center items-center"
            >
              <Image
                src={icon}
                alt={`أيقونة تقنية ${index + 1}`}
                width={24}
                height={24}
                className="w-full h-full object-contain p-2"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <a
            href={project.link || "#contact"}
            target={isInternalHash ? undefined : "_blank"}
            rel={isInternalHash ? undefined : "noopener noreferrer"}
            onClick={handleLinkClick}
            className="flex items-center text-[#F5B727] font-semibold hover:text-[#FCD34D] hover:underline"
          >
            {isInternalHash ? "تواصل بخصوص المشروع" : "زيارة الموقع المباشر"}
            <FaLocationArrow className="ms-2 rtl:-scale-x-100" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ModalProjects;
