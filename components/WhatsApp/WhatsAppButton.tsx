import React from "react";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/data";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  return (
    <a
      href={SOCIAL_LINKS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      title="تواصل عبر واتساب"
      style={{ textDecoration: "none" }}
    >
      <div className="whatsapp-container">
        <Image
          src="/WhatsApp.svg"
          alt="تواصل عبر واتساب"
          width={50}
          height={50}
          className="w-1/2 h-1/2"
        />
      </div>
    </a>
  );
}
