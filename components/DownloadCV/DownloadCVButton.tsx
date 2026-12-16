import React from "react";
import Image from "next/image";
import "./DownloadCVButton.css";

export default function DownloadCVButton() {
  return (
    <a
      href="/CV_AYMAN_FARAJ_MOHAMMED.pdf"
      download
      aria-label="تحميل السيرة الذاتية"
      title="تحميل السيرة الذاتية"
      style={{ textDecoration: "none" }}
    >
      <div className="downloadcv-container">
        <Image
          src="/downloadcv.svg"
          alt="تحميل السيرة الذاتية"
          width={50}
          height={50}
          className="w-1/2 h-1/2"
        />
      </div>
    </a>
  );
}
