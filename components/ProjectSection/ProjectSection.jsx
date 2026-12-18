
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaGithub, FaShareSquare } from "react-icons/fa";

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
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Formik",
      "Yup",
    ],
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
      className="flex flex-col gap-12 items-center justify-center pt-12 px-2"
    >
      <div>
        <div className="text-center flex flex-col gap-2">
          <h2 id="projects-heading" className="text-4xl">
            Featured Projects
          </h2>
          <p className="text-[#707786]">
            Explore my full-stack applications, web development projects,
            and technical implementations.
          </p>
        </div>
      </div>

      <div className="flex gap-12 flex-wrap justify-center items-center">
        {myProjects.map((project) => (
          <article
            key={project.title}
            className="max-w-120 w-full bg-white rounded-xl overflow-hidden hover:scale-102 transition-all duration-500 hover:shadow-2xl"
          >
            <div className="flex items-center bg-[#F2F7FF] px-4 py-2 border-b border-gray-700/10">
              <div className="flex gap-2">
                <div className="h-3 w-3 bg-[#F04242] rounded-full"></div>
                <div className="h-3 w-3 bg-[#FBBD23] rounded-full"></div>
                <div className="h-3 w-3 bg-[#26D968] rounded-full"></div>
              </div>

              <div className="text-center text-[#707786] flex-1">
                <p>{project.title}.app</p>
              </div>
            </div>

            <div>
              <div className="w-full overflow-hidden">
                <Image
                  className="w-full h-40 object-cover"
                  src={project.imageUrl}
                  width={800}
                  height={200}
                  alt={`${project.title} - developed by Sharad Ghimire`}
                />
              </div>

              <div className="p-4 pb-8 flex flex-col gap-4">
                <h3 className="text-xl font-medium">
                  {project.title}
                </h3>

                <p className="text-[#707786] text-md">
                  {project.description}
                </p>

                <div className="flex gap-2 flex-wrap">
                  {project.technologies.map((tech) => (
                    <div key={tech}>
                      <span className="bg-[#E9EAED] rounded-4xl px-3 font-medium">
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border border-black/10"></div>

                <div className="flex gap-8 text-lg text-[#53575F]">
                  {project.gitHubLink && (
                    <Link
                      href={project.gitHubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="flex items-center gap-1 cursor-pointer hover:scale-105 duration-300 transition-all"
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
                      className="flex items-center gap-1 cursor-pointer hover:scale-105 duration-300 transition-all"
                    >
                      <FaShareSquare />
                      Live Demo
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
