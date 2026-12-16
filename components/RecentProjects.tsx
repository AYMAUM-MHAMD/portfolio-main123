"use client";

import { useState } from "react";
import Image from "next/image";
import { FaLocationArrow } from "react-icons/fa6";

import { projects } from "@/data";
import { PinContainer } from "./ui/Pin";
import ModalProjects from "./ModalProjects"; // استيراد المودال المنفصل

type Project = (typeof projects)[number];

const RecentProjects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div id="projects" className="py-20 scroll-mt-36">
      <h1 className="heading">
        مختارات من <span className="text-purple">أحدث المشاريع</span>
      </h1>

      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {projects.map((item) => (
          <div
            key={item.id}
            onClick={() => handleOpenModal(item)}
            className="cursor-pointer lg:min-h-[32.5rem] h-[25rem] flex items-center justify-center sm:w-96 w-[80vw]"
          >
            <PinContainer title="معاينة المشروع" href={item.link}>
              <div className="relative flex items-center justify-center sm:w-96 w-[80vw] overflow-hidden h-[20vh] lg:h-[30vh] mb-10">
                <div
                  className="relative w-full h-full overflow-hidden lg:rounded-3xl"
                  style={{ backgroundColor: "#13162D" }}
                >
                  <Image
                    src="/bg.png"
                    alt="خلفية بطاقة المشروع"
                    fill
                    className="object-cover"
                  />
                </div>
                <Image
                  src={item.img}
                  alt={item.title}
                  width={450}
                  height={300}
                  className="z-10 absolute bottom-0 w-auto h-auto max-h-full object-contain"
                />
              </div>

              <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1 text-start">
                {item.title}
              </h1>

              <p
                className="lg:text-lg lg:font-normal font-light text-sm line-clamp-2 text-start leading-relaxed"
                style={{
                  color: "#BEC1DD",
                  margin: "1vh 0",
                }}
              >
                {item.des}
              </p>

              <div className="flex items-center justify-between mt-7 mb-3">
                <div className="flex items-center">
                  {item.iconLists.map((icon, index) => (
                    <div
                      key={index}
                      className="border border-[#3B82F6]/30 rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(${5 * index + 2}px)`,
                      }}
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

                <div className="flex justify-center items-center">
                  <p className="flex lg:text-lg md:text-xs text-sm text-[#F5B727] font-medium">
                    تفاصيل المشروع
                  </p>
                  <FaLocationArrow
                    className="ms-3 rtl:-scale-x-100"
                    color="#F5B727"
                  />
                </div>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>

      {/* مودال العرض */}
      <ModalProjects
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </div>
  );
};

export default RecentProjects;
