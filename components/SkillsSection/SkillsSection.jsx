import Image from "next/image";
import React from "react";
import MenuBar from "../MenuBar/MenuBar";

const techSkills = [
  { techName: "React / Next.js", imageUrl: "/react-icon.png" },
  { techName: "TypeScript / JavaScript", imageUrl: "/ts-js.png" },
  { techName: "Python", imageUrl: "/python-icon.png" },
  { techName: "n8n Automation", imageUrl: "/n8n-icon.png" },
  { techName: "PostgreSQL", imageUrl: "/postgresql-icon.png" },
  { techName: "MongoDB", imageUrl: "/mongodb-icon.png" },
  { techName: "Node.js", imageUrl: "/nodejs-icon.jpg" },
  { techName: "Express.js", imageUrl: "/express-icon.png" },
  { techName: "Firebase", imageUrl: "/firebase-icon.png" },
  { techName: "Supabase / Neon", imageUrl: "/cloud-icon.jpg" },
  { techName: "Gemini AI / OpenAI / Replicate", imageUrl: "/ai-icon.jpg" },
  { techName: "Tailwind CSS / Styled Components", imageUrl: "/tailwind-icon.png" },
  { techName: "Git / Docker / AWS", imageUrl: "/git-icon.jpg" },
  { techName: "System Design", imageUrl: "/system-design.png" },
];

const familiarWith = [
  "GraphQL API",
  "Figma / Wireframing",
  "ORM (Drizzle / Prisma)",
  "CI/CD Pipelines",
  "Postman",
];

const softSkills = [
  { icon: "✅", label: "Problem Solving" },
  { icon: "💬", label: "Communication" },
  { icon: "🤝", label: "Team Collaboration" },
  { icon: "💡", label: "Creativity" },
  { icon: "↪️", label: "Adaptability" },
  { icon: "⏱️", label: "Time Management" },
];

const SkillsSection = () => {
  return (
    <section
      id="skillsSection"
      aria-labelledby="skills-heading"
      className="py-20"
    >
      <div className="mb-12 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Capabilities
        </span>
        <h2
          id="skills-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          Skills &amp; Expertise
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Technologies, tools, and strengths I bring to every project.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        {/* Technical Skills Window */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/60 bg-white/75 shadow-[0_8px_30px_rgba(31,38,135,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          <MenuBar menubarTitle="technical-skills.json" />

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {techSkills.map((techSkill) => (
                <div
                  key={techSkill.techName}
                  className="flex items-center gap-3 rounded-xl border border-black/5 bg-white/80 px-3.5 py-2.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/30 hover:shadow-md dark:border-white/10 dark:bg-slate-800/80"
                >
                  <Image
                    className="h-7 w-7 shrink-0 rounded-lg object-cover"
                    src={techSkill.imageUrl}
                    height={56}
                    width={56}
                    alt={techSkill.techName}
                  />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                    {techSkill.techName}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-black/5 pt-5 dark:border-white/10">
              <p className="mb-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                {"//~ also familiar with"}
              </p>
              <div className="flex flex-wrap gap-2">
                {familiarWith.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-black/5 bg-slate-100/90 px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-indigo-500/10 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-indigo-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Soft Skills Window */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/60 bg-white/75 shadow-[0_8px_30px_rgba(31,38,135,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          <MenuBar menubarTitle="soft-skills.md" />

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {softSkills.map((skill) => (
                <div
                  key={skill.label}
                  className="flex flex-col justify-center gap-2 rounded-xl border border-black/5 bg-white/80 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/30 hover:shadow-md dark:border-white/10 dark:bg-slate-800/80"
                >
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {skill.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-auto border-t border-black/5 pt-5 dark:border-white/10">
              <p className="mb-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                {"//~ fun facts ✨"}
              </p>
              <div className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
                <p>☕ Powered by 3+ cups of Nepalese Tea daily</p>
                <p>🎧 Codes best in peace and music</p>
                <p>🌱 Always learning something new</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;