
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import MenuBar from "../MenuBar/MenuBar";

const myProjects = [
  {
    title: "Microservices E-commerce App",
    description:
      "A scalable full-stack e-commerce application built with a Node.js microservices architecture. Uses Kafka.js for event-driven communication between services, Docker for containerization, JWT authentication, and Stripe for payment processing.",
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Kafka.js",
      "Docker",
      "JWT",
      "Stripe",
      "TypeScript",
    ],
    imageUrl: "/microservice-ecommerce.png",
    gitHubLink: "https://github.com/Sharad10-10/Microservice-ecommerce",
  },
  {
    title: "POS System - Pizza Restaurant",
    description:
      "A full-stack restaurant point-of-sale system featuring an admin dashboard for managing orders, sales reports, employees, menu items, and inventory.",
    technologies: [
      "Next.js",
      "PostgreSQL",
      "Tailwind CSS",
      "NextAuth",
      "Drizzle ORM",
      "Supabase",
      "JavaScript",
    ],
    imageUrl: "/pos-system.png",
    projectLink: "https://pos-system-beta-ashen.vercel.app/",
    gitHubLink: "https://github.com/Sharad10-10/pos-system",
  },
  {
    title: "AI Room Designer",
    description:
      "An AI-powered interior design application that transforms uploaded room images into redesigned spaces using AI image generation.",
    technologies: [
      "Next.js",
      "PostgreSQL",
      "Tailwind CSS",
      "Firebase Storage",
      "Drizzle ORM",
      "PayPal",
      "Neon",
    ],
    imageUrl: "/project-roomDesigner.png",
    projectLink: "https://ai-room-designer-five.vercel.app/",
    gitHubLink: "https://github.com/Sharad10-10/AI-Room-Designer",
  },
  {
    title: "User-Product Dashboard",
    description:
      "A full-stack Next.js dashboard for managing users and products, featuring password-based authentication and MongoDB data management.",
    technologies: [
      "Next.js",
      "JavaScript",
      "MongoDB",
      "Tailwind CSS",
      "NextAuth.js",
      "bcrypt",
    ],
    imageUrl: "/project-dashboard.png",
    projectLink: "https://product-user-dashboard.vercel.app/",
    gitHubLink: "https://github.com/Sharad10-10/product-user-dashboard",
  },
  {
    title: "Little Lemon Restaurant",
    description:
      "A React restaurant application featuring an interactive user interface, table reservations, and form validation using Formik and Yup.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Formik", "Yup"],
    imageUrl: "/project-littleLemon.png",
    projectLink: "https://little-lemon-kappa-ochre.vercel.app/",
    gitHubLink: "https://github.com/Sharad10-10/little-lemon",
  },
  {
    title: "Dice Game",
    description:
      "An interactive React dice game where players predict dice outcomes and earn points through an engaging game interface.",
    technologies: ["React", "JavaScript", "Styled Components"],
    imageUrl: "/project-dice.png",
    projectLink: "https://dice-game-peach-eta.vercel.app/",
    gitHubLink: "https://github.com/Sharad10-10/Dice-Game",
  },
];

const ProjectSection = () => {
  return (
    <section
      id="projectSection"
      aria-labelledby="projects-heading"
      className="py-20"
    >
      <div className="mb-12 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Portfolio
        </span>
        <h2
          id="projects-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          Featured Projects
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Explore my full-stack applications, web development projects, and
          technical implementations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {myProjects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/60 bg-white/75 shadow-[0_8px_30px_rgba(31,38,135,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(31,38,135,0.14)] dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          >
            <MenuBar menubarTitle={`${project.title}.app`} />

            <div className="relative aspect-video w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
              <Image
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                src={project.imageUrl}
                width={800}
                height={450}
                alt={`${project.title} - developed by Sharad Ghimire`}
              />
              {project.projectLink && (
                <span className="absolute top-2.5 right-2.5 rounded-full border border-white/40 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-md">
                  ● Live
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-indigo-500/15 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-3 border-t border-black/5 pt-4 dark:border-white/10">
                {project.gitHubLink && (
                  <Link
                    href={project.gitHubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-black/5 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                  >
                    <FaGithub />
                    GitHub
                  </Link>
                )}

                {project.projectLink && (
                  <Link
                    href={project.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} live demo`}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-3.5 py-1.5 text-sm font-medium text-white shadow-sm shadow-indigo-500/20 transition hover:brightness-110"
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    Live Demo
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
