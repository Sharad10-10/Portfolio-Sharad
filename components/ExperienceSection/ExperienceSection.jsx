
import React from "react";
import { FaDownload } from "react-icons/fa";
import MenuBar from "../MenuBar/MenuBar";
import { experiences } from "@/lib/portfolioData";

const ExperienceSection = () => {
  return (
    <section
      id="experienceSection"
      aria-labelledby="experience-heading"
      className="py-20"
    >
      <div className="mb-12 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Career
        </span>
        <h2
          id="experience-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          Professional Experience
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          My professional journey in IT support and full-stack development.
        </p>
      </div>

      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/60 bg-white/75 shadow-[0_8px_30px_rgba(31,38,135,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
        <MenuBar menubarTitle="~/resume.pdf" />

        <div className="px-6 py-8 sm:px-10">
          {experiences.map((experience, index) => (
            <article
              key={`${experience.company}-${experience.role}`}
              className={`relative pl-7 sm:pl-9 ${
                index !== experiences.length - 1
                  ? "border-l-2 border-indigo-500/20 pb-8 dark:border-indigo-400/20"
                  : "pb-4"
              }`}
            >
              <div className="absolute top-1 left-0 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-indigo-600 shadow-sm dark:border-slate-900 dark:bg-indigo-400" />

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
                      {experience.role}
                    </h3>
                    <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 sm:text-base">
                      @ {experience.company}
                    </p>
                  </div>

                  <span className="rounded-full border border-black/5 bg-slate-100 px-3 py-0.5 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300">
                    {experience.period}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {experience.description}
                </p>
              </div>
            </article>
          ))}

          <div className="mt-6 border-t border-black/5 pt-6 dark:border-white/10">
            <a
              href="/Sharad_Ghimire_Resume.pdf"
              download
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-3 text-sm font-medium text-white shadow-md shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <FaDownload className="text-xs" />
              Download Full Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
