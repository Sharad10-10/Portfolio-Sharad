
"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEventNote, MdLocationOn } from "react-icons/md";
import MenuBar from "../MenuBar/MenuBar";

const roles = [
  "IT Specialist & Full Stack Developer",
  "React, Next.js & Node.js Engineer",
  "Cloud, Docker & Automation Builder",
];

const Introduction = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayRole, setDisplayRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    if (!isDeleting && displayRole.length < currentRole.length) {
      timer = setTimeout(() => {
        setDisplayRole(currentRole.slice(0, displayRole.length + 1));
      }, 55);
    } else if (!isDeleting && displayRole.length === currentRole.length) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayRole.length > 0) {
      timer = setTimeout(() => {
        const nextText = currentRole.slice(0, displayRole.length - 1);
        setDisplayRole(nextText);
        if (nextText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }, 30);
    }

    return () => clearTimeout(timer);
  }, [displayRole, isDeleting, roleIndex]);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="introduction"
      className="flex min-h-screen items-center justify-center pt-16 pb-10"
    >
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/60 bg-white/75 shadow-[0_20px_50px_rgba(31,38,135,0.1)] backdrop-blur-xl transition-all dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
        <MenuBar
          menubarTitle="~/about-me"
          rightSlot={
            <span className="font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
              ● online
            </span>
          }
        />

        <div className="flex flex-col items-center p-6 text-center sm:p-10">
          <div className="relative mb-5">
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-indigo-500 via-violet-500 to-sky-500 opacity-70 blur-sm" />
            <Image
              src="/portfolio-image.jpg"
              alt="Portrait of Sharad Ghimire, IT Specialist and Full Stack Developer"
              height={148}
              width={148}
              priority
              className="relative rounded-[1.85rem] border-2 border-white object-cover shadow-lg dark:border-slate-800"
            />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Hey, I&apos;m{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-400">
              Sharad Ghimire
            </span>{" "}
            👋
          </h1>

          <div className="mt-2 min-h-[28px] font-mono text-base font-medium text-indigo-600 dark:text-indigo-400 sm:text-lg">
            <span>{displayRole}</span>
            <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-indigo-500 align-middle" />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-slate-100/80 px-3 py-1 dark:border-white/10 dark:bg-slate-800/80">
              <MdEventNote className="text-indigo-500" />
              2+ years experience
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-slate-100/80 px-3 py-1 dark:border-white/10 dark:bg-slate-800/80">
              <MdLocationOn className="text-rose-500" />
              Calgary, AB
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            I&apos;m an IT Specialist and Full Stack Developer passionate about
            building modern, scalable web applications. I work with React,
            Next.js, Node.js, TypeScript, and PostgreSQL, while bringing
            hands-on experience in hardware, software, troubleshooting, and
            technical support.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleScroll("contactSection")}
              className="cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/35"
            >
              Get in Touch
            </button>

            <button
              type="button"
              onClick={() => handleScroll("projectSection")}
              className="cursor-pointer rounded-xl border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-medium text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white dark:border-white/15 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              View My Work
            </button>

            <a
              href="/Sharad_Ghimire_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-slate-100/80 px-4 py-2.5 text-sm font-medium text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-200/80 dark:border-white/10 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <FaDownload className="text-xs" />
              Resume
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              className="inline-flex items-center gap-2 rounded-lg border border-black/5 bg-black/5 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:scale-105 hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
              href="https://www.linkedin.com/in/sharad-ghimire-14a0362ab/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="text-[#0A66C2]" />
              LinkedIn
            </Link>

            <Link
              className="inline-flex items-center gap-2 rounded-lg border border-black/5 bg-black/5 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:scale-105 hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
              href="https://github.com/Sharad10-10"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
