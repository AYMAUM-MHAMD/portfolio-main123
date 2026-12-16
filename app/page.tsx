"use client";

import { navItems } from "@/data";

import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import Footer from "@/components/Footer";
import Clients from "@/components/Clients";
import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import RecentProjects from "@/components/RecentProjects";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import dynamic from "next/dynamic";
import DownloadCVButton from "@/components/DownloadCV/DownloadCVButton";
import WhatsAppButton from "@/components/WhatsApp/WhatsAppButton";

// استيراد LottieIcon بطريقة dynamic لمنع الخطأ المرتبط بـ SSR
const LottieIcon = dynamic(() => import("@/components/lottie/LottieIcon"), {
  ssr: false,
});

const Home = () => {
  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full relative">
        <FloatingNav navItems={navItems} />
        <Hero />
        <Grid />
        <RecentProjects />
        <Clients />
        <Experience />
        <Approach />
        <Footer />
        {/* <LottieIcon />
        <DownloadCVButton /> */}
        <WhatsAppButton />
      </div>
    </main>
  );
};

export default Home;
