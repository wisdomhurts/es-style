"use client";
import { useState, useEffect } from "react";
import { LogoMark } from "./Logo";

const sections = [
  { id: "identity", label: "Identity" },
  { id: "logo-rules", label: "Logo Rules" },
  { id: "typography", label: "Typography" },
  { id: "photography", label: "Photography" },
  { id: "data-maps", label: "Data & Maps" },
  { id: "applications", label: "Applications" },
  { id: "voice", label: "Voice" },
  { id: "deliverables", label: "Deliverables" },
];

export function Nav() {
  const [active, setActive] = useState("identity");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { threshold: 0.3, rootMargin: "-64px 0px 0px 0px" }
    );

    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2.5">
          <LogoMark className="w-5 h-5" />
          <span className="font-serif text-lg font-semibold text-deep-black">Exploration Sites</span>
        </a>
        <div className="hidden lg:flex items-center gap-6">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`text-sm transition-colors ${
                active === s.id
                  ? "text-atmosphere font-semibold border-b-2 border-atmosphere pb-0.5"
                  : "text-gray-500 hover:text-deep-black"
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>
        <span className="text-xs font-medium text-gray-400 hidden md:block">Q2 2026</span>
      </div>
    </nav>
  );
}
