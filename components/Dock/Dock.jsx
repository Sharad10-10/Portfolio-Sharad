"use client";

import React, { useEffect, useState } from "react";
import { FaBriefcase, FaFolder, FaUser } from "react-icons/fa";
import { MdComputer, MdEmail } from "react-icons/md";

const dockItems = [
  { id: "introduction", icon: <FaUser />, label: "About" },
  { id: "projectSection", icon: <FaBriefcase />, label: "Projects" },
  { id: "experienceSection", icon: <FaFolder />, label: "Experience" },
  { id: "skillsSection", icon: <MdComputer />, label: "Skills" },
  { id: "contactSection", icon: <MdEmail />, label: "Contact" },
];

const Dock = () => {
  const [activeId, setActiveId] = useState("introduction");

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setActiveId(id);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.25, rootMargin: "-10% 0px -35% 0px" }
    );

    dockItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-3 inset-x-0 z-50 flex justify-center px-3 pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center gap-1 rounded-2xl border border-white/60 bg-white/75 px-2 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/80 sm:gap-2 sm:px-3 sm:py-2">
        {dockItems.map((dockItem) => {
          const isActive = dockItem.id === activeId;
          return (
            <button
              type="button"
              key={dockItem.id}
              onClick={() => handleScroll(dockItem.id)}
              aria-label={`Jump to ${dockItem.label}`}
              aria-current={isActive ? "true" : undefined}
              className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-xl px-2.5 py-1.5 transition-all duration-200 hover:-translate-y-1 hover:bg-black/5 dark:hover:bg-white/10 sm:px-3.5 ${
                isActive ? "bg-indigo-500/10 dark:bg-indigo-400/15" : ""
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center text-lg transition-transform duration-200 group-hover:scale-110 sm:h-8 sm:w-8 sm:text-xl ${
                  isActive
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {dockItem.icon}
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-300 sm:text-xs">
                {dockItem.label}
              </span>
              {isActive && (
                <span className="mt-0.5 h-1 w-1 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Dock;