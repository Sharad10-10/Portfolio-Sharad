
"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEventNote } from "react-icons/md";

const Introduction = () => {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const text = "Hey, I am Sharad Ghimire";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let i = 0;
    let timer;
    let resetTimer;

    const animateText = () => {
      if (i <= text.length) {
        setDisplayText(text.slice(0, i));
        i++;
        timer = setTimeout(animateText, 80);
      } else {
        resetTimer = setTimeout(() => {
          i = 0;
          setDisplayText("");
          animateText();
        }, 1500);
      }
    };

    animateText();

    return () => {
      clearTimeout(timer);
      clearTimeout(resetTimer);
    };
  }, []);

  return (
    <div
      id="introduction"
      className="min-h-screen flex items-center justify-center px-2"
    >
      <div className="bg-[#F7FAFE] max-w-200 rounded-xl">
        <div className="flex items-center p-2 px-6 border-b border-gray-700/10">
          <div className="flex gap-2">
            <div className="h-3 w-3 bg-[#F04242] rounded-full hover:scale-110 transition-all"></div>
            <div className="h-3 w-3 bg-[#FBBD23] rounded-full hover:scale-110 transition-all"></div>
            <div className="h-3 w-3 bg-[#26D968] rounded-full hover:scale-110 transition-all"></div>
          </div>

          <div className="text-center text-[#6A7280] flex-1">
            ~/about-me
          </div>
        </div>

        <div className="flex justify-center items-center text-center p-8">
          <div className="flex flex-col justify-center items-center gap-4">
            <div>
              <Image
                src="/portfolio-image.jpg"
                alt="Portrait of Sharad Ghimire, IT Specialist and Full Stack Developer"
                height={150}
                width={150}
                priority
                className="rounded-4xl border-x-2 border-y-4 border-[#6A53E9]"
              />
            </div>

            <div className="flex flex-col items-center justify-center gap-2">
              <h1 className="text-3xl font-semibold">
                <span className="sr-only">{text}</span>
                <span aria-hidden="true" className="text-[#764FE7]">
                  {displayText}
                </span>
                👋
              </h1>

              <h2 className="text-xl text-[#707786]">
                IT Specialist & Full Stack Developer
              </h2>

              <h3 className="text-[#707786] flex items-center gap-2">
                <MdEventNote className="text-black" />
                2+ years experience
              </h3>

              <div className="flex gap-4 items-center justify-center text-center">
                <Link
                  className="flex items-center gap-1 hover:scale-105 transition-all duration-300"
                  href="https://www.linkedin.com/in/sharad-ghimire-14a0362ab/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin /> LinkedIn
                </Link>

                <Link
                  className="flex items-center gap-1 hover:scale-105 transition-all duration-300"
                  href="https://github.com/Sharad10-10"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub /> GitHub
                </Link>
              </div>
            </div>

            <div className="text-center">
              <p className="text-[#707786]">
                I'm Sharad Ghimire, an IT Specialist and Full Stack Developer
                passionate about building modern, scalable web applications.
                I work with React, Next.js, Node.js, TypeScript, and PostgreSQL,
                while bringing hands-on experience in hardware, software,
                troubleshooting, and technical support. I enjoy writing clean
                code, solving technical problems, and creating intuitive
                digital experiences.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => handleScroll("contactSection")}
                className="px-4 py-2 text-white bg-[#007BFF] rounded-lg hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                Get in Touch
              </button>

              <button
                onClick={() => handleScroll("projectSection")}
                className="px-4 py-2 bg-[#E9EAED] rounded-lg hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                View my work
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Introduction;
