
"use client";

import React, { useEffect, useState } from "react";
import { FaBatteryFull, FaHome, FaMoon, FaSun, FaWifi } from "react-icons/fa";

const Header = () => {
  const [time, setTime] = useState(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;

    document.documentElement.classList.toggle("dark", shouldUseDark);

    const updateTime = () => setTime(new Date());
    const initTimer = setTimeout(() => {
      setIsDark(shouldUseDark);
      updateTime();
    }, 0);

    const interval = setInterval(updateTime, 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between border-b border-black/5 bg-white/70 px-4 py-1.5 backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-slate-900/75 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={scrollToTop}
          className="flex cursor-pointer items-center gap-2.5 rounded-md px-1.5 py-0.5 text-sm font-semibold text-slate-800 transition hover:bg-black/5 dark:text-slate-100 dark:hover:bg-white/10"
          aria-label="Scroll to top"
        >
          <FaHome className="text-indigo-600 dark:text-indigo-400" />
          <span>Sharad Ghimire</span>
        </button>

        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Open to work
        </span>
      </div>

      <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 sm:gap-4">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-black/5 bg-black/5 text-xs transition hover:scale-105 hover:bg-black/10 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/20"
        >
          {isDark ? (
            <FaSun className="text-amber-400" />
          ) : (
            <FaMoon className="text-indigo-600" />
          )}
        </button>

        <FaWifi className="hidden text-blue-600 dark:text-blue-400 sm:block" />

        <div className="hidden items-center gap-1.5 sm:flex">
          <FaBatteryFull className="text-emerald-500" />
          <span className="font-mono text-xs">100%</span>
        </div>

        <span className="font-mono text-xs font-medium tabular-nums">
          {time
            ? time.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : "--:--"}
        </span>
      </div>
    </header>
  );
};

export default Header;
